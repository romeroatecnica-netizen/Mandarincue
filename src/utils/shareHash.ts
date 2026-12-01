import { isSupportedLang, type LangCode } from '../seo/constants';

export interface SharePayload {
  lang: LangCode;
  situationId: string;
  lessonId: string;
  completedLessons: string[];
  score: number;
  streak: number;
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64: string): string {
  const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeShareHash(payload: SharePayload): string {
  const compact = {
    l: payload.lang,
    s: payload.situationId,
    c: payload.lessonId,
    d: payload.completedLessons,
    p: payload.score,
    r: payload.streak,
  };
  return `#m=${toBase64Url(JSON.stringify(compact))}`;
}

export function decodeShareHash(hashString: string): SharePayload | null {
  if (!hashString || !hashString.startsWith('#m=')) return null;
  try {
    const encoded = hashString.slice(3);
    if (!encoded) return null;
    const parsed = JSON.parse(fromBase64Url(encoded)) as {
      l?: unknown;
      s?: unknown;
      c?: unknown;
      d?: unknown;
      p?: unknown;
      r?: unknown;
    };

    const lang: LangCode = typeof parsed.l === 'string' && isSupportedLang(parsed.l) ? parsed.l : 'en';
    const situationId = typeof parsed.s === 'string' ? parsed.s : '';
    const lessonId = typeof parsed.c === 'string' ? parsed.c : '';
    const completedLessons = Array.isArray(parsed.d)
      ? parsed.d.filter((x): x is string => typeof x === 'string')
      : [];
    const score = typeof parsed.p === 'number' && Number.isFinite(parsed.p) ? Math.max(0, Math.floor(parsed.p)) : 0;
    const streak = typeof parsed.r === 'number' && Number.isFinite(parsed.r) ? Math.max(0, Math.floor(parsed.r)) : 0;

    if (!situationId || !lessonId) return null;

    return {
      lang,
      situationId,
      lessonId,
      completedLessons,
      score,
      streak,
    };
  } catch {
    return null;
  }
}

export function buildLiveShareUrl(payload: SharePayload): string {
  const hash = encodeShareHash(payload);
  if (typeof window === 'undefined') {
    return `https://mandarincue.bastelar.com/${hash}`;
  }
  const base = window.location.href.split('#')[0];
  return `${base}${hash}`;
}

export function buildWhatsAppShareUrl(message: string, shareUrl: string): string {
  const fullText = `${message}\n${shareUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(fullText)}`;
}
