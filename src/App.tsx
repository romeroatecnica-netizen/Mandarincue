import { useEffect, useMemo, useState } from 'react';
import { ALL_LESSONS, SITUATIONS, TOTAL_LESSONS, TOTAL_PHRASES } from './data/curriculum';
import { EDITORIAL_SEO } from './i18n/seoEditorial';
import { UI_STRINGS } from './i18n/ui';
import { detectInitialLang, syncSeoHead, type LangCode } from './seo/constants';
import type { ProgressState } from './types/course';
import { decodeShareHash, encodeShareHash } from './utils/shareHash';
import { Header } from './components/Header';
import { SituationBar } from './components/SituationBar';
import { LessonWorkspace } from './components/LessonWorkspace';
import { ProgressAndSharePanel } from './components/ProgressAndSharePanel';
import { AdSenseSlot } from './components/AdSenseSlot';
import { EditorialSeoSection } from './components/EditorialSeoSection';

const STORAGE_PROGRESS_KEY = 'mandarincue_progress_v1';
const STORAGE_LANG_KEY = 'mandarincue_lang';

const DEFAULT_PROGRESS: ProgressState = {
  completedLessons: [],
  masteredPhrases: [],
  solvedChallenges: [],
  solvedVocabQuizzes: [],
  score: 0,
  streak: 0,
  bestStreak: 0,
  notes: {},
  customYoutubeIds: {},
};

function loadStoredProgress(): ProgressState {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      masteredPhrases: Array.isArray(parsed.masteredPhrases) ? parsed.masteredPhrases : [],
      solvedChallenges: Array.isArray(parsed.solvedChallenges) ? parsed.solvedChallenges : [],
      solvedVocabQuizzes: Array.isArray(parsed.solvedVocabQuizzes)
        ? parsed.solvedVocabQuizzes
        : [],
      score: typeof parsed.score === 'number' ? parsed.score : 0,
      streak: typeof parsed.streak === 'number' ? parsed.streak : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
      customYoutubeIds:
        parsed.customYoutubeIds && typeof parsed.customYoutubeIds === 'object'
          ? parsed.customYoutubeIds
          : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const initialShare = useMemo(() => {
    if (typeof window === 'undefined') return null;
    return decodeShareHash(window.location.hash);
  }, []);

  const [lang, setLang] = useState<LangCode>(() =>
    detectInitialLang(initialShare?.lang ?? null)
  );
  const [progress, setProgress] = useState<ProgressState>(() => loadStoredProgress());

  const [activeSituationId, setActiveSituationId] = useState<string>(() => {
    if (
      initialShare?.situationId &&
      SITUATIONS.some((s) => s.id === initialShare.situationId)
    ) {
      return initialShare.situationId;
    }
    return SITUATIONS[0].id;
  });

  const [activeLessonId, setActiveLessonId] = useState<string>(() => {
    if (
      initialShare?.lessonId &&
      ALL_LESSONS.some((l) => l.id === initialShare.lessonId)
    ) {
      return initialShare.lessonId;
    }
    return SITUATIONS[0].lessons[0].id;
  });

  const [showSharedBanner, setShowSharedBanner] = useState<boolean>(
    Boolean(initialShare)
  );

  const ui = UI_STRINGS[lang];
  const editorial = EDITORIAL_SEO[lang];

  const activeSituation =
    SITUATIONS.find((s) => s.id === activeSituationId) ?? SITUATIONS[0];
  const activeLesson =
    activeSituation.lessons.find((l) => l.id === activeLessonId) ??
    ALL_LESSONS.find((l) => l.id === activeLessonId) ??
    activeSituation.lessons[0];

  // Persist progress in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  // Persist language preference and synchronize SEO <head>
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
    syncSeoHead({
      lang,
      title: ui.seoTitle,
      description: ui.seoDescription,
      courseName: ui.courseSchemaName,
      courseDescription: ui.courseSchemaDesc,
      howToName: editorial.howToName,
      howToSteps: editorial.howToSteps,
      faqs: editorial.faqs,
    });
  }, [lang, ui, editorial]);

  // Keep #m=... hash synced without cluttering browser history
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = encodeShareHash({
      lang,
      situationId: activeSituation.id,
      lessonId: activeLesson.id,
      completedLessons: progress.completedLessons,
      score: progress.score,
      streak: progress.streak,
    });
    window.history.replaceState(null, '', hash);
  }, [
    lang,
    activeSituation.id,
    activeLesson.id,
    progress.completedLessons,
    progress.score,
    progress.streak,
  ]);

  // Listen to external hash edits
  useEffect(() => {
    const onHashChange = () => {
      const decoded = decodeShareHash(window.location.hash);
      if (!decoded) return;
      setLang(decoded.lang);
      if (SITUATIONS.some((s) => s.id === decoded.situationId)) {
        setActiveSituationId(decoded.situationId);
      }
      if (ALL_LESSONS.some((l) => l.id === decoded.lessonId)) {
        setActiveLessonId(decoded.lessonId);
      }
      setShowSharedBanner(true);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectSituation = (situationId: string) => {
    const target = SITUATIONS.find((s) => s.id === situationId);
    if (!target) return;
    setActiveSituationId(target.id);
    setActiveLessonId(target.lessons[0].id);
  };

  const handleSelectLesson = (lessonId: string) => {
    const target = ALL_LESSONS.find((l) => l.id === lessonId);
    if (!target) return;
    setActiveSituationId(target.situationId);
    setActiveLessonId(target.id);
  };

  const handleRandomScenario = () => {
    const pool = ALL_LESSONS.filter((l) => l.id !== activeLesson.id);
    const chosen = pool[Math.floor(Math.random() * pool.length)] ?? ALL_LESSONS[0];
    setActiveSituationId(chosen.situationId);
    setActiveLessonId(chosen.id);
  };

  const handleToggleLessonComplete = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      return { ...prev, completedLessons };
    });
  };

  const handleTogglePhraseMastered = (phraseId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredPhrases.includes(phraseId);
      const masteredPhrases = exists
        ? prev.masteredPhrases.filter((id) => id !== phraseId)
        : [...prev.masteredPhrases, phraseId];
      return { ...prev, masteredPhrases };
    });
  };

  const handleSolveChallenge = (lessonId: string) => {
    setProgress((prev) => {
      if (prev.solvedChallenges.includes(lessonId)) return prev;
      const nextStreak = prev.streak + 1;
      const bestStreak = Math.max(prev.bestStreak, nextStreak);
      const completedLessons = prev.completedLessons.includes(lessonId)
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId];
      return {
        ...prev,
        solvedChallenges: [...prev.solvedChallenges, lessonId],
        completedLessons,
        score: prev.score + 25,
        streak: nextStreak,
        bestStreak,
      };
    });
  };

  const handleSolveVocabQuiz = (lessonId: string) => {
    setProgress((prev) => {
      if (prev.solvedVocabQuizzes.includes(lessonId)) return prev;
      const nextStreak = prev.streak + 1;
      const bestStreak = Math.max(prev.bestStreak, nextStreak);
      return {
        ...prev,
        solvedVocabQuizzes: [...prev.solvedVocabQuizzes, lessonId],
        score: prev.score + 20,
        streak: nextStreak,
        bestStreak,
      };
    });
  };

  const handleBreakStreak = () => {
    setProgress((prev) => ({
      ...prev,
      streak: 0,
    }));
  };

  const handleNoteChange = (lessonId: string, value: string) => {
    setProgress((prev) => ({
      ...prev,
      notes: {
        ...prev.notes,
        [lessonId]: value,
      },
    }));
  };

  const handleSaveYoutubeId = (lessonId: string, videoId: string | null) => {
    setProgress((prev) => {
      const next = { ...prev.customYoutubeIds };
      if (videoId) {
        next[lessonId] = videoId;
      } else {
        delete next[lessonId];
      }
      return { ...prev, customYoutubeIds: next };
    });
  };

  const handleNextLesson = () => {
    const idx = ALL_LESSONS.findIndex((l) => l.id === activeLesson.id);
    const next = ALL_LESSONS[(idx + 1) % ALL_LESSONS.length];
    setActiveSituationId(next.situationId);
    setActiveLessonId(next.id);
  };

  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <Header lang={lang} onLangChange={setLang} ui={ui} />

      <main className="pb-12">
        {/* Shared Link Banner */}
        {showSharedBanner && (
          <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6 no-print">
            <div
              role="status"
              className="flex items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-xs font-medium text-[#1E40AF]"
            >
              <span>{ui.sharedBannerNotice}</span>
              <button
                type="button"
                onClick={() => setShowSharedBanner(false)}
                className="font-semibold underline shrink-0"
              >
                {ui.dismissLabel}
              </button>
            </div>
          </div>
        )}

        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-4 pt-7 sm:px-6 no-print">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
              <span>{SITUATIONS.length} Situations</span>
              <span aria-hidden="true">·</span>
              <span>{TOTAL_LESSONS} Lessons</span>
              <span aria-hidden="true">·</span>
              <span>{TOTAL_PHRASES} Phrases</span>
              <span aria-hidden="true">·</span>
              <span>汉字 + Pīnyīn + zh-CN Audio</span>
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
              {ui.heroTitle}
            </h1>
            <p className="mt-2.5 text-sm text-slate-600 leading-relaxed sm:text-base">
              {ui.heroSubtitle}
            </p>
          </div>
        </section>

        {/* 8 Situations & 3-Lesson Tabs */}
        <SituationBar
          situations={SITUATIONS}
          activeSituationId={activeSituation.id}
          activeLessonId={activeLesson.id}
          completedLessons={progress.completedLessons}
          lang={lang}
          ui={ui}
          onSelectSituation={handleSelectSituation}
          onSelectLesson={handleSelectLesson}
          onRandomScenario={handleRandomScenario}
        />

        {/* Active Lesson Phrase Cards, Audio, YouTube & Scene Challenge */}
        <LessonWorkspace
          situation={activeSituation}
          lesson={activeLesson}
          lang={lang}
          ui={ui}
          isLessonCompleted={progress.completedLessons.includes(activeLesson.id)}
          masteredPhrases={progress.masteredPhrases}
          isChallengeSolved={progress.solvedChallenges.includes(activeLesson.id)}
          isVocabQuizSolved={progress.solvedVocabQuizzes.includes(activeLesson.id)}
          score={progress.score}
          streak={progress.streak}
          noteValue={progress.notes[activeLesson.id] ?? ''}
          customYoutubeId={progress.customYoutubeIds[activeLesson.id]}
          onToggleLessonComplete={handleToggleLessonComplete}
          onTogglePhraseMastered={handleTogglePhraseMastered}
          onSolveChallenge={handleSolveChallenge}
          onSolveVocabQuiz={handleSolveVocabQuiz}
          onBreakStreak={handleBreakStreak}
          onNoteChange={handleNoteChange}
          onSaveYoutubeId={handleSaveYoutubeId}
          onNextLesson={handleNextLesson}
        />

        {/* Progress Telemetry, MandarinCueSvg & Share / JSON Backup */}
        <ProgressAndSharePanel
          lang={lang}
          ui={ui}
          situation={activeSituation}
          lesson={activeLesson}
          progress={progress}
          onImportProgress={setProgress}
          onResetProgress={handleResetProgress}
        />

        {/* AdSense Slot 1 (Reserved min-height, zero CLS, hidden on print) */}
        <AdSenseSlot
          slotName="mandarincue-mid-course"
          label={ui.adReservedLabel}
          minHeightClass="min-h-[120px]"
        />

        {/* Editorial SEO Guide, Transparent Notice, FAQ & Contextual Affiliate */}
        <EditorialSeoSection editorial={editorial} ui={ui} />

        {/* AdSense Slot 2 (Reserved min-height, zero CLS, hidden on print) */}
        <AdSenseSlot
          slotName="mandarincue-bottom"
          label={ui.adReservedLabel}
          minHeightClass="min-h-[160px]"
        />
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500 no-print">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p>{ui.footerText}</p>
        </div>
      </footer>
    </div>
  );
}
