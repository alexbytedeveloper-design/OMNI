"use client";
import Img from "../components/Img";
import { Suspense } from "react";
import ServicesView from "../components/ServicesView";
import { products } from "../data/catalog";
import { useI18n } from "../i18n/I18nProvider";

function Fallback() {
  const { t } = useI18n();
  return (
    <div className="band band--light" style={{ minHeight: "60vh", paddingTop: 140 }}>
      <div className="wrap">
        <p className="lead">{t("common.loading")}</p>
      </div>
    </div>
  );
}

export default function Page() {
  const { t } = useI18n();
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-media">
          <Img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1800&q=80"
            alt={t("services.heroImageAlt")}
            sizes="100vw"
            loading="eager" fetchPriority="high" decoding="async" />
        </div>
        <div className="wrap page-hero-inner">
          <h1 className="page-hero-title">
            {t("services.heroTitleA")}
            <span className="accent">{t("services.heroTitleB")}</span>
          </h1>
          <p className="page-hero-lead">{t("services.heroLead")}</p>
          <div className="page-hero-stats">
            <div className="page-hero-stat">
              <b>4</b>
              <span>{t("home.statFields")}</span>
            </div>
            <div className="page-hero-stat">
              <b>{products.length}</b>
              <span>{t("home.statSolutions")}</span>
            </div>
            <div className="page-hero-stat">
              <b>24/7</b>
              <span>{t("home.pillar2Title")}</span>
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={<Fallback />}>
        <ServicesView />
      </Suspense>
    </>
  );
}
