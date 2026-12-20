import type { Metadata } from "next";
import JsonLd from "../../components/JsonLd";
import { breadcrumbNode, jsonLdGraph, newsListNode, pageMetadata, webPageNode } from "../../lib/seo";
import PageClient from "./page-client";

const title = "Noticias | Ciberseguridad, IA local y soberanía | OMNI";
const description =
  "Novedades de OMNI sobre ciberseguridad, inteligencia artificial local, soberanía tecnológica y soluciones on-premise desde La Habana, Cuba.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/noticias",
  keywords: [
    "noticias OMNI",
    "ciberseguridad Cuba",
    "IA local",
    "soberanía tecnológica",
    "inteligencia artificial",
    "noticias tecnológicas Cuba",
  ],
});

const list = newsListNode();

export default function Page() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          webPageNode({
            path: "/noticias",
            name: title,
            description,
            type: "CollectionPage",
            mainEntity: { "@id": list["@id"] },
          }),
          breadcrumbNode([
            { name: "Inicio", path: "/" },
            { name: "Noticias", path: "/noticias" },
          ]),
          list,
        ])}
      />
      <PageClient />
    </>
  );
}
