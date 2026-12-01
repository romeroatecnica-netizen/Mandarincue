import React from 'react';
import { LANG_META, SUPPORTED_LANGS, type LangCode } from '../seo/constants';
import type { UiStrings } from '../i18n/ui';

interface HeaderProps {
  lang: LangCode;
  onLangChange: (lang: LangCode) => void;
  ui: UiStrings;
}

export const Header: React.FC<HeaderProps> = ({ lang, onLangChange, ui }) => {
  return (
    <header className="border-b border-slate-200 bg-white no-print">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <a
          href="#course"
          className="text-lg font-bold tracking-tight text-[#1E40AF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
        >
          MandarinCue
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <a
            href="#course"
            className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
          >
            {ui.navCourse}
          </a>
          <a
            href="#challenges"
            className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
          >
            {ui.navChallenges}
          </a>
          <a
            href="#guide"
            className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
          >
            {ui.navGuide}
          </a>
          <a
            href="#faq"
            className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
          >
            {ui.navFaq}
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <label htmlFor="lang-select" className="sr-only">
            {ui.langLabel}
          </label>
          <select
            id="lang-select"
            value={lang}
            onChange={(e) => onLangChange(e.target.value as LangCode)}
            aria-label={ui.langLabel}
            className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1E40AF] focus:border-[#1E40AF] focus:outline-none whitespace-nowrap shrink-0 min-h-[40px]"
          >
            {SUPPORTED_LANGS.map((code) => (
              <option key={code} value={code}>
                {LANG_META[code].nativeName} ({code.toUpperCase()})
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
};
