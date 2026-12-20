"use client";
import Img from "../../components/Img";
import { useMemo, useState } from "react";
import { IconMail, IconPin, IconCheck, IconShieldCheck } from "../../components/Icons";
import { useI18n } from "../../i18n/I18nProvider";
import Reveal from "../../components/Reveal";

type FormState = { nombre: string; empresa: string; correo: string; interes: string; mensaje: string };

export default function Page() {
  const { t, d } = useI18n();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState<FormState>({
    nombre: "",
    empresa: "",
    correo: "",
    interes: "",
    mensaje: "",
  });

  const fieldNames = useMemo(() => {
    const names = Object.values((d as any).fields || {}).map((f: any) => f.name as string);
    return [...names, t("contact.optTransversal"), t("contact.optOther")];
  }, [d, t]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`OMNI — ${form.interes || t("nav.contact")}`);
    const body = encodeURIComponent(
      `${t("contact.name")}: ${form.nombre}\n${t("contact.company")}: ${form.empresa}\n${t("contact.email")}: ${form.correo}\n${t("contact.interest")}: ${form.interes}\n\n${t("contact.message")}:\n${form.mensaje}`
    );
    window.location.href = `mailto:contacto@omni.cu?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div>
      <section className="page-hero">
        <div className="page-hero-media">
          <Img
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1800&q=80"
            alt=""
            sizes="100vw"
            loading="eager" fetchPriority="high" decoding="async" />
        </div>
        <div className="wrap page-hero-inner">
          <Img
            className="page-hero-brand"
            src="/brand/omni-logo-on-dark.svg"
            alt="OMNI"
            width={770}
            height={222}
            loading="eager"
            decoding="async"
          />
          <h1 className="page-hero-title">
            {t("contact.heroTitleA")}
            <span className="accent">{t("contact.heroTitleB")}</span>
          </h1>
          <p className="page-hero-lead">{t("contact.heroLead")}</p>
        </div>
      </section>

      <section className="band band--light">
        <div className="wrap contact-grid">
          <Reveal>
            <div className="contact-copy">
              <h2 className="h2">
                {t("contact.titleA")}
                <span className="accent">{t("contact.titleB")}</span>
              </h2>
              <p className="lead" style={{ marginBottom: 28 }}>{t("contact.lead")}</p>

              <div className="info-cards">
                <div className="card info-card card--static">
                  <span className="info-icon"><IconPin size={20} /></span>
                  <div>
                    <div className="info-label">{t("contact.locationLabel")}</div>
                    <div className="info-value">{t("contact.locationValue")}</div>
                  </div>
                </div>
                <div className="card info-card card--static">
                  <span className="info-icon"><IconMail size={20} /></span>
                  <div>
                    <div className="info-label">{t("contact.emailLabel")}</div>
                    <div className="info-value">
                      <a href="mailto:contacto@omni.cu" style={{ color: "var(--accent)", fontWeight: 700 }}>contacto@omni.cu</a>
                      <div className="muted" style={{ fontSize: "0.82rem", marginTop: 4 }}>{t("contact.emailNote")}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 28 }}>
                <div className="bullets">
                  {[t("contact.b1"), t("contact.b2"), t("contact.b3"), t("contact.b4")].map((b) => (
                    <div className="bullet" key={b}>
                      <span className="principle-check"><IconCheck size={13} /></span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="card form-card card--static">
              {!sent ? (
                <form className="form" onSubmit={onSubmit}>
                  <div className="form-row">
                    <label className="form-field">
                      <span>{t("contact.name")}</span>
                      <input
                        required
                        value={form.nombre}
                        onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                        placeholder={t("contact.namePh")}
                        autoComplete="name"
                      />
                    </label>
                    <label className="form-field">
                      <span>{t("contact.company")}</span>
                      <input
                        required
                        value={form.empresa}
                        onChange={(e) => setForm({ ...form, empresa: e.target.value })}
                        placeholder={t("contact.companyPh")}
                        autoComplete="organization"
                      />
                    </label>
                  </div>
                  <label className="form-field">
                    <span>{t("contact.email")}</span>
                    <input
                      required
                      type="email"
                      value={form.correo}
                      onChange={(e) => setForm({ ...form, correo: e.target.value })}
                      placeholder={t("contact.emailPh")}
                      autoComplete="email"
                    />
                  </label>
                  <label className="form-field">
                    <span>{t("contact.interest")}</span>
                    <select
                      value={form.interes}
                      onChange={(e) => setForm({ ...form, interes: e.target.value })}
                      required
                    >
                      <option value="" disabled>
                        {t("contact.interest")}
                      </option>
                      {fieldNames.map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="form-field">
                    <span>{t("contact.message")}</span>
                    <textarea
                      required
                      rows={5}
                      value={form.mensaje}
                      onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                      placeholder={t("contact.messagePh")}
                    />
                  </label>
                  <p className="form-note">
                    <IconShieldCheck size={14} style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }} />
                    {t("contact.formNote")}
                  </p>
                  <button type="submit" className="btn btn--primary">
                    {t("contact.send")}
                  </button>
                </form>
              ) : (
                <div className="form-success">
                  <span className="form-success-icon"><IconCheck size={28} /></span>
                  <h3>{t("contact.successTitle")}</h3>
                  <p>
                    {t("contact.successText")}
                    <a href="mailto:contacto@omni.cu" style={{ color: "var(--accent)", fontWeight: 700 }}>
                      contacto@omni.cu
                    </a>
                    .
                  </p>
                  <button type="button" className="btn btn--ghost" onClick={() => setSent(false)}>
                    {t("contact.successAgain")}
                  </button>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
