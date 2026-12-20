import type { Metadata } from "next";
import es from "../i18n/locales/es.json";
import { fields, news as newsCatalog, priceAnchor, productsByField, services } from "../data/catalog";

/** Canonical origin. Override per deployment with NEXT_PUBLIC_SITE_URL. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://omni-cibersecurity.vercel.app").replace(/\/+$/, "");
export const SITE_NAME = "OMNI";
export const SITE_EMAIL = "contacto@omni.cu";
export const SITE_LOCALE = "es_CU";
export const SITE_LANG = "es-CU";
export const SITE_LAST_MODIFIED = "2026-12-19";
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const LOGO_URL = "/brand/omni-icon-512.png";
export const OG_IMAGE = {
  url: "/brand/omni-og.png",
  width: 1200,
  height: 630,
  alt: "OMNI | Ciberseguridad es Soberanía — IA local dentro de tu infraestructura",
} as const;

export const abs = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

type MetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: "website" | "article";
};

/** Builds complete per-route metadata (canonical, Open Graph, Twitter, robots). */
export function pageMetadata({ title, description, path, keywords, noIndex = false, type = "website" }: MetaInput): Metadata {
  const url = abs(path);
  const image = { ...OG_IMAGE, url: abs(OG_IMAGE.url) };
  return {
    title: { absolute: title },
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: SITE_LOCALE,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
    robots: noIndex
      ? { index: false, follow: true, googleBot: { index: false, follow: true } }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

/** Wraps schema.org nodes into a single @graph document. */
export function jsonLdGraph(nodes: Record<string, unknown>[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

export const ORGANIZATION_NODE: Record<string, unknown> = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "OMNI",
  alternateName: ["OMNI Cuba", "OMNI Ciberseguridad e IA local"],
  url: abs("/"),
  logo: {
    "@type": "ImageObject",
    "@id": `${SITE_URL}/#logo`,
    url: abs(LOGO_URL),
    contentUrl: abs(LOGO_URL),
    width: 512,
    height: 512,
    caption: "OMNI",
  },
  image: { "@id": `${SITE_URL}/#logo` },
  description:
    "Empresa cubana del Parque Científico Tecnológico de La Habana que incorpora ciberseguridad e inteligencia artificial local dentro de la infraestructura de cada organización.",
  slogan: "Ciberseguridad es Soberanía",
  email: SITE_EMAIL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "La Habana",
    addressRegion: "La Habana",
    addressCountry: "CU",
  },
  areaServed: [
    { "@type": "Country", name: "Cuba" },
    { "@type": "AdministrativeArea", name: "Latinoamérica y el Caribe" },
    { "@type": "AdministrativeArea", name: "Internacional" },
  ],
  knowsAbout: [
    "Ciberseguridad",
    "Ciberseguridad asegurada",
    "Ciberseguridad Cuba",
    "Auditoría de seguridad en La Habana",
    "Inteligencia artificial local",
    "Soberanía tecnológica",
    "Centro de operaciones de seguridad (SOC)",
    "OSINT",
    "Soporte nivel 3",
    "Cumplimiento y auditoría de seguridad",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "ventas y soporte",
      email: SITE_EMAIL,
      availableLanguage: ["Spanish", "English", "Portuguese"],
    },
  ],
  memberOf: [
    { "@type": "Organization", name: "Parque Científico Tecnológico de La Habana" },
    { "@type": "Organization", name: "AGESP" },
  ],
};

export const WEBSITE_NODE: Record<string, unknown> = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: abs("/"),
  name: "OMNI",
  alternateName: "OMNI Ciberseguridad e IA local",
  description: es.brand.footerText,
  inLanguage: SITE_LANG,
  publisher: { "@id": ORG_ID },
};

export const GLOBAL_NODES = [ORGANIZATION_NODE, WEBSITE_NODE];

type WebPageInput = {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  image?: string;
  mainEntity?: Record<string, unknown>;
};

export function webPageNode({ path, name, description, type = "WebPage", image = OG_IMAGE.url, mainEntity }: WebPageInput) {
  const url = abs(path);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: SITE_LANG,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    primaryImageOfPage: { "@type": "ImageObject", url: abs(image), width: OG_IMAGE.width, height: OG_IMAGE.height },
    datePublished: SITE_LAST_MODIFIED,
    dateModified: SITE_LAST_MODIFIED,
    ...(mainEntity ? { mainEntity } : {}),
  };
}

export function breadcrumbNode(items: { name: string; path: string }[]) {
  const lastPath = items[items.length - 1]?.path ?? "/";
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(lastPath)}#breadcrumb`,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

/** Parses the first USD amount from a price string such as "desde 2.000 USD" or "0,15 USD". */
export function parseUsd(value: string): number | undefined {
  const match = value.match(/\d[\d.,]*/);
  if (!match) return undefined;
  let raw = match[0];
  if (raw.includes(",") && raw.includes(".")) raw = raw.replace(/\./g, "").replace(",", ".");
  else if (raw.includes(",")) raw = raw.replace(",", ".");
  else if (/^\d{1,3}(\.\d{3})+$/.test(raw)) raw = raw.replace(/\./g, "");
  const n = Number(raw);
  return Number.isFinite(n) ? n : undefined;
}

function offerNode({
  name,
  description,
  category,
  url,
  image,
  priceSource,
  unit,
}: {
  name: string;
  description: string;
  category: string;
  url: string;
  image?: string;
  priceSource: string;
  unit?: string;
}) {
  const price = parseUsd(priceSource);
  return {
    "@type": "Offer",
    name,
    description,
    category,
    url,
    seller: { "@id": ORG_ID },
    availability: "https://schema.org/InStock",
    ...(image ? { image } : {}),
    ...(price != null
      ? {
          price,
          priceCurrency: "USD",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price,
            priceCurrency: "USD",
            ...(unit ? { unitText: unit } : {}),
          },
        }
      : { description: `${description} Precio a consultar según alcance.` }),
    itemOffered: {
      "@type": "Product",
      name,
      description,
      category,
      ...(image ? { image } : {}),
      brand: { "@type": "Brand", name: "OMNI" },
      manufacturer: { "@id": ORG_ID },
    },
  };
}

/** Full OMNI catalog (19 products + transversal services) as an OfferCatalog. */
export function offerCatalogNode(path = "/servicios") {
  const localProducts = es.products as Record<string, { short?: string; description?: string }>;
  const localFields = es.fields as Record<string, { name?: string }>;
  const localServices = es.servicesList as { name?: string; description?: string }[];
  const offers: Record<string, unknown>[] = [];

  for (const field of fields) {
    const category = localFields[field.id]?.name ?? field.name;
    for (const p of productsByField(field.id)) {
      const lp = localProducts[p.slug] ?? {};
      offers.push(
        offerNode({
          name: p.name,
          description: lp.short ?? p.short,
          category,
          url: `${SITE_URL}/servicios?campo=${p.field}&producto=${p.slug}`,
          image: p.image,
          priceSource: priceAnchor(p),
        })
      );
    }
  }

  services.forEach((s, i) => {
    const ls = localServices[i] ?? {};
    offers.push(
      offerNode({
        name: ls.name ?? s.name,
        description: ls.description ?? s.description,
        category: "Servicios transversales",
        url: `${SITE_URL}/servicios#transversales`,
        priceSource: s.price,
        unit: s.unit,
      })
    );
  });

  return {
    "@type": "OfferCatalog",
    "@id": `${abs(path)}#catalog`,
    name: "Catálogo de soluciones y servicios OMNI",
    url: abs(path),
    numberOfItems: offers.length,
    provider: { "@id": ORG_ID },
    itemListElement: offers,
  };
}

export function faqNode() {
  const items = es.faq.items as { q: string; a: string }[];
  return {
    "@type": "FAQPage",
    "@id": `${abs("/faq")}#faq`,
    url: abs("/faq"),
    inLanguage: SITE_LANG,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function newsListNode() {
  const items = es.newsList as { slug: string; title: string; date: string; excerpt: string; tag: string }[];
  return {
    "@type": "ItemList",
    "@id": `${abs("/noticias")}#news`,
    name: "Noticias OMNI",
    numberOfItems: items.length,
    itemListElement: items.map((n, i) => {
      const url = `${SITE_URL}/noticias#${n.slug}`;
      const image = newsCatalog.find((c) => c.slug === n.slug)?.image;
      return {
        "@type": "ListItem",
        position: i + 1,
        url,
        item: {
          "@type": "NewsArticle",
          "@id": `${url}`,
          headline: n.title,
          description: n.excerpt,
          articleSection: n.tag,
          datePublished: n.date,
          dateModified: n.date,
          inLanguage: SITE_LANG,
          ...(image ? { image: [image] } : {}),
          author: { "@id": ORG_ID },
          publisher: { "@id": ORG_ID },
          mainEntityOfPage: url,
        },
      };
    }),
  };
}

export function promosListNode() {
  const items = es.promosList as { id: string; title: string; description: string; value: string; typeLabel?: string; type: string }[];
  return {
    "@type": "ItemList",
    "@id": `${abs("/promociones")}#promos`,
    name: "Promociones OMNI",
    numberOfItems: items.length,
    itemListElement: items.map((p, i) => {
      const url = `${SITE_URL}/promociones#${p.id}`;
      return {
        "@type": "ListItem",
        position: i + 1,
        url,
        item: {
          "@type": "Offer",
          "@id": url,
          name: p.title,
          description: `${p.description} (${p.value})`,
          category: p.typeLabel ?? p.type,
          url,
          seller: { "@id": ORG_ID },
          availability: "https://schema.org/InStock",
          priceCurrency: "USD",
        },
      };
    }),
  };
}
