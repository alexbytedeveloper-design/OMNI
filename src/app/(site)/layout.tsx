import type { Metadata, Viewport } from "next";
import "../globals.css";
import RootDocument from "../../components/RootDocument";
import { rootMetadata } from "../../lib/seo";

export const metadata: Metadata = rootMetadata("es");

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#071224",
  colorScheme: "light",
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="es">{children}</RootDocument>;
}
