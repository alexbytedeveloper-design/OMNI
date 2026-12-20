import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import { abs, breadcrumbNode, jsonLdGraph, offerCatalogNode, pageMetadata, webPageNode } from "../lib/seo";
import PageClient from "./page-client";

const title = "OMNI | Ciberseguridad e IA local en tu infraestructura";
const description =
  "OMNI, empresa cubana del Parque Científico Tecnológico de La Habana, incorpora ciberseguridad e IA local dentro de tu infraestructura.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/",
  keywords: [
    "OMNI",
    "ciberseguridad Cuba",
    "IA local",
    "inteligencia artificial local",
    "soberanía tecnológica",
    "soluciones on-premise",
    "Parque Científico Tecnológico de La Habana",
    "seguridad informática Cuba",
  ],
});

const catalog = offerCatalogNode("/");

export default function Page() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          webPageNode({
            path: "/",
            name: title,
            description,
            mainEntity: { "@id": catalog["@id"] },
          }),
          breadcrumbNode([{ name: "Inicio", path: "/" }]),
          catalog,
        ])}
      />
      <PageClient />
    </>
  );
}
