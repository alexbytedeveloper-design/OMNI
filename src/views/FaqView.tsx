"use client";
import Img from "../components/Img";
import { useState } from "react";
import Link from "../components/LocalizedLink";
import { IconChevronDown } from "../components/Icons";
import { useI18n } from "../i18n/I18nProvider";
import Reveal from "../components/Reveal";

type FaqItem = { q: string; a: string };

export default function Page() {
  const { t, tl } = useI18n();
  const items = tl<FaqItem>("faq.items");
  const [open, setOpen] = useState<number>(0);

  return (
    <div>
      <section className="page-hero">
        <div className="page-hero-media">
          <Img
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1800&q=80"
            alt=""
            sizes="100vw"
            loading="eager" fetchPriority="high" decoding="async" />
        </div>
        <div className="wrap page-hero-inner">
          <h1 className="page-hero-title">
            {t("faq.heroTitleA")}
            <span className="accent">{t("faq.heroTitleB")}</span>
          </h1>
          <p className="page-hero-lead">{t("faq.heroLead")}</p>
        </div>
      </section>

      <section className="band band--light">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <h2 className="h2">{t("faq.title")}</h2>
              <p className="lead">{t("faq.lead")}</p>
            </div>
          </Reveal>

          <div className="faq-list">
            {items.map((item, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={item.q} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                  <div className={`faq-item ${isOpen ? "is-open" : ""}`}>
                    <button
                      type="button"
                      className="faq-q"
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                    >
                      <span>{item.q}</span>
                      <IconChevronDown size={20} />
                    </button>
                    <div className="faq-a" id={`faq-a-${i}`}>
                      <div className="faq-a-inner">
                        <p>{item.a}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal>
            <div className="card card--pad card--static" style={{ marginTop: 32, maxWidth: 920, display: "flex", justifyContent: "space-between", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
              <div>
                <h3 className="h3" style={{ marginBottom: 6 }}>{t("faq.more")}</h3>
                <p className="muted">{t("faq.moreText")}</p>
              </div>
              <Link href="/cta" className="btn btn--primary">
                {t("faq.cta")}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
