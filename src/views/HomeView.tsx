"use client";
import Img from "../components/Img";
import Link from "../components/LocalizedLink";
import { products, fields, productsByField, priceAnchor, news as newsCatalog } from "../data/catalog";
import {
  FieldIcon,
  IconArrowRight,
  IconCheck,
  IconCpu,
  IconShieldCheck,
  IconCertificate,
  IconLayers,
  IconLandmark,
  IconHandshake,
  IconSpark,
} from "../components/Icons";
import { useI18n } from "../i18n/I18nProvider";
import Reveal from "../components/Reveal";
import PartnerMarquee from "../components/PartnerMarquee";

const featuredSlugs = ["omni-socia-empresa", "omni-osint-el-vigilante", "omni-plan"];

export default function Page() {
  const { t, d } = useI18n();
  const featured = featuredSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => !!p);

  const local = (p: (typeof products)[number]) => (d as any).products?.[p.slug] ?? {};
  const news = ((d as any).newsList ?? []).map((n: any) => ({
    ...n,
    image: n.image ?? newsCatalog.find((c) => c.slug === n.slug)?.image,
  }));
  const promos = (d as any).promosList ?? [];
  const promo = promos[0];
  const principles = (d as any).principles ?? [];
  const fieldLocal = (id: string) => (d as any).fields?.[id] ?? {};

  return (
    <div>
      {/* ================= HERO (fondo imagen + overlay) ================= */}
      <section className="home-hero" aria-label={t("brand.slogan")}>
        <div className="home-hero-bg">
          <Img decoding="async"
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=70"
            alt=""
            sizes="100vw"
            fetchPriority="high"
          />
          <div className="home-hero-overlay" />
        </div>

        <div className="wrap home-hero-inner">
          <Reveal>
            <div className="home-hero-copy">
              <p className="home-eyebrow">{t("home.kicker")}</p>
              <h1 className="home-title">
                {t("home.titleA")}
                <span className="accent">{t("home.titleB")}</span>
              </h1>
              <p className="home-lead">{t("home.lead")}</p>
              <div className="home-actions">
                <Link href="/servicios" className="btn btn--primary">
                  {t("home.ctaPrimary")}
                </Link>
                <Link href="/nosotros" className="btn btn--ghost btn--ghost-light">
                  {t("home.ctaSecondary")}
                </Link>
              </div>
              <p className="home-hero-foot">
                {t("brand.park")} | {t("brand.location")}
              </p>
            </div>
          </Reveal>

          <Reveal delay={2}>
            <div className="card eco-card eco-card--hero">
              <div className="eco-top">
                <div>
                  <h2 className="eco-title">{t("home.ecoTitle")}</h2>
                  <p className="eco-text">{t("home.ecoText")}</p>
                </div>
              </div>

              <div className="eco-stats">
                <div className="eco-stat">
                  <span className="eco-stat-n">4</span>
                  <span className="eco-stat-l">{t("home.statFields")}</span>
                </div>
                <div className="eco-stat">
                  <span className="eco-stat-n">{products.length}</span>
                  <span className="eco-stat-l">{t("home.statSolutions")}</span>
                </div>
                <div className="eco-stat">
                  <span className="eco-stat-n">100%</span>
                  <span className="eco-stat-l">{t("home.statLocal")}</span>
                </div>
              </div>

              <div className="eco-pillars">
                <div className="eco-pillar">
                  <span className="eco-pillar-icon"><IconCpu size={16} /></span>
                  <div>
                    <div className="eco-pillar-title">{t("home.pillar1Title")}</div>
                    <div className="eco-pillar-text">{t("home.pillar1Text")}</div>
                  </div>
                </div>
                <div className="eco-pillar">
                  <span className="eco-pillar-icon"><IconShieldCheck size={16} /></span>
                  <div>
                    <div className="eco-pillar-title">{t("home.pillar2Title")}</div>
                    <div className="eco-pillar-text">{t("home.pillar2Text")}</div>
                  </div>
                </div>
                <div className="eco-pillar">
                  <span className="eco-pillar-icon"><IconCertificate size={16} /></span>
                  <div>
                    <div className="eco-pillar-title">{t("home.pillar3Title")}</div>
                    <div className="eco-pillar-text">{t("home.pillar3Text")}</div>
                  </div>
                </div>
                <div className="eco-pillar">
                  <span className="eco-pillar-icon"><IconLayers size={16} /></span>
                  <div>
                    <div className="eco-pillar-title">{t("home.pillar4Title")}</div>
                    <div className="eco-pillar-text">{t("home.pillar4Text")}</div>
                  </div>
                </div>
              </div>

              <p className="eco-foot">{t("home.ecoFoot")}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= 4 CAMPOS ================= */}
      <section className="band band--light" id="campos">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2">
              {t("home.fieldsTitleA")}
              <span className="accent">{t("home.fieldsTitleB")}</span>
              {t("home.fieldsTitleC")}
            </h2>
            <p className="lead">{t("home.fieldsLead")}</p>
          </div>

          <div className="fields-grid">
            {fields.map((f, i) => {
              const fl = fieldLocal(f.id);
              const count = productsByField(f.id).length;
              return (
                <Reveal key={f.id} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                  <Link href={`/servicios?campo=${f.id}`} className="field-card">
                    <div className="field-media">
                      <Img decoding="async" src={f.image} alt="" loading="lazy" sizes="(max-width: 700px) 100vw, (max-width: 1120px) 50vw, 25vw" />
                      <span className="field-icon"><FieldIcon name={f.icon} size={22} /></span>
                    </div>
                    <div className="field-body">
                      <span className="field-name">{fl.name ?? f.name}</span>
                      <span className="field-desc">{fl.short ?? f.short}</span>
                      <span className="field-cta">
                        {t("home.exploreField")}
                        <IconArrowRight size={15} />
                      </span>
                      <span className="meta" style={{ marginTop: 10 }}>
                        {count} {count === 1 ? t("nav.solutions_one") : t("nav.solutions_other")}
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CÓMO TRABAJAMOS ================= */}
      <section className="band band--paper">
        <div className="wrap">
          <div className="how-grid">
            <Reveal>
              <div className="how-media">
                <Img decoding="async"
                  src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=80"
                  alt=""
                  loading="lazy"
                />
                <div className="how-badge">
                  <div className="how-badge-k">{t("home.howCardK")}</div>
                  <div className="how-badge-v">{t("home.howCardV")}</div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div>
                <h2 className="h2">
                  {t("home.howTitleA")}
                  <span className="accent">{t("home.howTitleB")}</span>
                </h2>
                <p className="lead">{t("home.howLead")}</p>

                <div className="how-steps">
                  <div className="how-step">
                    <span className="how-step-n">01</span>
                    <div>
                      <h3>{t("home.step1Title")}</h3>
                      <p>{t("home.step1Text")}</p>
                    </div>
                  </div>
                  <div className="how-step">
                    <span className="how-step-n">02</span>
                    <div>
                      <h3>{t("home.step2Title")}</h3>
                      <p>{t("home.step2Text")}</p>
                    </div>
                  </div>
                  <div className="how-step">
                    <span className="how-step-n">03</span>
                    <div>
                      <h3>{t("home.step3Title")}</h3>
                      <p>{t("home.step3Text")}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= SOLUCIONES DESTACADAS ================= */}
      <section className="band band--light">
        <div className="wrap">
          <div className="section-head section-head--split">
            <div>
              <h2 className="h2">
                {t("home.featuredTitleA")}
                <span className="accent">{t("home.featuredTitleB")}</span>
              </h2>
            </div>
            <Link href="/servicios" className="link-arrow">
              {t("home.seeAll")}
              <IconArrowRight size={16} />
            </Link>
          </div>

          <div className="featured-grid">
            {featured.map((p, i) => {
              const pl = local(p);
              return (
                <Reveal key={p.slug} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <article className="card featured-card" id={`producto-${p.slug}`}>
                    <div className="featured-media">
                      <Img decoding="async" src={p.image} alt={p.name} loading="lazy" sizes="(max-width: 700px) 100vw, (max-width: 980px) 50vw, 33vw" />
                    </div>
                    <div className="featured-body">
                      <h3 className="featured-name">{p.name}</h3>
                      <p className="featured-desc">{pl.short ?? p.short}</p>
                      <div className="featured-foot">
                        <span className="featured-price">{priceAnchor(p)}</span>
                        <Link href={`/servicios?campo=${p.field}&producto=${p.slug}`} className="link-arrow">
                          {t("common.viewDetails")}
                          <IconArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= POR QUÉ OMNI ================= */}
      <section className="band band--paper">
        <div className="wrap">
          <div className="why-grid">
            <Reveal>
              <div>
                <h2 className="h2">
                  {t("home.whyTitleA")}
                  <span className="accent">{t("home.whyTitleB")}</span>
                </h2>
                <p className="lead">{t("home.whyLead")}</p>

                <div className="alliances">
                  <div className="alliance">
                    <span className="alliance-icon"><IconLandmark size={22} /></span>
                    <div>
                      <div className="alliance-name">{t("home.alliancePark")}</div>
                      <div className="alliance-text">{t("home.allianceParkText")}</div>
                    </div>
                  </div>
                  <div className="alliance">
                    <span className="alliance-icon"><IconHandshake size={22} /></span>
                    <div>
                      <div className="alliance-name">{t("home.alliancePartners")}</div>
                      <div className="alliance-text">{t("home.alliancePartnersText")}</div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="card principles-card">
                <div className="principles-title">
                  <IconSpark size={19} />
                  {t("home.commitments")}
                </div>
                <div className="principles">
                  {principles.map((p: string) => (
                    <div className="principle" key={p}>
                      <span className="principle-check"><IconCheck size={13} /></span>
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <PartnerMarquee />

      {/* ================= ACTUALIDAD Y PROMOCIONES ================= */}
      <section className="band band--light">
        <div className="wrap">
          <div className="section-head section-head--split">
            <div>
              <h2 className="h2">
                {t("home.newsTitleA")}
                <span className="accent">{t("home.newsTitleB")}</span>
              </h2>
            </div>
            <Link href="/noticias" className="link-arrow">
              {t("nav.news")}
              <IconArrowRight size={16} />
            </Link>
          </div>

          <div className="news-strip">
            {promo && (
              <Reveal>
                <div className="card promo-feature card--static" id={promo.id}>
                  <span className="promo-feature-label">{t("home.promoLabel")}</span>
                  <h3 className="promo-feature-title">{promo.title}</h3>
                  <p className="promo-feature-text">{promo.description}</p>
                  <span className="promo-feature-value">{promo.value}</span>
                  <Link href="/promociones" className="link-arrow">
                    {t("home.seePromos")}
                    <IconArrowRight size={15} />
                  </Link>
                </div>
              </Reveal>
            )}

            {news.slice(0, 2).map((n: any, i: number) => (
              <Reveal key={n.slug} delay={(i + 1) as 1 | 2}>
                <article className="card news-card" id={n.slug}>
                  <div className="news-media">
                    <Img decoding="async" src={n.image} alt="" loading="lazy" sizes="(max-width: 700px) 100vw, (max-width: 980px) 50vw, 33vw" />
                  </div>
                  <div className="news-body">
                    <span className="meta">{n.tag}</span>
                    <h3 className="news-title">{n.title}</h3>
                    <p className="news-text">{n.excerpt}</p>
                    <Link href="/noticias" className="link-arrow">
                      {t("common.learnMore")}
                      <IconArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA FINAL ================= */}
      <section className="band band--dark final-cta-band">
        <div className="wrap final-cta-inner">
          <Reveal>
            <div className="final-cta-box">
              <div>
                <h2 className="h2 final-title">{t("home.finalTitle")}</h2>
                <p className="lead final-lead">{t("home.finalLead")}</p>
              </div>
              <div className="home-actions final-actions">
                <Link href="/cta" className="btn btn--primary">
                  {t("home.finalPrimary")}
                </Link>
                <Link href="/servicios" className="btn btn--ghost btn--ghost-light">
                  {t("home.finalSecondary")}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
