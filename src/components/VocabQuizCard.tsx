import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Volume2,
  XCircle,
  ArrowRight,
} from 'lucide-react';
import { ALL_LESSONS } from '../data/curriculum';
import { VOCAB_QUIZ_UI } from '../i18n/vocabQuizUi';
import type { LangCode } from '../seo/constants';
import type { Lesson, PhraseCard } from '../types/course';

interface VocabQuizCardProps {
  lesson: Lesson;
  lang: LangCode;
  isQuizSolved: boolean;
  onSolveQuiz: (lessonId: string) => void;
  onSpeakText: (text: string) => void;
}

type QuizMode = 'meaning-to-zh' | 'zh-to-meaning';

interface QuizQuestion {
  target: PhraseCard;
  mode: QuizMode;
  options: PhraseCard[];
  correctIndex: number;
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const copy = [...arr];
  let s = seed || 1;
  for (let i = copy.length - 1; i > 0; i -= 1) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function buildLessonQuestions(lesson: Lesson, attemptSeed: number): QuizQuestion[] {
  const externalPool = ALL_LESSONS.filter((l) => l.id !== lesson.id).flatMap(
    (l) => l.phrases
  );

  return lesson.phrases.map((target, qIdx) => {
    const mode: QuizMode = qIdx % 2 === 0 ? 'meaning-to-zh' : 'zh-to-meaning';
    const seed = hashSeed(`${lesson.id}:${target.id}:${attemptSeed}:${qIdx}`);

    // Prefer 1 distractor from same lesson + 2 from other lessons for authentic discrimination
    const sameLessonOthers = seededShuffle(
      lesson.phrases.filter((p) => p.id !== target.id),
      seed + 11
    ).slice(0, 1);
    const externalDistractors = seededShuffle(
      externalPool.filter((p) => p.hanzi !== target.hanzi),
      seed + 29
    ).slice(0, 2);

    const rawOptions = [target, ...sameLessonOthers, ...externalDistractors];
    const shuffledOptions = seededShuffle(rawOptions, seed + 53);
    const correctIndex = shuffledOptions.findIndex((o) => o.id === target.id);

    return {
      target,
      mode,
      options: shuffledOptions,
      correctIndex,
    };
  });
}

export const VocabQuizCard: React.FC<VocabQuizCardProps> = ({
  lesson,
  lang,
  isQuizSolved,
  onSolveQuiz,
  onSpeakText,
}) => {
  const vq = VOCAB_QUIZ_UI[lang];

  const [attemptSeed, setAttemptSeed] = useState<number>(0);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [showPinyin, setShowPinyin] = useState<boolean>(false);
  const [finished, setFinished] = useState<boolean>(false);

  const questions = useMemo(
    () => buildLessonQuestions(lesson, attemptSeed),
    [lesson, attemptSeed]
  );

  useEffect(() => {
    setAttemptSeed(0);
    setCurrentIdx(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setShowPinyin(false);
    setFinished(false);
  }, [lesson.id]);

  const activeQuestion = questions[currentIdx] ?? questions[0];
  const hasAnswered = selectedOption !== null;
  const isCorrect = hasAnswered && selectedOption === activeQuestion.correctIndex;

  const handleChoose = (optIdx: number) => {
    if (hasAnswered) return;
    setSelectedOption(optIdx);
    const nextCorrect =
      optIdx === activeQuestion.correctIndex ? correctCount + 1 : correctCount;
    if (optIdx === activeQuestion.correctIndex) {
      setCorrectCount(nextCorrect);
    }

    if (currentIdx === questions.length - 1 && nextCorrect === questions.length) {
      if (!isQuizSolved) {
        onSolveQuiz(lesson.id);
      }
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setShowPinyin(false);
    } else {
      setFinished(true);
    }
  };

  const handleRetry = () => {
    setAttemptSeed((prev) => prev + 1);
    setCurrentIdx(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setShowPinyin(false);
    setFinished(false);
  };

  return (
    <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 no-print">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <BookOpenCheck className="h-5 w-5 text-[#1E40AF] shrink-0" aria-hidden="true" />
            <h3 className="text-lg font-bold text-slate-900">{vq.title}</h3>
          </div>
          <p className="mt-0.5 text-xs text-slate-600">{vq.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
          <span className="text-slate-600 tabular-nums">
            {vq.questionLabel} {Math.min(currentIdx + 1, questions.length)} / {questions.length}
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="text-[#1E40AF] tabular-nums">
            {vq.scoreLabel}: {correctCount} / {questions.length}
          </span>
          {isQuizSolved && (
            <span className="inline-flex items-center gap-1 text-[#059669] tabular-nums">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>{vq.solvedBadge}</span>
            </span>
          )}
        </div>
      </div>

      {/* Progress dots/bar */}
      <div className="mt-3 grid grid-cols-4 gap-1.5" aria-hidden="true">
        {questions.map((q, idx) => (
          <div
            key={q.target.id}
            className={`h-1.5 rounded-full transition-colors ${
              idx < currentIdx || (idx === currentIdx && finished)
                ? 'bg-[#059669]'
                : idx === currentIdx
                  ? 'bg-[#1E40AF]'
                  : 'bg-slate-100'
            }`}
          />
        ))}
      </div>

      {!finished ? (
        <div className="mt-4">
          {/* Question Prompt Box */}
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            {activeQuestion.mode === 'meaning-to-zh' ? (
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  {vq.promptMeaningToZh}
                </p>
                <p className="mt-1.5 text-base font-bold text-slate-900 sm:text-lg">
                  {activeQuestion.target.meanings[lang]}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    {vq.promptZhToMeaning}
                  </p>
                  <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                    {activeQuestion.target.hanzi}
                  </p>
                  {showPinyin && (
                    <p className="mt-1 text-sm font-semibold text-[#B45309]">
                      {activeQuestion.target.pinyin}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSpeakText(activeQuestion.target.hanzi)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#1E40AF] hover:border-[#1E40AF] min-h-[38px]"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{vq.listenPrompt}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowPinyin((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-slate-300 min-h-[38px]"
                  >
                    {showPinyin ? (
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{showPinyin ? vq.hidePinyinHint : vq.showPinyinHint}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 4 Options */}
          <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {activeQuestion.options.map((opt, idx) => {
              const isPicked = selectedOption === idx;
              const isRight = idx === activeQuestion.correctIndex;

              let btnStyle =
                'border-slate-200 bg-white hover:border-[#1E40AF] hover:bg-indigo-50/30';
              if (hasAnswered) {
                if (isRight) {
                  btnStyle = 'border-[#059669] bg-emerald-50 text-emerald-950';
                } else if (isPicked && !isRight) {
                  btnStyle = 'border-amber-500 bg-amber-50 text-amber-950';
                } else {
                  btnStyle = 'border-slate-200 bg-slate-50/60 opacity-75';
                }
              }

              return (
                <button
                  key={`${opt.id}-${idx}`}
                  type="button"
                  disabled={hasAnswered}
                  onClick={() => handleChoose(idx)}
                  className={`flex flex-col justify-center rounded-xl border p-3.5 text-start transition-colors min-h-[76px] ${btnStyle}`}
                >
                  {activeQuestion.mode === 'meaning-to-zh' ? (
                    <>
                      <span className="text-base font-bold text-slate-900">
                        {opt.hanzi}
                      </span>
                      <span className="mt-0.5 text-xs font-semibold text-[#B45309]">
                        {opt.pinyin}
                      </span>
                    </>
                  ) : (
                    <span className="text-sm font-medium text-slate-900 leading-snug">
                      {opt.meanings[lang]}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Answer Feedback & Next Button */}
          {hasAnswered && (
            <div
              role="status"
              className={`mt-4 flex flex-col gap-3 rounded-xl border p-3.5 sm:flex-row sm:items-center sm:justify-between ${
                isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                  : 'border-amber-200 bg-amber-50 text-amber-950'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {isCorrect ? (
                  <CheckCircle2
                    className="h-5 w-5 text-[#059669] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <XCircle
                    className="h-5 w-5 text-[#D97706] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <div className="text-xs leading-relaxed">
                  <p className="font-bold">
                    {isCorrect ? vq.correctLabel : vq.wrongLabel}
                  </p>
                  <p className="mt-0.5 font-medium">
                    {activeQuestion.target.hanzi} ({activeQuestion.target.pinyin}) —{' '}
                    {activeQuestion.target.meanings[lang]}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-900 shrink-0 min-h-[40px]"
              >
                <span>
                  {currentIdx < questions.length - 1 ? vq.nextQuestion : vq.finishQuiz}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div
          role="status"
          className={`mt-4 flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
            correctCount === questions.length
              ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
              : 'border-slate-200 bg-[#F8FAFC] text-slate-900'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2
              className={`h-5 w-5 shrink-0 ${
                correctCount === questions.length ? 'text-[#059669]' : 'text-[#1E40AF]'
              }`}
              aria-hidden="true"
            />
            <p className="text-sm font-bold tabular-nums">
              {correctCount === questions.length
                ? vq.perfectMsg
                : `${vq.finishedMsg} ${correctCount} / ${questions.length}`}
            </p>
          </div>

          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-[#1E40AF] hover:text-[#1E40AF] shrink-0 min-h-[40px]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{vq.retryQuiz}</span>
          </button>
        </div>
      )}
    </div>
  );
};
