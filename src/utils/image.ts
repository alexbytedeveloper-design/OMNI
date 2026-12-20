/**
 * Builds a responsive srcSet for Unsplash URLs that already contain a `w=` param.
 * Never upscales beyond the requested width. Returns undefined for other sources.
 * Results are memoized per URL (bounded) since the same image renders repeatedly.
 */
const srcSetCache = new Map<string, string | undefined>();
const MAX_CACHE_ENTRIES = 200;

export function buildUnsplashSrcSet(src: string): string | undefined {
  if (!src || !src.includes("images.unsplash.com")) return undefined;
  if (srcSetCache.has(src)) return srcSetCache.get(src);

  let result: string | undefined;
  const match = src.match(/[?&]w=(\d+)/);
  const max = match ? Number(match[1]) : NaN;
  if (match && Number.isFinite(max) && max > 0) {
    const widths = [480, 640, 768, 1024, 1280, 1600, 1920].filter((w) => w < max);
    widths.push(max);
    result = widths
      .map((w) => `${src.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`)
      .join(", ");
  }

  if (srcSetCache.size >= MAX_CACHE_ENTRIES) {
    const oldest = srcSetCache.keys().next().value;
    if (oldest !== undefined) srcSetCache.delete(oldest);
  }
  srcSetCache.set(src, result);
  return result;
}
