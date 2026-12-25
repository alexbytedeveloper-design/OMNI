import type { Metadata, Viewport } from "next";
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
    icon: [
      { url: "/brand/omni-icon.svg", type: "image/svg+xml" },
      { url: "/brand/omni-icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/omni-icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/omni-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/brand/omni-icon.svg",
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#071224",
  colorScheme: "light",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
