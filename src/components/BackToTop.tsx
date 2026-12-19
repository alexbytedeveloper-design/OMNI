"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { IconArrowUp, IconArrowLeft } from "./Icons";
import { useI18n } from "../i18n/I18nProvider";

/** Floating "back" + "back to top" controls with a scroll-progress ring. */
export default function BackToTop() {
  const { t } = useI18n();
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      setVisible(y > 320);
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (y / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const goBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) router.back();
    else router.push("/");
  };

  return (
    <div className={`floaters ${visible ? "is-visible" : ""}`} aria-hidden={!visible}>
      <button
        type="button"
        className="float-btn"
        onClick={goBack}
        title={t("common.back")}
        aria-label={t("common.back")}
        tabIndex={visible ? 0 : -1}
      >
        <IconArrowLeft size={19} />
      </button>
      <button
        type="button"
        className="float-btn float-btn--top"
        style={{ ["--progress" as any]: `${progress}%` }}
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
