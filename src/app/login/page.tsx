import type { Metadata } from "next";
import { pageMetadata } from "../../lib/seo";
import PageClient from "./page-client";

export const metadata: Metadata = pageMetadata({
  title: "Acceso y registro | Espacio de clientes OMNI en Cuba",
  description:
    "Accede o crea tu cuenta en el espacio de clientes OMNI para gestionar licencias, soporte y documentación de tu organización.",
  path: "/login",
  keywords: ["acceso OMNI", "login OMNI", "registro OMNI", "clientes OMNI", "ciberseguridad asegurada"],
  noIndex: true,
});

export default function Page() {
  return <PageClient />;
}
