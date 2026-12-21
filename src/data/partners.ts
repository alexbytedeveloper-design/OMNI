export type Partner = {
  id: string;
  /** Path to the partner logo in `public/partners/`. Replace the placeholder SVG with the real asset when available. */
  logoSrc: string;
};

/**
 * Partners shown in the home marquee.
 *
 * The SVGs in `public/partners/` are neutral placeholders (one per partner
 * role) until real partner logos and names are supplied. To swap them:
 * 1. Drop the real SVG/PNG logos into `public/partners/`.
 * 2. Point `logoSrc` (and `id`) to the new files.
 * 3. Update the labels under `home.partnersLoop` in each locale file.
 */
export const partners: Partner[] = [
  { id: "tecnologico", logoSrc: "/partners/socio-tecnologico.svg" },
  { id: "licenciamiento", logoSrc: "/partners/socio-licenciamiento.svg" },
  { id: "despliegue", logoSrc: "/partners/socio-despliegue.svg" },
  { id: "consultoria", logoSrc: "/partners/socio-consultoria.svg" },
  { id: "formacion", logoSrc: "/partners/socio-formacion.svg" },
  { id: "soporte", logoSrc: "/partners/socio-soporte.svg" },
];
