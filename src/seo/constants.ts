export const CANONICAL_ORIGIN = 'https://mandarincue.bastelar.com';

export const SUPPORTED_LANGS = [
  'en',
  'es',
  'fr',
  'de',
  'pt',
  'ar',
  'hi',
  'ru',
  'zh',
  'ja',
] as const;

export type LangCode = (typeof SUPPORTED_LANGS)[number];

export interface LangMeta {
  code: LangCode;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  bcp47: string;
}

export const LANG_META: Record<LangCode, LangMeta> = {
  en: { code: 'en', nativeName: 'English', dir: 'ltr', bcp47: 'en' },
  es: { code: 'es', nativeName: 'Español', dir: 'ltr', bcp47: 'es' },
  fr: { code: 'fr', nativeName: 'Français', dir: 'ltr', bcp47: 'fr' },
  de: { code: 'de', nativeName: 'Deutsch', dir: 'ltr', bcp47: 'de' },
  pt: { code: 'pt', nativeName: 'Português', dir: 'ltr', bcp47: 'pt' },
  ar: { code: 'ar', nativeName: 'العربية', dir: 'rtl', bcp47: 'ar' },
  hi: { code: 'hi', nativeName: 'हिन्दी', dir: 'ltr', bcp47: 'hi' },
  ru: { code: 'ru', nativeName: 'Русский', dir: 'ltr', bcp47: 'ru' },
  zh: { code: 'zh', nativeName: '中文', dir: 'ltr', bcp47: 'zh-CN' },
  ja: { code: 'ja', nativeName: '日本語', dir: 'ltr', bcp47: 'ja' },
};

export function isSupportedLang(value: string | null | undefined): value is LangCode {
  if (!value) return false;
  return (SUPPORTED_LANGS as readonly string[]).includes(value);
}

export function getCanonicalUrl(lang: LangCode): string {
  return lang === 'en' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

export function detectInitialLang(hashLang?: string | null): LangCode {
  if (hashLang && isSupportedLang(hashLang)) {
    return hashLang;
  }
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get('lang');
    if (isSupportedLang(queryLang)) {
      return queryLang;
    }
    try {
      const saved = window.localStorage.getItem('mandarincue_lang');
      if (isSupportedLang(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    const navLang = window.navigator.language?.toLowerCase().split('-')[0];
    if (isSupportedLang(navLang)) {
      return navLang;
    }
  }
  return 'en';
}

export interface SeoHeadPayload {
  lang: LangCode;
  title: string;
  description: string;
  courseName: string;
  courseDescription: string;
  howToName: string;
  howToSteps: { name: string; text: string }[];
  faqs: { q: string; a: string }[];
}

export function syncSeoHead(payload: SeoHeadPayload): void {
  if (typeof document === 'undefined') return;
  const { lang, title, description, courseName, courseDescription, howToName, howToSteps, faqs } = payload;
  const meta = LANG_META[lang];
  const canonicalUrl = getCanonicalUrl(lang);

  document.documentElement.lang = meta.bcp47;
  document.documentElement.dir = meta.dir;
  document.title = title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[property="og:url"]', canonicalUrl);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', description);

  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.setAttribute('href', canonicalUrl);
  }

  const ldScript = document.getElementById('mandarincue-jsonld');
  if (ldScript) {
    const graph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          name: 'MandarinCue',
          url: canonicalUrl,
          applicationCategory: 'EducationalApplication',
          operatingSystem: 'All',
          inLanguage: meta.bcp47,
          description,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@type': 'Course',
          name: courseName,
          description: courseDescription,
          inLanguage: meta.bcp47,
          url: canonicalUrl,
          provider: {
            '@type': 'Organization',
            name: 'MandarinCue',
            url: `${CANONICAL_ORIGIN}/`,
          },
        },
        {
          '@type': 'HowTo',
          name: howToName,
          inLanguage: meta.bcp47,
          step: howToSteps.map((s, idx) => ({
            '@type': 'HowToStep',
            position: idx + 1,
            name: s.name,
            text: s.text,
          })),
        },
        {
          '@type': 'FAQPage',
          inLanguage: meta.bcp47,
          mainEntity: faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        },
      ],
    };
    ldScript.textContent = JSON.stringify(graph);
  }
}
