"use client";
import Img from "../components/Img";
import Link from "../components/LocalizedLink";
import {
  IconCheck,
  IconCpu,
  IconShieldCheck,
  IconLayers,
  IconLandmark,
  IconHandshake,
  IconCertificate,
} from "../components/Icons";
import { useI18n } from "../i18n/I18nProvider";
import Reveal from "../components/Reveal";

export default function Page() {
  const { t, d } = useI18n();
  const principles: string[] = (d as any).principles ?? [];

  return (
    <div>
      {/* ================= HERO ================= */}
      <section className="page-hero">
        <div className="page-hero-media">
          <Img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80"
            alt=""
            sizes="100vw"
            loading="eager" fetchPriority="high" decoding="async" />
        </div>
        <div className="wrap page-hero-inner">
          <h1 className="page-hero-title">
            {t("about.heroTitleA")}
            <span className="accent">{t("about.heroTitleB")}</span>
          </h1>
          <p className="page-hero-lead">{t("about.heroLead")}</p>

        </div>
      </section>

      {/* ================= QUIÉNES SOMOS ================= */}
      <section className="band band--light">
        <div className="wrap about-split">
          <Reveal>
            <div className="about-collage">
              <Img decoding="async"
                className="collage-main"
                sizes="(max-width: 980px) 100vw, 560px"
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
                alt=""
                loading="lazy"
              />
              <Img decoding="async"
                className="collage-small"
                sizes="(max-width: 980px) 50vw, 280px"
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80"
                alt=""
                loading="lazy"
              />
              <Img decoding="async"
                className="collage-small"
                sizes="(max-width: 980px) 50vw, 280px"
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
                alt=""
                loading="lazy"
              />
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div>
              <h2 className="h2">{t("about.whoTitle")}</h2>
              <p className="about-text">{t("about.p1")}</p>
              <p className="about-text">{t("about.p2")}</p>
              <p className="about-text">{t("about.p3")}</p>

              <div className="about-points">
                <div className="about-point">
                  <span className="about-point-icon"><IconCpu size={18} /></span>
                  <div className="about-point-name">{t("about.point1")}</div>
                  <div className="about-point-text">{t("about.point1Text")}</div>
                </div>
                <div className="about-point">
                  <span className="about-point-icon"><IconShieldCheck size={18} /></span>
                  <div className="about-point-name">{t("about.point2")}</div>
                  <div className="about-point-text">{t("about.point2Text")}</div>
                </div>
                <div className="about-point">
                  <span className="about-point-icon"><IconLayers size={18} /></span>
                  <div className="about-point-name">{t("about.point3")}</div>
                  <div className="about-point-text">{t("about.point3Text")}</div>
                </div>
              </div>

              <div className="card about-note">
                <IconCertificate size={22} />
                <div>
                  <div className="about-note-title">{t("about.noteTitle")}</div>
                  <div className="about-note-text">{t("about.noteText")}</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= PRINCIPIOS ================= */}
      <section className="band band--paper">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2">
              {t("about.principlesTitleA")}
              <span className="accent">{t("about.principlesTitleB")}</span>
            </h2>
            <p className="lead">{t("about.principlesLead")}</p>
          </div>

          <div className="principles-grid">
            {principles.map((p, i) => (
              <Reveal key={p} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="principle-card">
                  <span className="principle-check"><IconCheck size={13} /></span>
                  <p>{p}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= RESPALDO ================= */}
      <section className="band band--light">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2">{t("about.partnersTitle")}</h2>
            <p className="lead">{t("about.partnersLead")}</p>
          </div>

          <div className="partners-grid">
            <Reveal>
              <article className="card partner-card">
                <span className="partner-icon"><IconLandmark size={26} /></span>
                <div>
                  <h3 className="partner-name">{t("about.partnerPark")}</h3>
                  <p className="partner-text">{t("about.partnerParkText")}</p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={1}>
              <article className="card partner-card">
                <span className="partner-icon"><IconHandshake size={26} /></span>
                <div>
                  <h3 className="partner-name">{t("about.partnerNetwork")}</h3>
                  <p className="partner-text">{t("about.partnerNetworkText")}</p>
                </div>
              </article>
            </Reveal>
          </div>

          <div className="home-actions" style={{ marginTop: 30 }}>
            <Link href="/servicios" className="btn btn--primary">
              {t("home.ctaPrimary")}
            </Link>
            <Link href="/cta" className="btn btn--ghost">
              {t("common.contactUs")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
