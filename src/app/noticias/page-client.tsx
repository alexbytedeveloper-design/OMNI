"use client";
import Img from "../../components/Img";
import { useI18n } from "../../i18n/I18nProvider";
import { news as newsCatalog } from "../../data/catalog";
import Reveal from "../../components/Reveal";

export default function Page() {
  const { t, d } = useI18n();
  const news = ((d as any).newsList ?? []).map((n: any) => ({
    ...n,
    image: n.image ?? newsCatalog.find((c) => c.slug === n.slug)?.image,
  }));

  return (
    <div>
      <section className="page-hero">
        <div className="page-hero-media">
          <Img
            src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1800&q=80"
            alt=""
            sizes="100vw"
            loading="eager" fetchPriority="high" decoding="async" />
        </div>
        <div className="wrap page-hero-inner">
          <h1 className="page-hero-title">
            {t("newsPage.heroTitleA")}
            <span className="accent">{t("newsPage.heroTitleB")}</span>
          </h1>
          <p className="page-hero-lead">{t("newsPage.heroLead")}</p>
        </div>
      </section>

      <section className="band band--light">
        <div className="wrap">
          <div className="news-grid">
            {news.map((n: any, i: number) => (
              <Reveal key={n.slug} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <article className="card news-card" id={n.slug}>
                  <div className="news-media">
                    <Img decoding="async" src={n.image} alt="" loading="lazy" sizes="(max-width: 700px) 100vw, (max-width: 980px) 50vw, 33vw" />
                  </div>
                  <div className="news-body">
                    <span className="meta">
                      <span>{n.tag}</span>
                      <span>{n.date}</span>
                    </span>
                    <h2 className="news-title" style={{ fontSize: "1.18rem" }}>{n.title}</h2>
                    <p className="news-text">{n.excerpt}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
