import type { Metadata } from "next";
import JsonLd from "../../components/JsonLd";
import { breadcrumbNode, jsonLdGraph, pageMetadata, webPageNode } from "../../lib/seo";
import PageClient from "./page-client";

const title = "Contacto OMNI | Hablemos de tu proyecto de ciberseguridad";
const description =
  "Cuéntanos qué necesitas proteger. Evaluamos tu infraestructura y te proponemos ciberseguridad asegurada e IA local. Escríbenos a contacto@omni.cu.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/cta",
  keywords: [
    "contacto OMNI",
    "contacto@omni.cu",
    "ciberseguridad Cuba",
    "ciberseguridad asegurada",
    "auditoría de seguridad La Habana",
    "IA local Cuba",
    "solicitar información OMNI",
    "evaluación de infraestructura",
  ],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          webPageNode({ path: "/cta", name: title, description, type: "ContactPage" }),
          breadcrumbNode([
            { name: "Inicio", path: "/" },
            { name: "Contacto", path: "/cta" },
          ]),
        ])}
      />
      <PageClient />
    </>
  );
}
