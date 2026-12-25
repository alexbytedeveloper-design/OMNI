import { describe, expect, it } from "vitest";
import { buildUnsplashSrcSet } from "./image";

describe("buildUnsplashSrcSet", () => {
  it("returns undefined for non-Unsplash URLs", () => {
    expect(buildUnsplashSrcSet("/brand/omni-logo-horizontal-on-dark.svg")).toBeUndefined();
    expect(buildUnsplashSrcSet("https://example.com/a.jpg?w=800")).toBeUndefined();
    expect(buildUnsplashSrcSet("")).toBeUndefined();
  });

  it("returns undefined when there is no w param", () => {
    expect(buildUnsplashSrcSet("https://images.unsplash.com/photo-1?auto=format")).toBeUndefined();
  });

  it("builds candidates capped at the requested width", () => {
    const src = "https://images.unsplash.com/photo-1?auto=format&fit=crop&w=1200&q=80";
    expect(buildUnsplashSrcSet(src)).toBe(
      [
        "https://images.unsplash.com/photo-1?auto=format&fit=crop&w=480&q=80 480w",
        "https://images.unsplash.com/photo-1?auto=format&fit=crop&w=640&q=80 640w",
        "https://images.unsplash.com/photo-1?auto=format&fit=crop&w=768&q=80 768w",
        "https://images.unsplash.com/photo-1?auto=format&fit=crop&w=1024&q=80 1024w",
        "https://images.unsplash.com/photo-1?auto=format&fit=crop&w=1200&q=80 1200w",
      ].join(", ")
    );
  });

  it("keeps all widths when max is larger", () => {
    const src = "https://images.unsplash.com/photo-2?w=2000&q=70";
    const out = buildUnsplashSrcSet(src)!;
    expect(out).toContain("w=480&q=70 480w");
    expect(out).toContain("w=1600&q=70 1600w");
    expect(out.endsWith("w=2000&q=70 2000w")).toBe(true);
    expect(out).not.toContain("w=2400");
  });

  it("handles small widths without extra candidates", () => {
    const src = "https://images.unsplash.com/photo-3?w=400&q=80";
    expect(buildUnsplashSrcSet(src)).toBe(
      "https://images.unsplash.com/photo-3?w=400&q=80 400w"
    );
  });
});
