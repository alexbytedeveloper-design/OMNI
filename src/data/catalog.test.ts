import { describe, expect, it } from "vitest";
import {
  fields,
  fieldById,
  products,
  productsByField,
  getProduct,
  priceAnchor,
  services,
  promos,
  news,
  principles,
  type FieldId,
} from "./catalog";

describe("catalog data", () => {
  it("has 4 fields with unique ids", () => {
    expect(fields).toHaveLength(4);
    const ids = fields.map((f) => f.id);
    expect(new Set(ids).size).toBe(4);
  });

  it("fieldById maps every field", () => {
    for (const f of fields) {
      expect(fieldById[f.id]).toBeDefined();
      expect(fieldById[f.id].name).toBe(f.name);
    }
  });

  it("has 26 products with unique slugs", () => {
    expect(products).toHaveLength(26);
    const slugs = products.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("every product references a valid field and has required data", () => {
    const fieldIds = new Set(fields.map((f) => f.id));
    for (const p of products) {
      expect(fieldIds.has(p.field)).toBe(true);
      expect(p.name.trim().length).toBeGreaterThan(0);
      expect(p.short.trim().length).toBeGreaterThan(0);
      expect(p.description.trim().length).toBeGreaterThan(0);
      expect(p.idealFor.trim().length).toBeGreaterThan(0);
      expect(p.includes.length).toBeGreaterThan(0);
      expect(p.image.startsWith("https://")).toBe(true);
      expect(p.prices.length).toBeGreaterThan(0);
      for (const price of p.prices) {
        expect(price.concepto.trim().length).toBeGreaterThan(0);
        expect(price.valor.trim().length).toBeGreaterThan(0);
      }
      expect(p.hardware.vcpu).toBeTruthy();
      expect(p.hardware.ram).toBeTruthy();
      expect(p.hardware.disco).toBeTruthy();
      expect(p.hardware.gpu).toBeTruthy();
    }
  });

  it("productsByField returns only products for that field and covers every product at least once", () => {
    const all: string[] = [];
    for (const f of fields) {
      const list = productsByField(f.id as FieldId);
      expect(list.length).toBeGreaterThan(0);
      for (const p of list) {
        expect(p.field === f.id || p.fields?.includes(f.id)).toBe(true);
        all.push(p.slug);
      }
    }
    expect(new Set(all)).toEqual(new Set(products.map((p) => p.slug)));
    // Shared product appears in both fields without duplicating the catalog entry.
    expect(productsByField("empresarial").some((p) => p.slug === "omni-echotranscribe")).toBe(true);
    expect(productsByField("sociedad").some((p) => p.slug === "omni-echotranscribe")).toBe(true);
    expect(products.filter((p) => p.slug === "omni-echotranscribe")).toHaveLength(1);
  });

  it("getProduct finds by slug and returns undefined for unknown", () => {
    expect(getProduct("omni-socia-empresa")?.name).toBe("Omni-SocIA v2.0");
    expect(getProduct("omni-socia-for-business")?.name).toBe("Omni-SocIA v2.0 for Business");
    expect(getProduct("omni-osint-el-vigilante")?.name).toBe("El_Vigilante");
    expect(getProduct("omni-scholl")?.name).toBe("omni-scholl");
    expect(getProduct("no-existe")).toBeUndefined();
  });

  it("new products without published prices resolve to Consultar", () => {
    for (const slug of ["omni-audit", "omni-authgw", "omni-cctv", "omni-count", "omni-echotranscribe", "omni-lic", "omni-secaas"]) {
      const p = getProduct(slug);
      expect(p, slug).toBeDefined();
      expect(priceAnchor(p!)).toBe("Consultar");
    }
  });

  it("priceAnchor prefers monthly license, then deployment, then fallback", () => {
    const p = getProduct("omni-socia-empresa")!;
    // has Licencia (mensual) = 200 USD
    expect(priceAnchor(p)).toBe("200 USD/mes");

    const noMonthly = { ...p, prices: p.prices.filter((x) => !x.concepto.toLowerCase().includes("licencia (mensual)")) };
    expect(priceAnchor(noMonthly as any)).toBe("desde 2.000 USD");

    const noDeploy = { ...p, prices: [] };
    expect(priceAnchor(noDeploy as any)).toBe("Consultar");
  });

  it("services have required fields", () => {
    expect(services.length).toBeGreaterThan(0);
    for (const s of services) {
      expect(s.name).toBeTruthy();
      expect(s.description).toBeTruthy();
      expect(s.price).toBeTruthy();
      expect(s.unit).toBeTruthy();
    }
  });

  it("promos and news have required fields", () => {
    expect(promos.length).toBeGreaterThan(0);
    for (const p of promos) {
      expect(p.id).toBeTruthy();
      expect(p.title).toBeTruthy();
      expect(["descuento", "licencia-especial", "bundle"]).toContain(p.type);
      expect(typeof p.active).toBe("boolean");
    }
    expect(news.length).toBeGreaterThan(0);
    const slugs = news.map((n) => n.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const n of news) {
      expect(n.title).toBeTruthy();
      expect(n.date).toBeTruthy();
      expect(n.image.startsWith("https://")).toBe(true);
    }
  });

  it("principles are non-empty strings", () => {
    expect(principles.length).toBeGreaterThan(0);
    for (const p of principles) {
      expect(typeof p).toBe("string");
      expect(p.trim().length).toBeGreaterThan(0);
    }
  });

  it("contains no middle-dot character in catalog source fields", () => {
    const blob = JSON.stringify({ fields, products, services, promos, news, principles });
    expect(blob).not.toContain("·");
  });
});
