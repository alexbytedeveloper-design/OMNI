import type { Metadata } from "next";
import { fields, news as newsCatalog, priceAnchor, productsByField, services } from "../data/catalog";
import type { Lang } from "../i18n/config";
import { getDictionary } from "../i18n/getDictionary";
import { ROUTE_META, ROUTE_NAMES } from "../i18n/meta";
import { hreflangUrls, localizedPath, type RouteKey } from "../i18n/routes";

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

export const OG_LOCALES: Record<Lang, string> = {
  es: "es_CU",
  en: "en_US",
  ptbr: "pt_BR",
  ptang: "pt_AO",
};

export const IN_LANGUAGE: Record<Lang, string> = {
  es: "es-CU",
  en: "en",
  ptbr: "pt-BR",
  ptang: "pt-AO",
};

const ORG_DESCRIPTION: Record<Lang, string> = {
  es: "Empresa cubana del Parque Científico Tecnológico de La Habana que incorpora ciberseguridad e inteligencia artificial local dentro de la infraestructura de cada organización.",
  en: "Cuban company at the Science and Technology Park of Havana that embeds cybersecurity and local artificial intelligence inside every organisation's infrastructure.",
  ptbr: "Empresa cubana do Parque Científico e Tecnológico de Havana que incorpora cibersegurança e inteligência artificial local dentro da infraestrutura de cada organização.",
  ptang: "Empresa cubana do Parque Científico e Tecnológico de Havana que incorpora cibersegurança e inteligência artificial local dentro da infraestrutura de cada organização.",
};

const ORG_KNOWS_ABOUT: Record<Lang, string[]> = {
  es: [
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
  en: [
    "Cybersecurity",
    "Assured cybersecurity",
    "Cybersecurity Cuba",
    "Security audit in Havana",
    "Local artificial intelligence",
    "Technological sovereignty",
    "Security operations centre (SOC)",
    "OSINT",
    "Level 3 support",
    "Security compliance and auditing",
  ],
  ptbr: [
    "Cibersegurança",
    "Cibersegurança assegurada",
    "Cibersegurança Cuba",
    "Auditoria de segurança em Havana",
    "Inteligência artificial local",
    "Soberania tecnológica",
    "Centro de operações de segurança (SOC)",
    "OSINT",
    "Suporte nível 3",
    "Conformidade e auditoria de segurança",
  ],
  ptang: [
    "Cibersegurança",
    "Cibersegurança assegurada",
    "Cibersegurança Cuba",
    "Auditoria de segurança em Havana",
    "Inteligência artificial local",
    "Soberania tecnológica",
    "Centro de operações de segurança (SOC)",
    "OSINT",
    "Suporte nível 3",
    "Conformidade e auditoria de segurança",
  ],
};

const TRANSVERSAL_CATEGORY: Record<Lang, string> = {
  es: "Servicios transversales",
  en: "Cross-cutting services",
  ptbr: "Serviços transversais",
  ptang: "Serviços transversais",
};

const CATALOG_NAME: Record<Lang, string> = {
  es: "Catálogo de soluciones y servicios OMNI",
  en: "OMNI solutions and services catalogue",
  ptbr: "Catálogo de soluções e serviços OMNI",
  ptang: "Catálogo de soluções e serviços OMNI",
};

const NEWS_LIST_NAME: Record<Lang, string> = {
  es: "Noticias OMNI",
  en: "OMNI news",
  ptbr: "Notícias OMNI",
  ptang: "Notícias OMNI",
};

const PROMOS_LIST_NAME: Record<Lang, string> = {
  es: "Promociones OMNI",
  en: "OMNI promotions",
  ptbr: "Promoções OMNI",
  ptang: "Promoções OMNI",
};

export const abs = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/** Root metadata shared by each language tree (metadataBase, icons, manifest, app info). */
export function rootMetadata(lang: Lang): Metadata {
  const home = ROUTE_META[lang].home;
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: home.title,
      template: "%s | OMNI",
    },
    description: home.description,
    applicationName: SITE_NAME,
    authors: [{ name: "OMNI", url: SITE_URL }],
    creator: "OMNI",
    publisher: "OMNI",
    category: "technology",
    formatDetection: { telephone: false, email: false, address: false },
    icons: {
      icon: [
        { url: "/brand/omni-icon.svg", type: "image/svg+xml" },
        { url: "/brand/omni-icon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/brand/omni-icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/brand/omni-icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      shortcut: "/brand/omni-icon.svg",
      apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    manifest: "/manifest.webmanifest",
    other: {
      "contact:email": SITE_EMAIL,
    },
  };
}

/** Complete per-route, per-language metadata (canonical, hreflang, Open Graph, Twitter, robots). */
export function routeMetadata(lang: Lang, key: RouteKey): Metadata {
  const meta = ROUTE_META[lang][key];
  const url = abs(localizedPath(lang, key));
  const image = { ...OG_IMAGE, url: abs(OG_IMAGE.url) };
  const alternateLocale = (Object.keys(OG_LOCALES) as Lang[])
    .filter((l) => l !== lang)
    .map((l) => OG_LOCALES[l]);

  return {
    title: { absolute: meta.title },
    description: meta.description,
    ...(meta.keywords?.length ? { keywords: meta.keywords } : {}),
    alternates: {
      canonical: url,
      languages: hreflangUrls(key, SITE_URL),
    },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME,
      title: meta.title,
      description: meta.description,
      locale: OG_LOCALES[lang],
      alternateLocale,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [{ url: image.url, alt: image.alt }],
    },
    robots: meta.noIndex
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

export function organizationNode(lang: Lang): Record<string, unknown> {
  return {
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
    description: ORG_DESCRIPTION[lang],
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
    knowsAbout: ORG_KNOWS_ABOUT[lang],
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
    ],
  };
}

export function websiteNode(lang: Lang): Record<string, unknown> {
  const dict = getDictionary(lang);
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: abs("/"),
    name: "OMNI",
    alternateName: "OMNI Ciberseguridad e IA local",
    description: dict.brand.footerText,
    inLanguage: IN_LANGUAGE[lang],
    publisher: { "@id": ORG_ID },
  };
}

export function globalNodes(lang: Lang) {
  return [organizationNode(lang), websiteNode(lang)];
}

type WebPageInput = {
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  image?: string;
  mainEntity?: Record<string, unknown>;
};

export function webPageNode(lang: Lang, key: RouteKey, { name, description, type = "WebPage", image = OG_IMAGE.url, mainEntity }: WebPageInput) {
  const url = abs(localizedPath(lang, key));
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: IN_LANGUAGE[lang],
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    primaryImageOfPage: { "@type": "ImageObject", url: abs(image), width: OG_IMAGE.width, height: OG_IMAGE.height },
    datePublished: SITE_LAST_MODIFIED,
    dateModified: SITE_LAST_MODIFIED,
    ...(mainEntity ? { mainEntity } : {}),
  };
}

export function breadcrumbNode(lang: Lang, items: { name: string; key: RouteKey }[]) {
  const last = items[items.length - 1];
  const lastUrl = abs(localizedPath(lang, last?.key ?? "home"));
  return {
    "@type": "BreadcrumbList",
    "@id": `${lastUrl}#breadcrumb`,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(localizedPath(lang, item.key)),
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

/** Full OMNI catalog (26 products + transversal services) as a localized OfferCatalog. */
export function offerCatalogNode(lang: Lang, catalogKey: RouteKey = "services") {
  const dict = getDictionary(lang);
  const localProducts = dict.products as Record<string, { short?: string; description?: string }>;
  const localFields = dict.fields as Record<string, { name?: string }>;
  const localServices = dict.servicesList as { name?: string; description?: string }[];
  const servicesPath = localizedPath(lang, "services");
  const servicesUrl = abs(servicesPath);
  const offers: Record<string, unknown>[] = [];
  const seenProducts = new Set<string>();

  for (const field of fields) {
    const category = localFields[field.id]?.name ?? field.name;
    for (const p of productsByField(field.id)) {
      // A product can be listed in more than one field; index it once.
      if (seenProducts.has(p.slug)) continue;
      seenProducts.add(p.slug);
      const lp = localProducts[p.slug] ?? {};
      offers.push(
        offerNode({
          name: p.name,
          description: lp.short ?? p.short,
          category,
          url: `${servicesUrl}?campo=${field.id}&producto=${p.slug}`,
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
        category: TRANSVERSAL_CATEGORY[lang],
        url: `${servicesUrl}#transversales`,
        priceSource: s.price,
        unit: s.unit,
      })
    );
  });

  const catalogUrl = abs(localizedPath(lang, catalogKey));
  return {
    "@type": "OfferCatalog",
    "@id": `${catalogUrl}#catalog`,
    name: CATALOG_NAME[lang],
    url: catalogUrl,
    numberOfItems: offers.length,
    provider: { "@id": ORG_ID },
    itemListElement: offers,
  };
}

export function faqNode(lang: Lang) {
  const dict = getDictionary(lang);
  const items = dict.faq.items as { q: string; a: string }[];
  const url = abs(localizedPath(lang, "faq"));
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    inLanguage: IN_LANGUAGE[lang],
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function newsListNode(lang: Lang) {
  const dict = getDictionary(lang);
  const items = dict.newsList as { slug: string; title: string; date: string; excerpt: string; tag: string }[];
  const base = abs(localizedPath(lang, "news"));
  return {
    "@type": "ItemList",
    "@id": `${base}#news`,
    name: NEWS_LIST_NAME[lang],
    numberOfItems: items.length,
    itemListElement: items.map((n, i) => {
      const url = `${base}#${n.slug}`;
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
          inLanguage: IN_LANGUAGE[lang],
          ...(image ? { image: [image] } : {}),
          author: { "@id": ORG_ID },
          publisher: { "@id": ORG_ID },
          mainEntityOfPage: url,
        },
      };
    }),
  };
}

export function promosListNode(lang: Lang) {
  const dict = getDictionary(lang);
  const items = dict.promosList as { id: string; title: string; description: string; value: string; typeLabel?: string; type: string }[];
  const base = abs(localizedPath(lang, "promos"));
  return {
    "@type": "ItemList",
    "@id": `${base}#promos`,
    name: PROMOS_LIST_NAME[lang],
    numberOfItems: items.length,
    itemListElement: items.map((p, i) => {
      const url = `${base}#${p.id}`;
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

/** Route-level JSON-LD graph (page + breadcrumbs + page-specific entities), fully localized. */
export function routeJsonLd(lang: Lang, key: RouteKey): Record<string, unknown>[] {
  if (key === "login") return [];
  const meta = ROUTE_META[lang][key];
  const names = ROUTE_NAMES[lang];
  const crumbs =
    key === "home"
      ? [{ name: names.home, key: "home" as RouteKey }]
      : [
          { name: names.home, key: "home" as RouteKey },
          { name: names[key], key },
        ];
  const breadcrumb = breadcrumbNode(lang, crumbs);

  switch (key) {
    case "home": {
      const catalog = offerCatalogNode(lang, "home");
      return [
        webPageNode(lang, key, { name: meta.title, description: meta.description, mainEntity: { "@id": catalog["@id"] } }),
        breadcrumb,
        catalog,
      ];
    }
    case "about":
      return [webPageNode(lang, key, { name: meta.title, description: meta.description, type: "AboutPage" }), breadcrumb];
    case "services": {
      const catalog = offerCatalogNode(lang, "services");
      return [
        webPageNode(lang, key, {
          name: meta.title,
          description: meta.description,
          type: "CollectionPage",
          mainEntity: { "@id": catalog["@id"] },
        }),
        breadcrumb,
        catalog,
      ];
    }
    case "contact":
      return [webPageNode(lang, key, { name: meta.title, description: meta.description, type: "ContactPage" }), breadcrumb];
    case "news": {
      const list = newsListNode(lang);
      return [
        webPageNode(lang, key, {
          name: meta.title,
          description: meta.description,
          type: "CollectionPage",
          mainEntity: { "@id": list["@id"] },
        }),
        breadcrumb,
        list,
      ];
    }
    case "promos": {
      const list = promosListNode(lang);
      return [
        webPageNode(lang, key, {
          name: meta.title,
          description: meta.description,
          type: "CollectionPage",
          mainEntity: { "@id": list["@id"] },
        }),
        breadcrumb,
        list,
      ];
    }
    case "faq": {
      const faq = faqNode(lang);
      return [
        webPageNode(lang, key, { name: meta.title, description: meta.description, mainEntity: { "@id": faq["@id"] } }),
        breadcrumb,
        faq,
      ];
    }
    default:
      return [];
  }
}
