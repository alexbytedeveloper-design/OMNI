export type Lang = 'es' | 'en' | 'ptang' | 'ptbr';

export const LANGS: Lang[] = ['es', 'en', 'ptang', 'ptbr'];

export const LANG_LABELS: Record<Lang, string> = {
  es: 'ES',
  en: 'EN',
  ptang: 'PT (ANG)',
  ptbr: 'PT (BRA)',
};

export const LANG_NAMES: Record<Lang, string> = {
  es: 'Español',
  en: 'English',
  ptang: 'Português (Angola)',
  ptbr: 'Português (Brasil)',
};

export const HTML_LANG: Record<Lang, string> = {
  es: 'es',
  en: 'en',
  ptang: 'pt-AO',
  ptbr: 'pt-BR',
};

/** Detects the device language. Portuguese falls back to the Angola/European variant. */
export function detectLang(): Lang {
  if (typeof navigator === 'undefined') return 'es';
  const candidates = [...(navigator.languages || []), navigator.language].filter(Boolean);
  for (const raw of candidates) {
    const l = raw.toLowerCase();
    if (l === 'pt-br' || l === 'pt_br') return 'ptbr';
    if (l.startsWith('pt')) return 'ptang';
    if (l.startsWith('en')) return 'en';
    if (l.startsWith('es')) return 'es';
  }
  return 'es';
}

export function isLang(value: string | null): value is Lang {
  return value === 'es' || value === 'en' || value === 'ptang' || value === 'ptbr';
}
