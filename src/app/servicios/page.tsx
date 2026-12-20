import type { Metadata } from "next";
import JsonLd from "../../components/JsonLd";
import { breadcrumbNode, jsonLdGraph, offerCatalogNode, pageMetadata, webPageNode } from "../../lib/seo";
import PageClient from "./page-client";

const title = "Servicios de ciberseguridad en Cuba e IA local | OMNI";
const description =
  "Catálogo OMNI con 19 soluciones de ciberseguridad asegurada, IA local, auditoría de seguridad en La Habana, SOC, backup y soporte nivel 3.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/servicios",
  keywords: [
    "servicios de ciberseguridad Cuba",
    "ciberseguridad asegurada",
    "auditoría de seguridad La Habana",
    "IA local",
    "inteligencia artificial on-premise",
    "Omni-SocIA",
    "Honey-Omni-AI",
    "OSINT",
    "protección web",
    "respaldo y backup",
    "firewall",
    "auditoría de seguridad",
    "hacking ético",
  ],
});

const catalog = offerCatalogNode("/servicios");

export default function Page() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          webPageNode({
            path: "/servicios",
            name: title,
            description,
            type: "CollectionPage",
            mainEntity: { "@id": catalog["@id"] },
          }),
          breadcrumbNode([
            { name: "Inicio", path: "/" },
            { name: "Servicios", path: "/servicios" },
          ]),
          catalog,
        ])}
      />
      <PageClient />
    </>
  );
}
