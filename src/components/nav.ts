import type { RouteKey } from "../i18n/routes";

/** Main navigation: logical route key + dictionary key for the visible label. */
export const navItems: { key: RouteKey; labelKey: string }[] = [
  { key: "home", labelKey: "nav.home" },
  { key: "about", labelKey: "nav.about" },
  { key: "services", labelKey: "nav.services" },
  { key: "contact", labelKey: "nav.cta" },
  { key: "news", labelKey: "nav.news" },
  { key: "promos", labelKey: "nav.promos" },
  { key: "faq", labelKey: "nav.faq" },
];
