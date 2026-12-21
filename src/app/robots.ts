import type { MetadataRoute } from "next";
import { LANG_SEGMENTS } from "../i18n/routes";
import { SITE_URL } from "../lib/seo";

export default function robots(): MetadataRoute.Robots {
  const localeLogins = Object.values(LANG_SEGMENTS)
    .filter(Boolean)
    .map((segment) => `/${segment}/login`);

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/", "/login", ...localeLogins],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: new URL(SITE_URL).hostname,
  };
}
