import { fields, news as newsCatalog, products, type FieldId } from "../data/catalog";
import es from "../i18n/locales/es.json";

export const ADMIN_STORAGE_KEY = "omni_admin_content_v1";
export const ADMIN_CONTENT_VERSION = 1;

export type AdminProduct = {
  slug: string;
  name: string;
  field: FieldId;
  tag: string;
  short: string;
  idealFor: string;
  highlighted: boolean;
};

export type AdminNews = {
  slug: string;
  title: string;
  date: string;
  tag: string;
  excerpt: string;
  image: string;
};

export type AdminPromo = {
  id: string;
  title: string;
  type: string;
  typeLabel: string;
  value: string;
  description: string;
  appliesTo: string;
  conditions: string;
  active: boolean;
};

export type AdminFaq = {
  id: string;
  q: string;
  a: string;
};

export type AdminContent = {
  version: typeof ADMIN_CONTENT_VERSION;
  updatedAt: string;
  products: AdminProduct[];
  news: AdminNews[];
  promos: AdminPromo[];
  faqs: AdminFaq[];
};

const FEATURED = ["omni-socia-empresa", "omni-osint-el-vigilante", "omni-plan"];
const FIELD_IDS = new Set<string>(fields.map((field) => field.id));

function localizedProducts() {
  return es.products as Record<string, { tag?: string; short?: string; idealFor?: string }>;
}

export function defaultAdminContent(): AdminContent {
  const localProducts = localizedProducts();
  return {
    version: ADMIN_CONTENT_VERSION,
    updatedAt: new Date().toISOString(),
    products: products.map((product) => {
      const local = localProducts[product.slug] ?? {};
      return {
        slug: product.slug,
        name: product.name,
        field: product.field,
        tag: local.tag ?? product.tag,
        short: local.short ?? product.short,
        idealFor: local.idealFor ?? product.idealFor,
        highlighted: FEATURED.includes(product.slug),
      };
    }),
    news: (es.newsList as { slug: string; title: string; date: string; excerpt: string; tag: string }[]).map((item) => ({
      slug: item.slug,
      title: item.title,
      date: item.date,
      tag: item.tag,
      excerpt: item.excerpt,
      image: newsCatalog.find((entry) => entry.slug === item.slug)?.image ?? "",
    })),
    promos: (es.promosList as {
      id: string;
      title: string;
      type: string;
      typeLabel?: string;
      value: string;
      description: string;
      appliesTo: string;
      conditions: string;
    }[]).map((promo) => ({
      id: promo.id,
      title: promo.title,
      type: promo.type,
      typeLabel: promo.typeLabel ?? promo.type,
      value: promo.value,
      description: promo.description,
      appliesTo: promo.appliesTo,
      conditions: promo.conditions,
      active: true,
    })),
    faqs: (es.faq.items as { q: string; a: string }[]).map((item, index) => ({
      id: `faq-${index + 1}`,
      q: item.q,
      a: item.a,
    })),
  };
}

export function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function slugify(value: string): string {
  const slug = value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return slug || "item";
}

function text(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function bool(value: unknown, fallback = false): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function fieldId(value: unknown): FieldId {
  return typeof value === "string" && FIELD_IDS.has(value) ? (value as FieldId) : "ciberseguridad";
}

/** Validates imported/persisted JSON before it reaches the panel state. */
export function normalizeAdminContent(value: unknown): AdminContent | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  if (!Array.isArray(raw.products) || !Array.isArray(raw.news) || !Array.isArray(raw.promos) || !Array.isArray(raw.faqs)) {
    return null;
  }

  const productsList: AdminProduct[] = [];
  for (const entry of raw.products) {
    if (!entry || typeof entry !== "object") continue;
    const item = entry as Record<string, unknown>;
    const slug = text(item.slug).trim();
    if (!slug) continue;
    productsList.push({
      slug,
      name: text(item.name).trim() || slug,
      field: fieldId(item.field),
      tag: text(item.tag).trim(),
      short: text(item.short).trim(),
      idealFor: text(item.idealFor).trim(),
      highlighted: bool(item.highlighted),
    });
  }

  const newsList: AdminNews[] = [];
  for (const entry of raw.news) {
    if (!entry || typeof entry !== "object") continue;
    const item = entry as Record<string, unknown>;
    const slug = text(item.slug).trim();
    if (!slug) continue;
    newsList.push({
      slug,
      title: text(item.title).trim(),
      date: text(item.date).trim(),
      tag: text(item.tag).trim(),
      excerpt: text(item.excerpt).trim(),
      image: text(item.image).trim(),
    });
  }

  const promosList: AdminPromo[] = [];
  for (const entry of raw.promos) {
    if (!entry || typeof entry !== "object") continue;
    const item = entry as Record<string, unknown>;
    const id = text(item.id).trim();
    if (!id) continue;
    promosList.push({
      id,
      title: text(item.title).trim(),
      type: text(item.type, "descuento").trim(),
      typeLabel: text(item.typeLabel).trim(),
      value: text(item.value).trim(),
      description: text(item.description).trim(),
      appliesTo: text(item.appliesTo).trim(),
      conditions: text(item.conditions).trim(),
      active: bool(item.active, true),
    });
  }

  const faqList: AdminFaq[] = [];
  for (const entry of raw.faqs) {
    if (!entry || typeof entry !== "object") continue;
    const item = entry as Record<string, unknown>;
    const id = text(item.id).trim();
    if (!id) continue;
    faqList.push({ id, q: text(item.q).trim(), a: text(item.a).trim() });
  }

  return {
    version: ADMIN_CONTENT_VERSION,
    updatedAt: text(raw.updatedAt) || new Date().toISOString(),
    products: productsList,
    news: newsList,
    promos: promosList,
    faqs: faqList,
  };
}
