import type { Metadata, Viewport } from "next";
import "./globals.css";
import { I18nProvider } from "../i18n/I18nProvider";
import SiteShell from "../components/SiteShell";
import JsonLd from "../components/JsonLd";
import { GLOBAL_NODES, OG_IMAGE, SITE_EMAIL, SITE_LOCALE, SITE_NAME, SITE_URL, jsonLdGraph } from "../lib/seo";

const DEFAULT_TITLE = "OMNI | Ciberseguridad asegurada e IA local en Cuba";
const DEFAULT_DESCRIPTION =
  "OMNI ofrece ciberseguridad asegurada e IA local en Cuba: auditoría de seguridad en La Habana, SOC, soporte nivel 3 y soluciones on-premise.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | OMNI",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "OMNI", url: SITE_URL }],
  creator: "OMNI",
  publisher: "OMNI",
  category: "technology",
  keywords: [
    "OMNI",
    "ciberseguridad Cuba",
    "ciberseguridad asegurada",
    "auditoría de seguridad La Habana",
    "auditoría de seguridad",
    "IA local",
    "inteligencia artificial local",
    "soberanía tecnológica",
    "Parque Científico Tecnológico de La Habana",
    "soluciones on-premise",
  ],
  formatDetection: { telephone: false, email: false, address: false },
  icons: {
    icon: [
      { url: "/brand/omni-icon.svg", type: "image/svg+xml" },
      { url: "/brand/omni-icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/omni-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/brand/omni-icon.svg",
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: SITE_LOCALE,
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: OG_IMAGE.url, width: OG_IMAGE.width, height: OG_IMAGE.height, alt: OG_IMAGE.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }],
  },
  robots: {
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
  other: {
    "contact:email": SITE_EMAIL,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#121A28",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <JsonLd data={jsonLdGraph(GLOBAL_NODES)} />
      </head>
      <body>
        <I18nProvider>
          <SiteShell>{children}</SiteShell>
        </I18nProvider>
      </body>
    </html>
  );
}
