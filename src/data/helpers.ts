import type { LocalizedText } from '../types/course';

export function loc(
  en: string,
  es: string,
  fr: string,
  de: string,
  pt: string,
  ar: string,
  hi: string,
  ru: string,
  zh: string,
  ja: string
): LocalizedText {
  return { en, es, fr, de, pt, ar, hi, ru, zh, ja };
}
