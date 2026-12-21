import type { Metadata } from "next";
import { RoutePage } from "../../../lib/render-page";
import { routeMetadata } from "../../../lib/seo";

export const metadata: Metadata = routeMetadata("es", "services");

export default function Page() {
  return <RoutePage lang="es" routeKey="services" />;
}
