import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "OMNI | Ciberseguridad e IA local",
    short_name: "OMNI",
    description:
      "OMNI, empresa cubana del Parque Científico Tecnológico de La Habana, incorpora ciberseguridad e IA local dentro de tu infraestructura.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F7F8FA",
    theme_color: "#071224",
    lang: "es-CU",
    icons: [
      { src: "/brand/omni-icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/brand/omni-icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/brand/omni-icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
