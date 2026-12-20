"use client";
import Img from "../../components/Img";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  IconLock,
  IconMail,
  IconUser,
  IconCheck,
  IconShieldCheck,
  IconLogout,
  IconBuilding,
} from "../../components/Icons";
import { useI18n } from "../../i18n/I18nProvider";

type StoredUser = { name: string; org: string; email: string; passHash: string; createdAt: string };
type Session = { name: string; org: string; email: string };

const USERS_KEY = "omni_demo_users";
const SESSION_KEY = "omni_demo_session";

async function hash(text: string): Promise<string> {
  const enc = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest("SHA-256", enc);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function loadUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as StoredUser[]) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function loadSession(): Session | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export default function Page() {
  const { t } = useI18n();
  const [tab, setTab] = useState<"login" | "register">("login");
  const [session, setSession] = useState<Session | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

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
    setSession(loadSession());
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
    const users = loadUsers();
    if (users.some((u) => u.email === email)) {
      setError(t("login.errExists"));
      return;
    }
    const passHash = await hash(regPass);
    users.push({ name: name.trim(), org: org.trim(), email, passHash, createdAt: new Date().toISOString() });
    saveUsers(users);
    setNotice(t("login.okRegister"));
    setTab("login");
    setLoginEmail(email);
    setLoginPass("");
    setRegPass("");
    setRegConfirm("");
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
    const passHash = await hash(loginPass);
    const users = loadUsers();
    const user = users.find((u) => u.email === email && u.passHash === passHash);
    if (!user) {
      setError(t("login.errCredentials"));
      return;
    }
    const sess: Session = { name: user.name, org: user.org, email: user.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
    setSession(sess);
    setLoginPass("");
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setSession(null);
    setError("");
    setNotice("");
  };

  const initial = (session?.name || session?.email || "O").trim().charAt(0).toUpperCase();

  return (
    <div>
      <section className="band band--paper auth-band">
        <div className="wrap auth-grid">
          <div>
            <Img
              className="auth-brand-logo"
              src="/brand/omni-logo-on-light.svg"
              alt="OMNI"
              width={770}
              height={222}
              loading="eager"
              decoding="async"
            />
            <h1 className="h2" style={{ fontSize: "clamp(2rem, 4.2vw, 3.2rem)" }}>
              {t("login.titleA")}
              <span className="accent">{t("login.titleB")}</span>
            </h1>
            <p className="lead" style={{ marginBottom: 28 }}>{t("login.lead")}</p>

            <div className="auth-visual" style={{ minHeight: 320 }}>
              <Img
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80"
                alt=""
                loading="eager"
                decoding="async"
              />
              <div className="auth-visual-overlay" style={{ minHeight: 320 }}>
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
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
                  <Link href="/servicios" className="btn btn--primary">
                    {t("home.ctaPrimary")}
                  </Link>
                  <button type="button" className="btn btn--ghost" onClick={logout}>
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
                    <h1>{tab === "login" ? t("login.welcome") : t("login.create")}</h1>
                    <p>{tab === "login" ? t("login.welcomeSub") : t("login.createSub")}</p>
                  </div>
                </div>

                {error && <div className="alert alert--error" role="alert">{error}</div>}
                {notice && <div className="alert alert--ok" role="status">{notice}</div>}

                {tab === "login" ? (
                  <form className="form" onSubmit={onLogin}>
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
                    <button type="submit" className="btn btn--primary">
                      {t("login.enter")}
                    </button>
                    <p className="form-note">
                      <IconShieldCheck size={14} style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }} />
                      {t("login.note")}
                    </p>
                  </form>
                ) : (
                  <form className="form" onSubmit={onRegister}>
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
                    <button type="submit" className="btn btn--primary">
                      {t("login.createBtn")}
                    </button>
                    <p className="form-note">
                      <IconShieldCheck size={14} style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }} />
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
