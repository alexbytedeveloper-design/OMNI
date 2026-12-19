import { describe, expect, it } from "vitest";
import es from "./locales/es.json";
import en from "./locales/en.json";
import ptang from "./locales/ptang.json";
import ptbr from "./locales/ptbr.json";
import { products, fields, services } from "../data/catalog";

type Dict = Record<string, any>;
const locales: Record<string, Dict> = { es, en, ptang, ptbr };

function flattenKeys(obj: any, prefix = ""): string[] {
  if (obj === null || obj === undefined) return [prefix];
  if (Array.isArray(obj)) return [prefix];
  if (typeof obj !== "object") return [prefix];
  return Object.keys(obj).flatMap((k) => {
    const p = prefix ? `${prefix}.${k}` : k;
    const v = obj[k];
    if (v && typeof v === "object" && !Array.isArray(v)) return flattenKeys(v, p);
    return [p];
  });
}

describe("locale files", () => {
  const langs = Object.keys(locales);

  it("all locales have the same top-level sections as es", () => {
    const esKeys = Object.keys(es).sort();
    for (const lang of langs) {
      expect(Object.keys(locales[lang]).sort(), `${lang} top-level keys`).toEqual(esKeys);
    }
  });

  it("all locales have the same flattened key set as es", () => {
    const esKeys = flattenKeys(es).sort();
    for (const lang of langs) {
      expect(flattenKeys(locales[lang]).sort(), `${lang} flattened keys`).toEqual(esKeys);
    }
  });

  it("no locale contains the middle-dot character", () => {
    for (const lang of langs) {
      const blob = JSON.stringify(locales[lang]);
      expect(blob, `${lang} contains ·`).not.toContain("·");
    }
  });

  it("every catalog field id exists in each locale fields map", () => {
    for (const lang of langs) {
      for (const f of fields) {
        expect(locales[lang].fields?.[f.id], `${lang}.fields.${f.id}`).toBeTruthy();
        expect(typeof locales[lang].fields[f.id].name).toBe("string");
        expect(typeof locales[lang].fields[f.id].short).toBe("string");
      }
    }
  });

  it("every catalog product slug exists in each locale products map with required localized fields", () => {
    for (const lang of langs) {
      for (const p of products) {
        const entry = locales[lang].products?.[p.slug];
        expect(entry, `${lang}.products.${p.slug}`).toBeTruthy();
        // name stays in catalog (brand name); localized content lives in locale
        expect(typeof entry.tag).toBe("string");
        expect(typeof entry.short).toBe("string");
        expect(typeof entry.description).toBe("string");
        expect(typeof entry.idealFor).toBe("string");
        expect(Array.isArray(entry.includes)).toBe(true);
        expect(entry.includes.length).toBeGreaterThan(0);
      }
    }
  });

  it("locale product/field counts match catalog", () => {
    for (const lang of langs) {
      expect(Object.keys(locales[lang].fields).length, `${lang} fields`).toBe(fields.length);
      expect(Object.keys(locales[lang].products).length, `${lang} products`).toBe(products.length);
    }
  });

  it("servicesList count matches catalog services", () => {
    for (const lang of langs) {
      expect(locales[lang].servicesList?.length, `${lang} servicesList`).toBe(services.length);
    }
  });

  it("newsList and promosList are non-empty arrays", () => {
    for (const lang of langs) {
      expect(Array.isArray(locales[lang].newsList)).toBe(true);
      expect(locales[lang].newsList.length).toBeGreaterThan(0);
      expect(Array.isArray(locales[lang].promosList)).toBe(true);
      expect(locales[lang].promosList.length).toBeGreaterThan(0);
    }
  });
});
