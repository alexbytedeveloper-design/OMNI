import type { Metadata } from "next";
import "./globals.css";
import { I18nProvider } from "../i18n/I18nProvider";
import SiteShell from "../components/SiteShell";

export const metadata: Metadata = {
  title: {
    default: "OMNI | Ciberseguridad es Soberanía",
    template: "%s | OMNI",
  },
  description:
    "OMNI es una empresa cubana del Parque Científico Tecnológico de La Habana. Soluciones de ciberseguridad e IA local incorporadas dentro de la infraestructura de cada organización.",
  icons: {
    icon: "/brand/omni-mark-dark.svg",
    shortcut: "/brand/omni-mark-dark.svg",
    apple: "/brand/omni-mark-dark.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body>
        <I18nProvider>
          <SiteShell>{children}</SiteShell>
        </I18nProvider>
      </body>
    </html>
  );
}
