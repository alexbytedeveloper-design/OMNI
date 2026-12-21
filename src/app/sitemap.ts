import type { MetadataRoute } from "next";
import { INDEXABLE_ROUTE_KEYS, hreflangUrls, localizedPath, type RouteKey } from "../i18n/routes";
import { LANGS } from "../i18n/config";
import { SITE_URL } from "../lib/seo";

/** Public, indexable routes only (`login` and `/admin` are intentionally excluded). */
const PRIORITY: Record<Exclude<RouteKey, "login">, number> = {
  home: 1,
  services: 0.9,
  contact: 0.8,
  about: 0.8,
  promos: 0.7,
  news: 0.7,
  faq: 0.6,
};

const CHANGE_FREQUENCY: Record<Exclude<RouteKey, "login">, MetadataRoute.Sitemap[number]["changeFrequency"]> = {
  home: "weekly",
  services: "weekly",
  contact: "monthly",
  about: "monthly",
  promos: "weekly",
  news: "weekly",
  faq: "monthly",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const key of INDEXABLE_ROUTE_KEYS) {
    if (key === "login") continue;
    const languages = hreflangUrls(key, SITE_URL);
    for (const lang of LANGS) {
      entries.push({
        url: `${SITE_URL}${localizedPath(lang, key)}`,
        lastModified,
        changeFrequency: CHANGE_FREQUENCY[key],
        priority: PRIORITY[key],
        alternates: { languages },
      });
    }
  }

  return entries;
}
