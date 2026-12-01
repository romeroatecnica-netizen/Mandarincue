import React, { useRef, useState } from 'react';
import {
  Copy,
  Check,
  Download,
  Upload,
  Printer,
  RotateCcw,
  Share2,
} from 'lucide-react';
import type { LangCode } from '../seo/constants';
import type { Lesson, ProgressState, Situation } from '../types/course';
import type { UiStrings } from '../i18n/ui';
import { TOTAL_LESSONS, TOTAL_PHRASES } from '../data/curriculum';
import { buildLiveShareUrl, buildWhatsAppShareUrl } from '../utils/shareHash';
import { MandarinCueSvg } from './MandarinCueSvg';

interface ProgressAndSharePanelProps {
  lang: LangCode;
  ui: UiStrings;
  situation: Situation;
  lesson: Lesson;
  progress: ProgressState;
  onImportProgress: (data: ProgressState) => void;
  onResetProgress: () => void;
}

export const ProgressAndSharePanel: React.FC<ProgressAndSharePanelProps> = ({
  lang,
  ui,
  situation,
  lesson,
  progress,
  onImportProgress,
  onResetProgress,
}) => {
  const [copied, setCopied] = useState(false);
  const [importStatus, setImportStatus] = useState<'ok' | 'err' | null>(null);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const situationDoneCount = situation.lessons.filter((l) =>
    progress.completedLessons.includes(l.id)
  ).length;
  const situationPct = Math.round((situationDoneCount / situation.lessons.length) * 100);
  const totalPct = Math.round((progress.completedLessons.length / TOTAL_LESSONS) * 100);

  const shareUrl = buildLiveShareUrl({
    lang,
    situationId: situation.id,
    lessonId: lesson.id,
    completedLessons: progress.completedLessons,
    score: progress.score,
    streak: progress.streak,
  });

  const whatsAppText = `${ui.whatsAppIntro} ${situation.title[lang]} — ${lesson.title[lang]} (${progress.completedLessons.length}/${TOTAL_LESSONS} · ${progress.score} pts)`;
  const whatsAppHref = buildWhatsAppShareUrl(whatsAppText, shareUrl);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback copy via temporary input
      const temp = document.createElement('input');
      temp.value = shareUrl;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mandarincue-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<ProgressState>;
        if (
          !parsed ||
          !Array.isArray(parsed.completedLessons) ||
          !Array.isArray(parsed.masteredPhrases)
        ) {
          setImportStatus('err');
          return;
        }
        onImportProgress({
          completedLessons: parsed.completedLessons.filter((x): x is string => typeof x === 'string'),
          masteredPhrases: parsed.masteredPhrases.filter((x): x is string => typeof x === 'string'),
          solvedChallenges: Array.isArray(parsed.solvedChallenges)
            ? parsed.solvedChallenges.filter((x): x is string => typeof x === 'string')
            : [],
          solvedVocabQuizzes: Array.isArray(parsed.solvedVocabQuizzes)
            ? parsed.solvedVocabQuizzes.filter((x): x is string => typeof x === 'string')
            : [],
          score: typeof parsed.score === 'number' ? parsed.score : 0,
          streak: typeof parsed.streak === 'number' ? parsed.streak : 0,
          bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
          notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
          customYoutubeIds:
            parsed.customYoutubeIds && typeof parsed.customYoutubeIds === 'object'
              ? parsed.customYoutubeIds
              : {},
        });
        setImportStatus('ok');
      } catch {
        setImportStatus('err');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 no-print">
      {/* Progress & Telemetry Summary Row */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-base font-bold text-slate-900">{ui.sharePanelTitle}</h3>
          <span className="text-xs font-semibold text-[#1E40AF] tabular-nums">
            {progress.completedLessons.length} / {TOTAL_LESSONS} · {totalPct}%
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
            <p className="text-xs text-slate-500">{ui.situationProgressLabel}</p>
            <p className="mt-1 text-lg font-bold text-[#1E40AF] tabular-nums">
              {situationDoneCount} / {situation.lessons.length} · {situationPct}%
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
            <p className="text-xs text-slate-500">{ui.courseProgressLabel}</p>
            <p className="mt-1 text-lg font-bold text-[#059669] tabular-nums">
              {progress.completedLessons.length} / {TOTAL_LESSONS} · {totalPct}%
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
            <p className="text-xs text-slate-500">{ui.phrasesMasteredLabel}</p>
            <p className="mt-1 text-lg font-bold text-slate-900 tabular-nums">
              {progress.masteredPhrases.length} / {TOTAL_PHRASES}
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
            <p className="text-xs text-slate-500">
              {ui.challengeScoreLabel} · {ui.bestStreakLabel}
            </p>
            <p className="mt-1 text-lg font-bold text-[#B45309] tabular-nums">
              {progress.score} pts · {progress.bestStreak}
            </p>
          </div>
        </div>

        {/* Share & Local Backup Action Buttons */}
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-900 min-h-[40px]"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copied ? ui.copiedLinkConfirm : ui.copyShareLink}</span>
          </button>

          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#059669] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 min-h-[40px]"
          >
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.shareWhatsApp}</span>
          </a>

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-300 min-h-[40px]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.exportJson}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-300 min-h-[40px]"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.importJson}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-300 min-h-[40px]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.printSheet}</span>
          </button>

          {!confirmingReset ? (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:text-red-700 min-h-[40px]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.resetProgress}</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmingReset(false);
                }}
                className="rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white hover:bg-red-700 min-h-[40px]"
              >
                {ui.resetConfirm}
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 min-h-[40px]"
              >
                {ui.resetCancel}
              </button>
            </div>
          )}
        </div>

        {importStatus === 'ok' && (
          <p role="status" className="mt-2.5 text-xs font-semibold text-[#059669]">
            {ui.importSuccess}
          </p>
        )}
        {importStatus === 'err' && (
          <p role="alert" className="mt-2.5 text-xs font-semibold text-red-700">
            {ui.importError}
          </p>
        )}
      </div>

      {/* Static SVG Architecture Flow */}
      <div className="mt-5">
        <MandarinCueSvg caption={ui.svgCaption} />
      </div>
    </section>
  );
};
