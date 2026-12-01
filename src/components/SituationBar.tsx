import React from 'react';
import {
  Briefcase,
  Compass,
  HeartPulse,
  Home,
  ShoppingBag,
  Sparkles,
  Users,
  Utensils,
  Shuffle,
  CheckCircle2,
} from 'lucide-react';
import type { LangCode } from '../seo/constants';
import type { Situation, UrgencyCategory } from '../types/course';
import type { UiStrings } from '../i18n/ui';

interface SituationBarProps {
  situations: Situation[];
  activeSituationId: string;
  activeLessonId: string;
  completedLessons: string[];
  lang: LangCode;
  ui: UiStrings;
  onSelectSituation: (situationId: string) => void;
  onSelectLesson: (lessonId: string) => void;
  onRandomScenario: () => void;
}

const CATEGORY_ICONS: Record<UrgencyCategory, React.FC<{ className?: string }>> = {
  travel: Compass,
  food: Utensils,
  social: Users,
  shopping: ShoppingBag,
  work: Briefcase,
  urgent: HeartPulse,
  daily: Home,
  fun: Sparkles,
};

export const SituationBar: React.FC<SituationBarProps> = ({
  situations,
  activeSituationId,
  activeLessonId,
  completedLessons,
  lang,
  ui,
  onSelectSituation,
  onSelectLesson,
  onRandomScenario,
}) => {
  const activeSituation = situations.find((s) => s.id === activeSituationId) ?? situations[0];

  return (
    <section id="course" className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 no-print">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
          <span>{ui.allSituationsLabel}</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            {completedLessons.length} / 24
          </span>
        </div>

        <button
          type="button"
          onClick={onRandomScenario}
          className="inline-flex items-center gap-2 rounded-lg bg-[#D97706] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706] whitespace-nowrap shrink-0 min-h-[40px]"
        >
          <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{ui.randomScenarioBtn}</span>
        </button>
      </div>

      {/* 8 Situation Cards Grid */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {situations.map((sit) => {
          const Icon = CATEGORY_ICONS[sit.category];
          const isActive = sit.id === activeSituation.id;
          const doneCount = sit.lessons.filter((l) => completedLessons.includes(l.id)).length;
          const pct = Math.round((doneCount / sit.lessons.length) * 100);

          return (
            <button
              key={sit.id}
              type="button"
              onClick={() => onSelectSituation(sit.id)}
              className={`group flex flex-col justify-between rounded-xl border p-3.5 text-start transition-colors min-h-[84px] ${
                isActive
                  ? 'border-[#1E40AF] bg-indigo-50/70 text-slate-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-[#1E40AF]' : 'text-slate-400 group-hover:text-slate-600'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-slate-900 line-clamp-1">
                    {sit.order}. {sit.title[lang]}
                  </span>
                </div>
                <span
                  className={`text-xs font-semibold tabular-nums shrink-0 ${
                    pct === 100 ? 'text-[#059669]' : isActive ? 'text-[#1E40AF]' : 'text-slate-500'
                  }`}
                >
                  {pct}%
                </span>
              </div>

              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full transition-all duration-200 ${
                    pct === 100 ? 'bg-[#059669]' : 'bg-[#1E40AF]'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Situation 3-Lesson Tabs */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <h2 className="text-base font-bold text-slate-900">
              {activeSituation.order}. {activeSituation.title[lang]}
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              {activeSituation.subtitle[lang]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 p-1">
            {activeSituation.lessons.map((lesson) => {
              const selected = lesson.id === activeLessonId;
              const completed = completedLessons.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => onSelectLesson(lesson.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap min-h-[36px] ${
                    selected
                      ? 'bg-white text-[#1E40AF] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {completed && (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#059669] shrink-0" aria-hidden="true" />
                  )}
                  <span className="tabular-nums">
                    {lesson.order}. {lesson.title[lang]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
