import type { Metadata } from "next";
import JsonLd from "../../components/JsonLd";
import { breadcrumbNode, jsonLdGraph, pageMetadata, promosListNode, webPageNode } from "../../lib/seo";
import PageClient from "./page-client";

const title = "Promociones | Licencias especiales y descuentos | OMNI";
const description =
  "Promociones OMNI vigentes: licencias anuales especiales, bundles y descuentos en despliegue para soluciones de ciberseguridad e IA local.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/promociones",
  keywords: [
    "promociones OMNI",
    "licencia anual OMNI",
    "descuentos ciberseguridad",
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
