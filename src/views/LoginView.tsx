"use client";
import Img from "../components/Img";
import { useEffect, useState } from "react";
import Link from "../components/LocalizedLink";
import {
  IconLock,
  IconMail,
  IconUser,
  IconCheck,
  IconShieldCheck,
  IconLogout,
  IconBuilding,
} from "../components/Icons";
import { useI18n } from "../i18n/I18nProvider";

type Session = { name: string; org: string; email: string };

async function postJson(url: string, payload: unknown): Promise<{ ok: boolean; status: number; data: any }> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    credentials: "same-origin",
    cache: "no-store",
  });
  const data = await response.json().catch(() => null);
  return { ok: response.ok, status: response.status, data };
}

export default function LoginView() {
  const { t } = useI18n();
  const [tab, setTab] = useState<"login" | "register">("login");
  const [session, setSession] = useState<Session | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  // Login form
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");

  // Register form
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPass, setRegPass] = useState("");
  const [regConfirm, setRegConfirm] = useState("");

  useEffect(() => {
    let alive = true;
    fetch("/api/auth/session", { cache: "no-store", credentials: "same-origin" })
      .then(async (response) => {
        if (!response.ok) return null;
        const data = await response.json().catch(() => null);
        return data?.user ?? null;
      })
      .then((user) => {
        if (!alive || !user) return;
        setSession({ name: String(user.name || ""), org: String(user.org || ""), email: String(user.email || "") });
      })
      .catch(() => {
        /* No session or offline: keep the form. */
      });
    return () => {
      alive = false;
    };
  }, []);

  const switchTab = (next: "login" | "register") => {
    setTab(next);
    setError("");
    setNotice("");
  };

  const onRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");
    if (!name.trim() || !regEmail.trim() || !regPass || !regConfirm) {
      setError(t("login.errRequired"));
      return;
    }
    const email = regEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t("login.errEmail"));
      return;
    }
    if (regPass.length < 8) {
      setError(t("login.errPassword"));
      return;
    }
    if (regPass !== regConfirm) {
      setError(t("login.errMatch"));
      return;
    }
    setBusy(true);
    try {
      const { ok, status } = await postJson("/api/auth/register", {
        name: name.trim(),
        org: org.trim(),
        email,
        password: regPass,
      });
      if (ok) {
        setNotice(t("login.okRegister"));
        setTab("login");
        setLoginEmail(email);
        setLoginPass("");
        setRegPass("");
        setRegConfirm("");
      } else if (status === 409) {
        setError(t("login.errExists"));
      } else if (status === 429) {
        setError(t("login.errRate"));
      } else {
        setError(t("login.errServer"));
      }
    } catch {
      setError(t("login.errServer"));
    } finally {
      setBusy(false);
    }
  };

  const onLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");
    const email = loginEmail.trim().toLowerCase();
    if (!email || !loginPass) {
      setError(t("login.errRequired"));
      return;
    }
    setBusy(true);
    try {
      const { ok, status, data } = await postJson("/api/auth/login", { email, password: loginPass });
      if (ok && data?.user) {
        setSession({
          name: String(data.user.name || ""),
          org: String(data.user.org || ""),
          email: String(data.user.email || email),
        });
        setLoginPass("");
      } else if (status === 429) {
        setError(t("login.errRate"));
      } else if (status >= 500) {
        setError(t("login.errServer"));
      } else {
        setError(t("login.errCredentials"));
      }
    } catch {
      setError(t("login.errServer"));
    } finally {
      setBusy(false);
    }
  };

  const logout = async () => {
    setBusy(true);
    try {
      await postJson("/api/auth/logout", {});
    } catch {
      /* Clearing the local state is still the right outcome. */
    } finally {
      setBusy(false);
      setSession(null);
      setError("");
      setNotice("");
    }
  };

  const initial = (session?.name || session?.email || "O").trim().charAt(0).toUpperCase();

  return (
    <div>
      <section className="band band--paper auth-band">
        <div className="wrap auth-grid">
          <div className="auth-intro">
            <Img
              className="auth-brand-logo"
              src="/brand/omni-logo-on-light.svg"
              alt="OMNI"
              width={770}
              height={222}
              loading="eager"
              decoding="async"
            />
            <h1 className="auth-title">
              {t("login.titleA")}
              <span className="accent">{t("login.titleB")}</span>
            </h1>
            <p className="lead auth-lead">{t("login.lead")}</p>
          </div>

          <div className="auth-visual">
            <Img
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80"
              alt=""
              loading="eager"
              decoding="async"
            />
            <div className="auth-visual-overlay">
              <div className="auth-visual-title">{t("login.visualTitle")}</div>
              <p className="auth-visual-text">{t("login.visualText")}</p>
              <div className="auth-benefits">
                {[t("login.benefits1"), t("login.benefits2"), t("login.benefits3")].map((b) => (
                  <div className="auth-benefit" key={b}>
                    <IconCheck size={15} />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card auth-card card--static">
            {session ? (
              <div className="auth-session">
                <span className="auth-session-badge">
                  <IconShieldCheck size={14} />
                  {t("login.sessionTitle")}
                </span>
                <div className="auth-head">
                  <span className="auth-head-icon"><IconUser size={22} /></span>
                  <div>
                    <h2>{t("login.sessionTitle")}</h2>
                    <p>{t("login.sessionText")}</p>
                  </div>
                </div>
                <div className="auth-user">
                  <span className="auth-avatar">{initial}</span>
                  <div>
                    <div className="auth-user-name">{session.name}</div>
                    <div className="auth-user-mail">{session.email}</div>
                  </div>
                </div>
                <div className="auth-meta">
                  {session.org && (
                    <div className="auth-meta-row">
                      <IconBuilding size={16} />
                      <span>{session.org}</span>
                    </div>
                  )}
                  <div className="auth-meta-row">
                    <IconMail size={16} />
                    <span>{t("login.signedAs")}: {session.email}</span>
                  </div>
                </div>
                <div className="auth-actions">
                  <Link href="/servicios" className="btn btn--primary">
                    {t("home.ctaPrimary")}
                  </Link>
                  <button type="button" className="btn btn--ghost" onClick={logout} disabled={busy}>
                    <IconLogout size={16} />
                    {t("login.logout")}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="auth-tabs" role="tablist" aria-label="Auth">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === "login"}
                    className={`auth-tab ${tab === "login" ? "is-active" : ""}`}
                    onClick={() => switchTab("login")}
                  >
                    {t("login.tabLogin")}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === "register"}
                    className={`auth-tab ${tab === "register" ? "is-active" : ""}`}
                    onClick={() => switchTab("register")}
                  >
                    {t("login.tabRegister")}
                  </button>
                </div>

                <div className="auth-head">
                  <span className="auth-head-icon"><IconLock size={22} /></span>
                  <div>
                    <h2>{tab === "login" ? t("login.welcome") : t("login.create")}</h2>
                    <p>{tab === "login" ? t("login.welcomeSub") : t("login.createSub")}</p>
                  </div>
                </div>

                {error && <div className="alert alert--error" role="alert">{error}</div>}
                {notice && <div className="alert alert--ok" role="status">{notice}</div>}

                {tab === "login" ? (
                  <form className="form" onSubmit={onLogin} aria-busy={busy}>
                    <label className="form-field">
                      <span>{t("login.email")}</span>
                      <input
                        type="email"
                        autoComplete="email"
                        required
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder={t("contact.emailPh")}
                      />
                    </label>
                    <label className="form-field">
                      <span>{t("login.password")}</span>
                      <input
                        type="password"
                        autoComplete="current-password"
                        required
                        value={loginPass}
                        onChange={(e) => setLoginPass(e.target.value)}
                        placeholder="••••••••"
                      />
                    </label>
                    <button type="submit" className="btn btn--primary" disabled={busy}>
                      {t("login.enter")}
                    </button>
                    <p className="form-note">
                      <IconShieldCheck size={14} />
                      {t("login.note")}
                    </p>
                  </form>
                ) : (
                  <form className="form" onSubmit={onRegister} aria-busy={busy}>
                    <div className="form-row">
                      <label className="form-field">
                        <span>{t("login.fullName")}</span>
                        <input
                          type="text"
                          autoComplete="name"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={t("contact.namePh")}
                        />
                      </label>
                      <label className="form-field">
                        <span>{t("login.org")}</span>
                        <input
                          type="text"
                          autoComplete="organization"
                          value={org}
                          onChange={(e) => setOrg(e.target.value)}
                          placeholder={t("contact.companyPh")}
                        />
                      </label>
                    </div>
                    <label className="form-field">
                      <span>{t("login.email")}</span>
                      <input
                        type="email"
                        autoComplete="email"
                        required
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder={t("contact.emailPh")}
                      />
                    </label>
                    <div className="form-row">
                      <label className="form-field">
                        <span>{t("login.password")}</span>
                        <input
                          type="password"
                          autoComplete="new-password"
                          required
                          value={regPass}
                          onChange={(e) => setRegPass(e.target.value)}
                          placeholder="••••••••"
                        />
                      </label>
                      <label className="form-field">
                        <span>{t("login.confirm")}</span>
                        <input
                          type="password"
                          autoComplete="new-password"
                          required
                          value={regConfirm}
                          onChange={(e) => setRegConfirm(e.target.value)}
                          placeholder="••••••••"
                        />
                      </label>
                    </div>
                    <button type="submit" className="btn btn--primary" disabled={busy}>
                      {t("login.createBtn")}
                    </button>
                    <p className="form-note">
                      <IconShieldCheck size={14} />
                      {t("login.note")}
                    </p>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
