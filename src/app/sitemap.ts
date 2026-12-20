import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/seo";

/** Public, indexable routes only (`/login` is intentionally excluded). */
const ROUTES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/servicios", priority: 0.9, changeFrequency: "weekly" },
  { path: "/cta", priority: 0.8, changeFrequency: "monthly" },
  { path: "/nosotros", priority: 0.8, changeFrequency: "monthly" },
  { path: "/promociones", priority: 0.7, changeFrequency: "weekly" },
  { path: "/noticias", priority: 0.7, changeFrequency: "weekly" },
  { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-19T00:00:00.000Z");
  return ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
