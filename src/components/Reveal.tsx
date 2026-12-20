"use client";
import { useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: 0 | 1 | 2 | 3 | 4;
  as?: "div" | "section" | "li" | "article";
};

/** One shared observer for every Reveal instance, created lazily on first use. */
type RevealCallback = () => void;
let sharedObserver: IntersectionObserver | null = null;
const revealCallbacks = new Map<Element, RevealCallback>();

function getSharedObserver(): IntersectionObserver {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const cb = revealCallbacks.get(entry.target);
          if (!cb) continue;
          revealCallbacks.delete(entry.target);
          sharedObserver?.unobserve(entry.target);
          cb();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );
  }
  return sharedObserver;
}

/**
 * Progressive enhancement: content is always visible by default (SSR / no-JS).
 * If the element starts below the fold, it is hidden and faded in on first
 * intersection. Respects `prefers-reduced-motion`.
 */
export default function Reveal({ children, className = "", delay = 0, as = "div" }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  // idle = visible (default) · pending = hidden waiting · shown = animated in
  const [state, setState] = useState<"idle" | "pending" | "shown">("idle");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || typeof IntersectionObserver === "undefined") return;

    // Already in (or near) the viewport on mount: keep it visible, no animation.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) return;

    setState("pending");

    const io = getSharedObserver();
    revealCallbacks.set(node, () => setState("shown"));
    io.observe(node);
    return () => {
      if (revealCallbacks.delete(node)) io.unobserve(node);
    };
  }, []);

  const Tag = as as any;
  return (
    <Tag
      ref={ref as any}
      className={`reveal ${state === "pending" ? "is-pending" : ""} ${
        state === "shown" ? "is-shown" : ""
      } ${className}`.trim()}
      style={delay ? ({ ["--reveal-delay" as any]: `${delay * 70}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
