"use client";
import Img from "../../components/Img";
import { useI18n } from "../../i18n/I18nProvider";
import Reveal from "../../components/Reveal";

export default function Page() {
  const { t, d } = useI18n();
  const promos = (d as any).promosList ?? [];

  return (
    <div>
      <section className="page-hero">
        <div className="page-hero-media">
          <Img
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1800&q=80"
            alt=""
            sizes="100vw"
            loading="eager" fetchPriority="high" decoding="async" />
        </div>
        <div className="wrap page-hero-inner">
          <h1 className="page-hero-title">
            {t("promosPage.heroTitleA")}
            <span className="accent">{t("promosPage.heroTitleB")}</span>
          </h1>
          <p className="page-hero-lead">{t("promosPage.heroLead")}</p>
        </div>
      </section>

      <section className="band band--paper">
        <div className="wrap">
          <div className="promos-grid">
            {promos.map((p: any, i: number) => (
              <Reveal key={p.id} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <article className="card promo-card" id={p.id}>
                  <div className="promo-top">
                    <span className="promo-type">{p.typeLabel ?? p.type}</span>
                    <span className="promo-value">{p.value}</span>
                  </div>
                  <h2 className="promo-title">{p.title}</h2>
                  <p className="promo-text">{p.description}</p>
                  <div className="promo-meta">
                    <div>
                      <b>{t("promosPage.appliesTo")}:</b> {p.appliesTo}
                    </div>
                    <div>
                      <b>{t("promosPage.conditions")}:</b> {p.conditions}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="promo-note">{t("promosPage.disclaimer")}</p>
        </div>
      </section>
    </div>
  );
}
