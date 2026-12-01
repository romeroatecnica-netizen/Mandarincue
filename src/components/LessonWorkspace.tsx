import React, { useEffect, useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  ExternalLink,
  Flame,
  Play,
  RotateCcw,
  Volume2,
  XCircle,
  Youtube,
  ArrowRight,
} from 'lucide-react';
import type { LangCode } from '../seo/constants';
import type { Lesson, Situation } from '../types/course';
import type { UiStrings } from '../i18n/ui';
import { speakMandarin, type SpeechStatus } from '../utils/speech';
import {
  buildYoutubeEmbedUrl,
  buildYoutubeSearchUrl,
  extractValidYoutubeId,
} from '../utils/youtube';
import { VocabQuizCard } from './VocabQuizCard';

interface LessonWorkspaceProps {
  situation: Situation;
  lesson: Lesson;
  lang: LangCode;
  ui: UiStrings;
  isLessonCompleted: boolean;
  masteredPhrases: string[];
  isChallengeSolved: boolean;
  isVocabQuizSolved: boolean;
  score: number;
  streak: number;
  noteValue: string;
  customYoutubeId: string | undefined;
  onToggleLessonComplete: (lessonId: string) => void;
  onTogglePhraseMastered: (phraseId: string) => void;
  onSolveChallenge: (lessonId: string) => void;
  onSolveVocabQuiz: (lessonId: string) => void;
  onBreakStreak: () => void;
  onNoteChange: (lessonId: string, value: string) => void;
  onSaveYoutubeId: (lessonId: string, videoId: string | null) => void;
  onNextLesson: () => void;
}

export const LessonWorkspace: React.FC<LessonWorkspaceProps> = ({
  situation,
  lesson,
  lang,
  ui,
  isLessonCompleted,
  masteredPhrases,
  isChallengeSolved,
  isVocabQuizSolved,
  score,
  streak,
  noteValue,
  customYoutubeId,
  onToggleLessonComplete,
  onTogglePhraseMastered,
  onSolveChallenge,
  onSolveVocabQuiz,
  onBreakStreak,
  onNoteChange,
  onSaveYoutubeId,
  onNextLesson,
}) => {
  const [speechNotice, setSpeechNotice] = useState<SpeechStatus | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [ytInput, setYtInput] = useState<string>(customYoutubeId ?? '');
  const [ytError, setYtError] = useState<boolean>(false);

  useEffect(() => {
    setSelectedOption(isChallengeSolved ? lesson.challenge.correctIndex : null);
    setYtInput(customYoutubeId ?? '');
    setYtError(false);
  }, [lesson.id, isChallengeSolved, customYoutubeId]);

  const handleSpeak = (text: string) => {
    const status = speakMandarin(text);
    if (status === 'unsupported' || status === 'no-zh-voice') {
      setSpeechNotice(status);
    } else {
      setSpeechNotice(null);
    }
  };

  const handleSpeakAll = () => {
    const joined = lesson.phrases.map((p) => p.hanzi).join('。 ');
    handleSpeak(joined);
  };

  const handleSelectOption = (idx: number) => {
    setSelectedOption(idx);
    if (idx === lesson.challenge.correctIndex) {
      if (!isChallengeSolved) {
        onSolveChallenge(lesson.id);
      }
    } else if (!isChallengeSolved) {
      onBreakStreak();
    }
  };

  const handleSaveYoutube = (e: React.FormEvent) => {
    e.preventDefault();
    const extracted = extractValidYoutubeId(ytInput);
    if (!extracted) {
      setYtError(true);
      return;
    }
    setYtError(false);
    setYtInput(extracted);
    onSaveYoutubeId(lesson.id, extracted);
  };

  const handleClearYoutube = () => {
    setYtInput('');
    setYtError(false);
    onSaveYoutubeId(lesson.id, null);
  };

  const isCorrectSelection =
    selectedOption !== null && selectedOption === lesson.challenge.correctIndex;
  const isWrongSelection =
    selectedOption !== null && selectedOption !== lesson.challenge.correctIndex;

  return (
    <section className="mx-auto max-w-6xl px-4 pt-5 sm:px-6">
      {/* Print-Only Header */}
      <div className="print-only-header hidden mb-4 border-b border-slate-300 pb-2">
        <p className="text-xs font-semibold text-slate-600">{ui.printHeaderNote}</p>
        <h2 className="text-xl font-bold text-slate-900 mt-1">
          {situation.order}. {situation.title[lang]} — {lesson.title[lang]}
        </h2>
      </div>

      {/* Lesson Top Action Header */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 print-card">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{situation.title[lang]}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {ui.lessonWord} {lesson.order} {ui.ofWord} 3
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#1E40AF]">{lesson.register[lang]}</span>
            </div>
            <h3 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
              {lesson.title[lang]}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 no-print">
            <button
              type="button"
              onClick={handleSpeakAll}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1E40AF] hover:text-[#1E40AF] min-h-[40px]"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>{ui.listenAllBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleLessonComplete(lesson.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors min-h-[40px] ${
                isLessonCompleted
                  ? 'bg-[#059669] text-white hover:bg-emerald-700'
                  : 'bg-[#1E40AF] text-white hover:bg-blue-900'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>
                {isLessonCompleted ? ui.lessonCompletedState : ui.markLessonComplete}
              </span>
            </button>
          </div>
        </div>

        {/* Speech Synthesis Gentle Fallback Notice */}
        {speechNotice && (
          <div
            role="status"
            className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900 no-print"
          >
            <span>
              {speechNotice === 'unsupported'
                ? ui.speechUnavailableNotice
                : ui.speechNoZhVoiceNotice}
            </span>
            <button
              type="button"
              onClick={() => setSpeechNotice(null)}
              className="font-semibold underline shrink-0"
            >
              {ui.dismissLabel}
            </button>
          </div>
        )}

        {/* 4 Situational Phrase Cards */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {lesson.phrases.map((phrase, idx) => {
            const mastered = masteredPhrases.includes(phrase.id);
            return (
              <article
                key={phrase.id}
                className={`flex flex-col justify-between rounded-xl border p-4 sm:p-5 transition-colors print-card ${
                  mastered
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : 'border-slate-200 bg-[#F8FAFC]/60'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-xs font-medium text-slate-400 tabular-nums">
                      0{idx + 1}
                    </span>

                    <div className="flex items-center gap-2 no-print">
                      <button
                        type="button"
                        onClick={() => handleSpeak(phrase.hanzi)}
                        aria-label={`${ui.listenBtn}: ${phrase.hanzi}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1E40AF] transition-colors hover:border-[#1E40AF] min-h-[36px]"
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{ui.listenBtn}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onTogglePhraseMastered(phrase.id)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors min-h-[36px] ${
                          mastered
                            ? 'bg-[#059669] text-white hover:bg-emerald-700'
                            : 'border border-slate-200 bg-white text-slate-700 hover:border-[#059669] hover:text-[#059669]'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{mastered ? ui.masteredDoneBtn : ui.masteredBtn}</span>
                      </button>
                    </div>
                  </div>

                  <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-[26px]">
                    {phrase.hanzi}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#B45309]">
                    {phrase.pinyin}
                  </p>
                  <p className="mt-2.5 text-sm font-medium text-slate-800 leading-relaxed">
                    {phrase.meanings[lang]}
                  </p>
                </div>

                <p className="mt-3 border-t border-slate-200/80 pt-2.5 text-xs text-slate-600 leading-relaxed">
                  <span className="font-semibold text-slate-700">{ui.culturalTipLabel}: </span>
                  {phrase.note[lang]}
                </p>
              </article>
            );
          })}
        </div>

        {/* YouTube Curated Searches & Optional Local Embed Player */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 no-print">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildYoutubeSearchUrl(lesson.youtubeQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1E40AF] hover:text-[#1E40AF] min-h-[40px]"
              >
                <Youtube className="h-4 w-4 text-red-600" aria-hidden="true" />
                <span>{ui.youtubeLessonSearch}</span>
                <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
              </a>

              <a
                href={buildYoutubeSearchUrl(situation.youtubeQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1E40AF] hover:text-[#1E40AF] min-h-[40px]"
              >
                <Youtube className="h-4 w-4 text-red-600" aria-hidden="true" />
                <span>{ui.youtubeSituationSearch}</span>
                <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-4 border-t border-slate-200 pt-3.5">
            <p className="text-xs font-semibold text-slate-800">{ui.youtubeTesterTitle}</p>
            <p className="mt-0.5 text-[11px] text-slate-500">{ui.youtubeTesterPrivacyNote}</p>

            <form onSubmit={handleSaveYoutube} className="mt-2.5 flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={ytInput}
                onChange={(e) => {
                  setYtInput(e.target.value);
                  if (ytError) setYtError(false);
                }}
                placeholder={ui.youtubeTesterPlaceholder}
                aria-label={ui.youtubeTesterTitle}
                className="min-w-[220px] flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none min-h-[40px]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 min-h-[40px]"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{ui.youtubeTesterSave}</span>
              </button>
              {customYoutubeId && (
                <button
                  type="button"
                  onClick={handleClearYoutube}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:text-red-700 min-h-[40px]"
                >
                  {ui.youtubeTesterClear}
                </button>
              )}
            </form>

            {ytError && (
              <p role="alert" className="mt-2 text-xs font-medium text-red-700">
                {ui.youtubeTesterInvalid}
              </p>
            )}

            {customYoutubeId && (
              <div className="mt-3 aspect-video w-full max-w-2xl overflow-hidden rounded-lg border border-slate-200 bg-black">
                <iframe
                  src={buildYoutubeEmbedUrl(customYoutubeId)}
                  title={`${lesson.title[lang]} — YouTube`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Per-Lesson Vocabulary Quiz */}
      <VocabQuizCard
        lesson={lesson}
        lang={lang}
        isQuizSolved={isVocabQuizSolved}
        onSolveQuiz={onSolveVocabQuiz}
        onSpeakText={handleSpeak}
      />

      {/* Interactive Scene Challenge */}
      <div
        id="challenges"
        className="mt-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 no-print"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{ui.challengeTitle}</h3>
            <p className="mt-0.5 text-xs text-slate-600">{ui.challengeSubtitle}</p>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-[#1E40AF] tabular-nums">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>
                {ui.challengeScoreLabel}: {score}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#B45309] tabular-nums">
              <Flame className="h-4 w-4" aria-hidden="true" />
              <span>
                {ui.streakLabel}: {streak}
              </span>
            </span>
            {isChallengeSolved && (
              <span className="inline-flex items-center gap-1 text-[#059669] tabular-nums">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>{ui.challengeSolvedBadge}</span>
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4">
          <p className="text-sm font-semibold text-slate-900 leading-relaxed">
            {lesson.challenge.prompt[lang]}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {lesson.challenge.options.map((opt, idx) => {
            const isPicked = selectedOption === idx;
            const isRightOption = idx === lesson.challenge.correctIndex;
            let cardClass =
              'border-slate-200 bg-white hover:border-[#1E40AF] hover:bg-indigo-50/30';

            if (isPicked && isRightOption) {
              cardClass = 'border-[#059669] bg-emerald-50 text-emerald-950';
            } else if (isPicked && !isRightOption) {
              cardClass = 'border-amber-500 bg-amber-50 text-amber-950';
            }

            return (
              <button
                key={opt.hanzi}
                type="button"
                onClick={() => handleSelectOption(idx)}
                className={`flex flex-col justify-between rounded-xl border p-4 text-start transition-colors min-h-[108px] ${cardClass}`}
              >
                <div>
                  <p className="text-base font-bold text-slate-900">{opt.hanzi}</p>
                  <p className="mt-1 text-xs font-semibold text-[#B45309]">{opt.pinyin}</p>
                </div>
                <p className="mt-2.5 text-xs text-slate-600">{opt.gloss[lang]}</p>
              </button>
            );
          })}
        </div>

        {isCorrectSelection && (
          <div
            role="status"
            className="mt-4 flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="h-5 w-5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold text-emerald-900">
                  {ui.challengeCorrectMsg} ({ui.challengePointsAwarded})
                </p>
                <p className="mt-1 text-xs text-emerald-800 leading-relaxed">
                  {lesson.challenge.explanation[lang]}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onNextLesson}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#059669] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 shrink-0 min-h-[40px]"
            >
              <span>{ui.challengeNextLesson}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        {isWrongSelection && (
          <div
            role="status"
            className="mt-4 flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-2.5">
              <XCircle className="h-5 w-5 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs font-medium text-amber-950">{ui.challengeWrongMsg}</p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedOption(null)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 shrink-0 min-h-[40px]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.challengeTryAgain}</span>
            </button>
          </div>
        )}
      </div>

      {/* Personal Notes (included in print sheet!) */}
      <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 print-card">
        <label htmlFor="lesson-notes" className="block text-sm font-bold text-slate-900">
          {ui.notesTitle}
        </label>
        <textarea
          id="lesson-notes"
          rows={3}
          value={noteValue}
          onChange={(e) => onNoteChange(lesson.id, e.target.value)}
          placeholder={ui.notesPlaceholder}
          className="mt-2 w-full rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
        />
      </div>
    </section>
  );
};
