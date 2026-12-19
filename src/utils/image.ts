/**
 * Builds a responsive srcSet for Unsplash URLs that already contain a `w=` param.
 * Never upscales beyond the requested width. Returns undefined for other sources.
 */
export function buildUnsplashSrcSet(src: string): string | undefined {
  if (!src || !src.includes("images.unsplash.com")) return undefined;
  const match = src.match(/[?&]w=(\d+)/);
  if (!match) return undefined;
  const max = Number(match[1]);
  if (!Number.isFinite(max) || max <= 0) return undefined;

  const widths = [480, 640, 768, 1024, 1280, 1600, 1920].filter((w) => w < max);
  widths.push(max);
  return widths
    .map((w) => `${src.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`)
    .join(", ");
}
