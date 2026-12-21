import { describe, expect, it } from "vitest";
import { LANGS, HTML_LANG, type Lang } from "../i18n/config";
import { ROUTE_META } from "../i18n/meta";
import {
  INDEXABLE_ROUTE_KEYS,
  ROUTE_KEYS,
  hreflangUrls,
  localizedPath,
  type RouteKey,
} from "../i18n/routes";
import { products, services } from "../data/catalog";
import { SITE_URL, faqNode, jsonLdGraph, offerCatalogNode, rootMetadata, routeJsonLd, routeMetadata } from "./seo";

const IN_LANGUAGE: Record<Lang, string> = { es: "es-CU", en: "en", ptbr: "pt-BR", ptang: "pt-AO" };
const OG_LOCALE: Record<Lang, string> = { es: "es_CU", en: "en_US", ptbr: "pt_BR", ptang: "pt_AO" };

describe("localized SEO metadata", () => {
  it("exposes shared root metadata per language", () => {
    for (const lang of LANGS) {
      const meta = rootMetadata(lang);
      expect(meta.metadataBase?.toString()).toBe(`${SITE_URL}/`);
      expect(meta.description).toBe(ROUTE_META[lang].home.description);
      expect(meta.title).toEqual({ default: ROUTE_META[lang].home.title, template: "%s | OMNI" });
    }
  });

  it("gives every indexable route a localized canonical, hreflang set, OG and robots", () => {
    for (const lang of LANGS) {
      for (const key of INDEXABLE_ROUTE_KEYS) {
        const meta = routeMetadata(lang, key) as Record<string, any>;
        const url = `${SITE_URL}${localizedPath(lang, key)}`;
        expect(meta.title).toEqual({ absolute: ROUTE_META[lang][key].title });
        expect(meta.description).toBe(ROUTE_META[lang][key].description);
        expect(meta.alternates).toEqual({ canonical: url, languages: hreflangUrls(key, SITE_URL) });
        expect(meta.openGraph.url).toBe(url);
        expect(meta.openGraph.locale).toBe(OG_LOCALE[lang]);
        expect(meta.openGraph.alternateLocale).toHaveLength(3);
        expect(meta.openGraph.alternateLocale).not.toContain(OG_LOCALE[lang]);
        expect(meta.openGraph.title).toBe(ROUTE_META[lang][key].title);
        expect(meta.twitter.card).toBe("summary_large_image");
        expect(meta.robots.index).toBe(true);
        expect(meta.robots.follow).toBe(true);
      }
    }
  });

  it("keeps indexable titles and descriptions within SEO length budgets", () => {
    for (const lang of LANGS) {
      for (const key of INDEXABLE_ROUTE_KEYS) {
        const { title, description } = ROUTE_META[lang][key];
        expect(title.length, `${lang}.${key} title`).toBeGreaterThanOrEqual(50);
        expect(title.length, `${lang}.${key} title`).toBeLessThanOrEqual(64);
        expect(description.length, `${lang}.${key} description`).toBeGreaterThanOrEqual(124);
        expect(description.length, `${lang}.${key} description`).toBeLessThanOrEqual(148);
      }
    }
  });

  it("marks login pages noindex in every language", () => {
    for (const lang of LANGS) {
      const meta = routeMetadata(lang, "login") as Record<string, any>;
      expect(meta.robots).toEqual({
        index: false,
        follow: true,
        googleBot: { index: false, follow: true },
      });
      expect(HTML_LANG[lang]).toBeTruthy();
    }
  });

  it("never names AGESP in metadata or JSON-LD", () => {
    expect(JSON.stringify(ROUTE_META).toLowerCase()).not.toContain("agesp");
    for (const lang of LANGS) {
      for (const key of INDEXABLE_ROUTE_KEYS) {
        expect(JSON.stringify(routeJsonLd(lang, key)).toLowerCase(), `${lang}.${key} JSON-LD`).not.toContain("agesp");
      }
    }
  });
});

describe("localized JSON-LD graphs", () => {
  const nodeTypes = (nodes: Record<string, unknown>[]) => nodes.map((node) => node["@type"] as string);
  const collectUrls = (value: unknown, urls: string[] = []): string[] => {
    if (typeof value === "string") {
      if (
        value.startsWith("http") &&
        !value.startsWith("https://schema.org/") &&
        !value.startsWith("https://images.unsplash.com/")
      ) {
        urls.push(value);
      }
    } else if (Array.isArray(value)) {
      value.forEach((entry) => collectUrls(entry, urls));
    } else if (value && typeof value === "object") {
      Object.values(value).forEach((entry) => collectUrls(entry, urls));
    }
    return urls;
  };

  it("returns localized graphs for every public route and none for login", () => {
    for (const lang of LANGS) {
      expect(routeJsonLd(lang, "login")).toEqual([]);
      for (const key of ROUTE_KEYS) {
        if (key === "login") continue;
        const nodes = routeJsonLd(lang, key as RouteKey);
        const expectedCount = key === "home" || key === "services" || key === "news" || key === "promos" || key === "faq" ? 3 : 2;
        expect(nodes, `${lang}.${key}`).toHaveLength(expectedCount);
        expect(nodeTypes(nodes)).toContain("BreadcrumbList");
        const page = nodes.find((node) => node["@type"] === "WebPage" || String(node["@type"]).endsWith("Page"));
        expect(page?.inLanguage, `${lang}.${key} inLanguage`).toBe(IN_LANGUAGE[lang]);
        expect(page?.url).toBe(`${SITE_URL}${localizedPath(lang, key)}`);
        for (const url of collectUrls(nodes)) expect(url.startsWith(SITE_URL)).toBe(true);
      }
    }
  });

  it("builds the full localized OfferCatalog with products and services", () => {
    for (const lang of LANGS) {
      const catalog = offerCatalogNode(lang, "services") as Record<string, any>;
      expect(catalog["@type"]).toBe("OfferCatalog");
      expect(catalog.numberOfItems).toBe(products.length + services.length);
      expect(catalog.itemListElement).toHaveLength(products.length + services.length);
      expect(catalog.url).toBe(`${SITE_URL}${localizedPath(lang, "services")}`);
      const first = catalog.itemListElement[0];
      expect(first["@type"]).toBe("Offer");
      expect(first.url.startsWith(`${SITE_URL}${localizedPath(lang, "services")}?campo=`)).toBe(true);
      for (const url of collectUrls(catalog)) expect(url.startsWith(SITE_URL)).toBe(true);
    }
  });

  it("builds a localized FAQPage and wraps graphs with schema.org context", () => {
    const graph = jsonLdGraph([faqNode("ptbr")]);
    expect(graph["@context"]).toBe("https://schema.org");
    const faq = (graph["@graph"] as Record<string, any>[])[0];
    expect(faq["@type"]).toBe("FAQPage");
    expect(faq.url).toBe(`${SITE_URL}/pt/faq`);
    expect(faq.inLanguage).toBe("pt-BR");
    expect(faq.mainEntity.length).toBeGreaterThan(0);
  });
});
