"use client";
import React, { createContext, useContext, useMemo } from 'react';
import type { Lang } from './config';
import type { Dict } from './getDictionary';

type Ctx = {
  lang: Lang;
  t: (path: string) => string;
  d: Dict;
  /** Returns an array from the dictionary (FAQ, principles, lists…). */
  tl: <T = any>(path: string) => T[];
};
const I18nContext = createContext<Ctx | null>(null);

const pathKeys = new Map<string, string[]>();
function get(obj: any, path: string): any {
  let keys = pathKeys.get(path);
  if (!keys) {
    keys = path.split('.');
    pathKeys.set(path, keys);
  }
  let acc = obj;
  for (const k of keys) {
    if (acc == null) return undefined;
    acc = acc[k];
  }
  return acc;
}

/**
 * The active language and its dictionary are resolved on the server per locale
 * tree (`/`, `/en`, `/pt`, `/pt-ao`), so the first paint already matches the URL.
 * Switching languages navigates to the localized URL (new root layout).
 */
export function I18nProvider({ lang, dict, children }: { lang: Lang; dict: Dict; children: React.ReactNode }) {
  const value = useMemo<Ctx>(
    () => ({
      lang,
      t: (path: string) => {
        const v = get(dict, path);
        return typeof v === 'string' ? v : path;
      },
      tl: <T,>(path: string) => {
        const v = get(dict, path);
        return Array.isArray(v) ? (v as T[]) : [];
      },
      d: dict,
    }),
    [lang, dict]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
