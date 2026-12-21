import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SEGMENT_TO_LANG } from "../../i18n/routes";
import { RoutePage } from "../../lib/render-page";
import { routeMetadata } from "../../lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(SEGMENT_TO_LANG).map((lang) => ({ lang }));
}

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: segment } = await params;
  const lang = SEGMENT_TO_LANG[segment];
  if (!lang) return {};
  return routeMetadata(lang, "home");
}

export default async function LangHomePage({ params }: Props) {
  const { lang: segment } = await params;
  const lang = SEGMENT_TO_LANG[segment];
  if (!lang) notFound();
  return <RoutePage lang={lang} routeKey="home" />;
}
