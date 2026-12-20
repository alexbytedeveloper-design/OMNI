import { buildUnsplashSrcSet } from "../utils/image";

type ImgProps = Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> & { src?: string };

/**
 * Plain `<img>` with automatic responsive `srcSet` for Unsplash URLs.
 * `srcSet`/`sizes` are only emitted when a responsive set exists (e.g. not for local SVGs).
 * Keeps the original URL as fallback and never upscales beyond the requested width.
 * Returns null when no valid src is provided (avoids broken images).
 */
export default function Img({ src, sizes, ...rest }: ImgProps) {
  if (!src || typeof src !== "string") return null;
  const srcSet = buildUnsplashSrcSet(src);
  return (
    <img
      src={src}
      {...(srcSet ? { srcSet, sizes: sizes ?? "(max-width: 700px) 100vw, 50vw" } : {})}
      {...rest}
    />
  );
}
