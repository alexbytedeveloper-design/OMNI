import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import RootDocument from "../../components/RootDocument";
import { SEGMENT_TO_LANG } from "../../i18n/routes";
import { rootMetadata } from "../../lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(SEGMENT_TO_LANG).map((lang) => ({ lang }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { lang: segment } = await params;
  const lang = SEGMENT_TO_LANG[segment];
  if (!lang) return {};
  return rootMetadata(lang);
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#071224",
  colorScheme: "light",
};

export default async function LangLayout({ children, params }: Props) {
  const { lang: segment } = await params;
  const lang = SEGMENT_TO_LANG[segment];
  if (!lang) notFound();
  return <RootDocument lang={lang}>{children}</RootDocument>;
}
