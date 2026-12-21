import { describe, expect, it } from "vitest";
import {
  HREFLANG_CODES,
  INDEXABLE_ROUTE_KEYS,
  LANG_SEGMENTS,
  PAGE_SLUGS,
  ROUTE_KEYS,
  SEGMENT_TO_LANG,
  hreflangPaths,
  hreflangUrls,
  localizeHref,
  localizedPath,
  routeFromPath,
} from "./routes";
import { LANGS, type Lang } from "./config";

describe("localized routes", () => {
  it("builds Spanish paths at the root and localized paths under their segment", () => {
    expect(localizedPath("es", "home")).toBe("/");
    expect(localizedPath("es", "services")).toBe("/servicios");
    expect(localizedPath("en", "home")).toBe("/en");
    expect(localizedPath("en", "services")).toBe("/en/services");
    expect(localizedPath("ptbr", "about")).toBe("/pt/sobre");
    expect(localizedPath("ptang", "contact")).toBe("/pt-ao/contacto");
    expect(localizedPath("ptang", "promos", "?x=1#y")).toBe("/pt-ao/promocoes?x=1#y");
  });

  it("maps every generated path back to its locale and route", () => {
    for (const lang of LANGS) {
      for (const key of ROUTE_KEYS) {
        const path = localizedPath(lang, key);
        expect(routeFromPath(path)).toEqual({ lang, key });
        expect(routeFromPath(`${path}?campo=arte`)).toEqual({ lang, key });
      }
    }
    expect(routeFromPath("/en/about/")).toEqual({ lang: "en", key: "about" });
    expect(routeFromPath("/fr/about")).toBeNull();
    expect(routeFromPath("/en/sobre")).toBeNull();
  });

  it("keeps localized paths unique and covers every segment", () => {
    expect(Object.keys(SEGMENT_TO_LANG).sort()).toEqual(["en", "pt", "pt-ao"]);
    expect(Object.values(LANG_SEGMENTS).filter(Boolean).sort()).toEqual(Object.keys(SEGMENT_TO_LANG).sort());
    const all = new Set<string>();
    for (const lang of LANGS) {
      for (const key of ROUTE_KEYS) all.add(localizedPath(lang, key));
    }
    expect(all.size).toBe(ROUTE_KEYS.length * LANGS.length);
  });

  it("rewrites canonical Spanish hrefs per language and leaves external links alone", () => {
    expect(localizeHref("en", "/servicios?campo=arte")).toBe("/en/services?campo=arte");
    expect(localizeHref("ptbr", "/nosotros#equipo")).toBe("/pt/sobre#equipo");
    expect(localizeHref("ptang", "/noticias")).toBe("/pt-ao/noticias");
    expect(localizeHref("es", "/promociones")).toBe("/promociones");
    expect(localizeHref("en", "https://example.com/servicios")).toBe("https://example.com/servicios");
    expect(localizeHref("en", "mailto:contacto@omni.cu")).toBe("mailto:contacto@omni.cu");
    expect(localizeHref("en", "#main")).toBe("#main");
    expect(localizeHref("en", "/ruta-desconocida")).toBe("/ruta-desconocida");
  });

  it("emits hreflang maps with x-default pointing to Spanish", () => {
    expect(hreflangPaths("faq")).toEqual({
      es: "/faq",
      en: "/en/faq",
      "pt-BR": "/pt/faq",
      "pt-AO": "/pt-ao/faq",
      "x-default": "/faq",
    });
    const urls = hreflangUrls("services", "https://omni-cibersecurity.vercel.app/");
    expect(Object.keys(urls)).toEqual(["es", "en", "pt-BR", "pt-AO", "x-default"]);
    expect(urls["pt-BR"]).toBe("https://omni-cibersecurity.vercel.app/pt/servicos");
    expect(urls["x-default"]).toBe("https://omni-cibersecurity.vercel.app/servicios");
    expect(Object.values(HREFLANG_CODES)).toEqual(["es", "en", "pt-BR", "pt-AO"]);
    expect(INDEXABLE_ROUTE_KEYS).not.toContain("login");
    expect(Object.keys(PAGE_SLUGS).sort()).toEqual([...LANGS].sort() as Lang[]);
  });
});
