import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import { abs, breadcrumbNode, jsonLdGraph, offerCatalogNode, pageMetadata, webPageNode } from "../lib/seo";
import PageClient from "./page-client";

const title = "OMNI | Ciberseguridad asegurada e IA local en Cuba";
const description =
  "OMNI incorpora ciberseguridad asegurada e IA local en Cuba dentro de tu infraestructura. Auditoría de seguridad en La Habana, SOC y soporte nivel 3.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/",
  keywords: [
    "OMNI",
    "ciberseguridad Cuba",
    "ciberseguridad asegurada",
    "auditoría de seguridad La Habana",
    "auditoría de seguridad",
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
