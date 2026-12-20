"use client";
import { useEffect, useRef, useState } from "react";
import { IconArrowUp } from "./Icons";
import { useI18n } from "../i18n/I18nProvider";

/** Floating "back to top" control, revealed after scrolling past the hero. */
export default function BackToTop() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);
  const visibleRef = useRef(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const next = (window.scrollY || 0) > 320;
      if (next !== visibleRef.current) {
        visibleRef.current = next;
        setVisible(next);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className={`floaters ${visible ? "is-visible" : ""}`} aria-hidden={!visible}>
      <button
        type="button"
        className="float-btn"
        onClick={toTop}
        title={t("common.backToTop")}
        aria-label={t("common.backToTop")}
        tabIndex={visible ? 0 : -1}
      >
        <IconArrowUp size={19} />
      </button>
    </div>
  );
}
