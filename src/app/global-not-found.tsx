import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Img from "../components/Img";

export const metadata: Metadata = {
  title: "Página no encontrada | OMNI",
  description: "La página que buscas no existe o ha cambiado de dirección.",
};

const HOME_LINKS = [
  { href: "/", label: "Español" },
  { href: "/en", label: "English" },
  { href: "/pt", label: "Português (Brasil)" },
  { href: "/pt-ao", label: "Português (Angola)" },
];

export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body>
        <main className="band band--light" style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
          <div className="wrap" style={{ maxWidth: 620, textAlign: "center" }}>
            <Img
              className="auth-brand-logo"
              src="/brand/omni-logo-stacked-on-light.svg"
              alt="OMNI"
              width={396}
              height={427}
              style={{ margin: "0 auto 22px" }}
            />
            <p className="meta" style={{ justifyContent: "center" }}>Error 404</p>
            <h1 className="h2">Esta página no existe</h1>
            <p className="lead" style={{ margin: "12px auto 24px" }}>
              El enlace puede estar incompleto o haber cambiado. Vuelve al inicio o elige tu idioma.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
              {HOME_LINKS.map((item) => (
                <Link key={item.href} href={item.href} className={item.href === "/" ? "btn btn--primary" : "btn btn--ghost"}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
