import type { Metadata } from "next";
import JsonLd from "../../components/JsonLd";
import { breadcrumbNode, jsonLdGraph, pageMetadata, promosListNode, webPageNode } from "../../lib/seo";
import PageClient from "./page-client";

const title = "Promociones | Licencias especiales y descuentos | OMNI";
const description =
  "Promociones OMNI vigentes: licencias anuales especiales, bundles y descuentos en ciberseguridad asegurada, IA local y auditoría de seguridad.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/promociones",
  keywords: [
    "promociones OMNI",
    "licencia anual OMNI",
    "descuentos ciberseguridad",
    "ciberseguridad asegurada",
    "auditoría de seguridad La Habana",
    "bundles OMNI",
    "ofertas IA local",
    "licencias especiales",
  ],
});

const list = promosListNode();

export default function Page() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          webPageNode({
            path: "/promociones",
            name: title,
            description,
            type: "CollectionPage",
            mainEntity: { "@id": list["@id"] },
          }),
          breadcrumbNode([
            { name: "Inicio", path: "/" },
            { name: "Promociones", path: "/promociones" },
          ]),
          list,
        ])}
      />
      <PageClient />
    </>
  );
}
