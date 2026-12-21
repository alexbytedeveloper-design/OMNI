import type { Metadata } from "next";
import "../globals.css";
import { SITE_URL } from "../../lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Administración | OMNI",
    template: "%s | OMNI",
  },
  description: "Área administrativa de OMNI.",
  robots: { index: false, follow: false, nocache: true },
  icons: {
    icon: [{ url: "/brand/omni-icon.svg", type: "image/svg+xml" }],
    shortcut: "/brand/omni-icon.svg",
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
