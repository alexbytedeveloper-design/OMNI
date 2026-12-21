import { describe, expect, it } from "vitest";
import { fields, products } from "../data/catalog";
import {
  ADMIN_CONTENT_VERSION,
  defaultAdminContent,
  makeId,
  normalizeAdminContent,
  slugify,
} from "./admin-content";

describe("admin demo content", () => {
  it("builds defaults from the Spanish catalog", () => {
    const data = defaultAdminContent();
    expect(data.version).toBe(ADMIN_CONTENT_VERSION);
    expect(data.products).toHaveLength(products.length);
    expect(data.products.filter((item) => item.highlighted).map((item) => item.slug).sort()).toEqual([
      "omni-osint-el-vigilante",
      "omni-plan",
      "omni-socia-empresa",
    ]);
    for (const item of data.products) {
      expect(fields.map((field) => field.id)).toContain(item.field);
      expect(item.name.length).toBeGreaterThan(0);
      expect(item.short.length).toBeGreaterThan(0);
    }
    expect(data.news.length).toBeGreaterThan(0);
    expect(data.promos.length).toBeGreaterThan(0);
    expect(data.faqs.length).toBeGreaterThan(0);
    expect(Number.isNaN(new Date(data.updatedAt).getTime())).toBe(false);
  });

  it("slugifies names and generates unique ids", () => {
    expect(slugify("Omni-WebProtections ¡Seguridad!")).toBe("omni-webprotections-seguridad");
    expect(slugify("   ")).toBe("item");
    expect(slugify("ÁRBOL & ÑANDÚ")).toBe("arbol-nandu");
    expect(makeId("promo")).toMatch(/^promo-[a-z0-9]+-[a-z0-9]+$/);
    expect(makeId("promo")).not.toBe(makeId("promo"));
  });

  it("normalizes valid exported content and rejects missing sections", () => {
    const base = defaultAdminContent();
    const roundtrip = JSON.parse(JSON.stringify(base));
    expect(normalizeAdminContent(roundtrip)).toEqual(base);

    expect(normalizeAdminContent(null)).toBeNull();
    expect(normalizeAdminContent("nope")).toBeNull();
    const missing = JSON.parse(JSON.stringify(base));
    delete missing.products;
    expect(normalizeAdminContent(missing)).toBeNull();
  });

  it("drops malformed entries and fills safe fallbacks", () => {
    const dirty = {
      updatedAt: "2026-12-19T00:00:00.000Z",
      products: [
        { slug: "valid", name: "Producto", field: "campo-invalido", tag: 7, short: "Texto", highlighted: "yes" },
        { slug: "", name: "Sin slug" },
        null,
      ],
      news: [{ slug: "n1", title: "Noticia", date: "2026-01-01", tag: "Tag", excerpt: "Resumen", image: "" }, "mal"],
      promos: [
        {
          id: "p1",
          title: "Promo",
          type: "bundle",
          value: "",
          description: "",
          appliesTo: "",
          conditions: "cond",
          active: false,
        },
        { id: "" },
      ],
      faqs: [{ id: "f1", q: "¿P?", a: "R" }, { id: "" }],
    };
    const normalized = normalizeAdminContent(dirty);
    expect(normalized).not.toBeNull();
    expect(normalized!.version).toBe(ADMIN_CONTENT_VERSION);
    expect(normalized!.updatedAt).toBe("2026-12-19T00:00:00.000Z");
    expect(normalized!.products).toEqual([
      {
        slug: "valid",
        name: "Producto",
        field: "ciberseguridad",
        tag: "",
        short: "Texto",
        idealFor: "",
        highlighted: false,
      },
    ]);
    expect(normalized!.news).toHaveLength(1);
    expect(normalized!.promos).toEqual([
      {
        id: "p1",
        title: "Promo",
        type: "bundle",
        typeLabel: "",
        value: "",
        description: "",
        appliesTo: "",
        conditions: "cond",
        active: false,
      },
    ]);
    expect(normalized!.faqs).toHaveLength(1);
  });
});
