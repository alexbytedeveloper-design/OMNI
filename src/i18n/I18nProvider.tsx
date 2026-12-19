"use client";
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import es from './locales/es.json';
import en from './locales/en.json';
import ptang from './locales/ptang.json';
import ptbr from './locales/ptbr.json';
import { detectLang, isLang, HTML_LANG, type Lang } from './config';

type Dict = typeof es;
const dicts: Record<Lang, Dict> = {
  es,
  en: en as unknown as Dict,
  ptang: ptang as unknown as Dict,
  ptbr: ptbr as unknown as Dict,
};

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

  useEffect(() => {
    const saved = localStorage.getItem('omni-lang');
    if (isLang(saved)) {
      setLangState(saved);
    } else {
      const det = detectLang();
      setLangState(det);
      localStorage.setItem('omni-lang', det);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem('omni-lang', l);
  };

  const value = useMemo<Ctx>(() => {
    const read = (path: string): any => {
      const v = get(dicts[lang], path);
      if (v != null) return v;
      return get(dicts.es, path);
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
      d: dicts[lang],
    };
  }, [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
