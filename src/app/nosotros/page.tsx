import type { Metadata } from "next";
import JsonLd from "../../components/JsonLd";
import { breadcrumbNode, jsonLdGraph, pageMetadata, webPageNode } from "../../lib/seo";
import PageClient from "./page-client";

const title = "Sobre Nosotros | OMNI, tecnología cubana e IA local";
const description =
  "Conoce a OMNI: empresa cubana del Parque Científico Tecnológico de La Habana, en alianza con AGESP, con soporte nivel 3 y sistemas licenciados.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/nosotros",
  keywords: [
    "OMNI Cuba",
    "empresa cubana de ciberseguridad",
    "Parque Científico Tecnológico de La Habana",
    "AGESP",
    "IA local",
    "soberanía tecnológica",
    "soporte nivel 3",
  ],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          webPageNode({ path: "/nosotros", name: title, description, type: "AboutPage" }),
          breadcrumbNode([
            { name: "Inicio", path: "/" },
            { name: "Sobre Nosotros", path: "/nosotros" },
          ]),
        ])}
      />
      <PageClient />
    </>
  );
}
