import type { Lang } from "./config";

export type RouteKey = "home" | "about" | "services" | "contact" | "news" | "promos" | "faq" | "login";

export const ROUTE_KEYS: RouteKey[] = ["home", "about", "services", "contact", "news", "promos", "faq", "login"];

/** Routes that are publicly indexable (everything except the login page). */
export const INDEXABLE_ROUTE_KEYS: RouteKey[] = ROUTE_KEYS.filter((key) => key !== "login");

/** URL prefix for every language. Spanish is the default locale at the root. */
export const LANG_SEGMENTS: Record<Lang, string> = {
  es: "",
  en: "en",
  ptbr: "pt",
  ptang: "pt-ao",
};

/** First path segment -> language for the non-default localized trees. */
export const SEGMENT_TO_LANG: Record<string, Lang> = {
  en: "en",
  pt: "ptbr",
  "pt-ao": "ptang",
};

export const PAGE_SLUGS: Record<Lang, Record<RouteKey, string>> = {
  es: {
    home: "",
    about: "nosotros",
    services: "servicios",
    contact: "cta",
    news: "noticias",
    promos: "promociones",
    faq: "faq",
    login: "login",
  },
  en: {
    home: "",
    about: "about",
    services: "services",
    contact: "contact",
    news: "news",
    promos: "promotions",
    faq: "faq",
    login: "login",
  },
  ptbr: {
    home: "",
    about: "sobre",
    services: "servicos",
    contact: "contato",
    news: "noticias",
    promos: "promocoes",
    faq: "faq",
    login: "login",
  },
  ptang: {
    home: "",
    about: "sobre",
    services: "servicos",
    contact: "contacto",
    news: "noticias",
    promos: "promocoes",
    faq: "faq",
    login: "login",
  },
};

/** hreflang codes (also used for <html lang>) and their visible language codes. */
export const HREFLANG_CODES: Record<Lang, string> = {
  es: "es",
  en: "en",
  ptbr: "pt-BR",
  ptang: "pt-AO",
};

export function isRouteKey(value: string): value is RouteKey {
  return (ROUTE_KEYS as string[]).includes(value);
}

export function langFromSegment(segment: string): Lang | null {
  return SEGMENT_TO_LANG[segment] ?? null;
}

/**
 * Builds the localized path for a logical route.
 * `suffix` may contain a query string and/or hash, e.g. `?campo=arte#transversales`.
 */
export function localizedPath(lang: Lang, key: RouteKey, suffix = ""): string {
  const segment = LANG_SEGMENTS[lang];
  const slug = PAGE_SLUGS[lang][key];
  const parts = [segment, slug].filter(Boolean);
  return `${parts.length ? `/${parts.join("/")}` : "/"}${suffix}`;
}

function normalizePathname(pathname: string): string {
  const withoutQuery = (pathname || "/").split(/[?#]/, 1)[0] || "/";
  const withSlash = withoutQuery.startsWith("/") ? withoutQuery : `/${withoutQuery}`;
  const trimmed = withSlash.replace(/\/+$/, "");
  return trimmed || "/";
}

const ES_PATHS: Record<string, RouteKey> = Object.fromEntries(
  ROUTE_KEYS.map((key) => [localizedPath("es", key), key])
);

const PATH_ROUTES = new Map<string, { lang: Lang; key: RouteKey }>();
for (const lang of Object.keys(PAGE_SLUGS) as Lang[]) {
  for (const key of ROUTE_KEYS) {
    const path = localizedPath(lang, key);
    if (PATH_ROUTES.has(path)) {
      throw new Error(`Duplicate localized path: ${path}`);
    }
    PATH_ROUTES.set(path, { lang, key });
  }
}

/** Maps a pathname (no query) to its language and logical route. */
export function routeFromPath(pathname: string): { lang: Lang; key: RouteKey } | null {
  return PATH_ROUTES.get(normalizePathname(pathname)) ?? null;
}

/**
 * Rewrites a canonical Spanish internal href (e.g. `/servicios?campo=arte`)
 * to the equivalent URL in the requested language, preserving query and hash.
 * External links, mailto/tel and pure hash links are returned untouched.
 */
export function localizeHref(lang: Lang, href: string): string {
  if (!href || href.startsWith("#") || href.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(href)) {
    return href;
  }
  const suffixIndex = href.search(/[?#]/);
  const pathPart = suffixIndex === -1 ? href : href.slice(0, suffixIndex);
  const suffix = suffixIndex === -1 ? "" : href.slice(suffixIndex);
  const key = ES_PATHS[normalizePathname(pathPart)];
  if (!key) return href;
  return localizedPath(lang, key, suffix);
}

/** Localized paths for every hreflang variant of a route (x-default -> Spanish). */
export function hreflangPaths(key: RouteKey): Record<string, string> {
  const esPath = localizedPath("es", key);
  return {
    es: esPath,
    en: localizedPath("en", key),
    "pt-BR": localizedPath("ptbr", key),
    "pt-AO": localizedPath("ptang", key),
    "x-default": esPath,
  };
}

/** Absolute hreflang map for metadata and sitemap alternates. */
export function hreflangUrls(key: RouteKey, origin: string): Record<string, string> {
  const base = origin.replace(/\/+$/, "");
  const paths = hreflangPaths(key);
  return Object.fromEntries(Object.entries(paths).map(([code, path]) => [code, `${base}${path}`]));
}
