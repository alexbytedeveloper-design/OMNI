import type { Lang } from "./config";
import es from "./locales/es.json";
import en from "./locales/en.json";
import ptang from "./locales/ptang.json";
import ptbr from "./locales/ptbr.json";

export type Dict = typeof es;

const dictionaries: Record<Lang, Dict> = {
  es,
  en: en as Dict,
  ptang: ptang as Dict,
  ptbr: ptbr as Dict,
};

/** Server-side dictionary lookup. Client components receive the dictionary via I18nProvider. */
export function getDictionary(lang: Lang): Dict {
  return dictionaries[lang];
}
