import type { Metadata } from "next";
import JsonLd from "../../components/JsonLd";
import { abs, breadcrumbNode, faqNode, jsonLdGraph, pageMetadata, webPageNode } from "../../lib/seo";
import PageClient from "./page-client";

const title = "Preguntas frecuentes sobre OMNI, IA local y ciberseguridad";
const description =
  "Resolvemos las dudas más frecuentes sobre OMNI: IA local, soporte nivel 3, licenciamiento, instalación on-premise, precios y proyectos fuera de Cuba.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/faq",
  keywords: [
    "FAQ OMNI",
    "preguntas frecuentes OMNI",
    "IA local",
    "soporte nivel 3",
    "licencias OMNI",
    "ciberseguridad Cuba",
  ],
});

const faq = faqNode();

export default function Page() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          webPageNode({
            path: "/faq",
            name: title,
            description,
            mainEntity: { "@id": `${abs("/faq")}#faq` },
          }),
          breadcrumbNode([
            { name: "Inicio", path: "/" },
            { name: "Preguntas frecuentes", path: "/faq" },
          ]),
          faq,
        ])}
      />
      <PageClient />
    </>
  );
}
