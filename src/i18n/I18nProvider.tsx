"use client";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import es from './locales/es.json';
import { detectLang, isLang, HTML_LANG, type Lang } from './config';

type Dict = typeof es;
/** Spanish ships with the initial bundle (default/fallback); other locales load on demand. */
const loaders: Record<Exclude<Lang, 'es'>, () => Promise<Dict>> = {
  en: () => import('./locales/en.json').then((m) => m.default as unknown as Dict),
  ptang: () => import('./locales/ptang.json').then((m) => m.default as unknown as Dict),
  ptbr: () => import('./locales/ptbr.json').then((m) => m.default as unknown as Dict),
};

/**
 * Warms the on-demand locale chunks (no-op for Spanish, already bundled).
 * Called when the language menu opens so switching feels instant.
 */
export function prefetchLocales() {
  void Promise.all(Object.values(loaders).map((load) => load().catch(() => undefined)));
}

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (path: string) => string;
  d: Dict;
  /** Returns an array from the dictionary (FAQ, principles, lists…). */
  tl: <T = any>(path: string) => T[];
};
const I18nContext = createContext<Ctx | null>(null);

function get(obj: any, path: string): any {
  return path.split('.').reduce((acc, k) => (acc && acc[k] != null ? acc[k] : undefined), obj);
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('es');
  const [dict, setDict] = useState<Dict>(es);
  const requested = useRef<Lang>('es');

  const applyLang = useCallback((next: Lang) => {
    requested.current = next;
    if (next === 'es') {
      setLangState('es');
      setDict(es);
      return;
    }
    loaders[next]()
      .then((loaded) => {
        // Ignore stale responses when the user switched language again mid-load.
        if (requested.current !== next) return;
        setLangState(next);
        setDict(loaded);
      })
      .catch(() => {
        /* Keep the current locale if the chunk fails to load. */
      });
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('omni-lang');
    if (isLang(saved)) {
      applyLang(saved);
    } else {
      const det = detectLang();
      localStorage.setItem('omni-lang', det);
      applyLang(det);
    }
  }, [applyLang]);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
  }, [lang]);

  const setLang = useCallback(
    (l: Lang) => {
      localStorage.setItem('omni-lang', l);
      applyLang(l);
    },
    [applyLang]
  );

  const value = useMemo<Ctx>(() => {
    const read = (path: string): any => {
      const v = get(dict, path);
      if (v != null) return v;
      return get(es, path);
    };
    return {
      lang,
      setLang,
      t: (path: string) => {
        const v = read(path);
        return typeof v === 'string' ? v : path;
      },
      tl: <T,>(path: string) => {
        const v = read(path);
        return Array.isArray(v) ? (v as T[]) : [];
      },
      d: dict,
    };
  }, [lang, dict, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
