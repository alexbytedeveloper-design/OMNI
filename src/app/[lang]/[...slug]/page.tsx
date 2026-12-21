import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAGE_SLUGS, ROUTE_KEYS, SEGMENT_TO_LANG, type RouteKey } from "../../../i18n/routes";
import { RoutePage } from "../../../lib/render-page";
import { routeMetadata } from "../../../lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  const paths: { lang: string; slug: string[] }[] = [];
  for (const [segment, lang] of Object.entries(SEGMENT_TO_LANG)) {
    for (const key of ROUTE_KEYS) {
      if (key === "home") continue;
      const slug = PAGE_SLUGS[lang][key];
      if (!slug) continue;
      paths.push({ lang: segment, slug: slug.split("/") });
    }
  }
  return paths;
}

type Props = {
  params: Promise<{ lang: string; slug: string[] }>;
};

function resolveRoute(segment: string, slug: string[]): { lang: (typeof SEGMENT_TO_LANG)[string]; key: RouteKey } | null {
  const lang = SEGMENT_TO_LANG[segment];
  if (!lang) return null;
  const joined = slug.join("/");
  const key = (Object.keys(PAGE_SLUGS[lang]) as RouteKey[]).find(
    (candidate) => candidate !== "home" && PAGE_SLUGS[lang][candidate] === joined
  );
  return key ? { lang, key } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: segment, slug } = await params;
  const route = resolveRoute(segment, slug);
  if (!route) return {};
  return routeMetadata(route.lang, route.key);
}

export default async function LangRoutePage({ params }: Props) {
  const { lang: segment, slug } = await params;
  const route = resolveRoute(segment, slug);
  if (!route) notFound();
  return <RoutePage lang={route.lang} routeKey={route.key} />;
}
