"use client";
import dynamic from "next/dynamic";
import Img from "./Img";
import { memo, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { fields } from "../data/catalog";
import {
  IconGrid,
  IconMenu,
  IconChevronDown,
  IconArrowLeft,
  IconLock,
  IconGlobe,
  IconMail,
  IconPin,
} from "./Icons";
import { prefetchLocales, useI18n } from "../i18n/I18nProvider";
import { LANGS, LANG_LABELS, LANG_NAMES, type Lang } from "../i18n/config";
import BackToTop from "./BackToTop";
import { navItems } from "./nav";

// Heavy overlays are split into their own chunks and loaded on first interaction.
const CatalogModal = dynamic(() => import("./CatalogModal"), { ssr: false });
const MobileMenu = dynamic(() => import("./MobileMenu"), { ssr: false });

const Brand = memo(function Brand() {
  return (
    <span className="brand">
      <Img decoding="async" className="brand-logo" src="/brand/omni-logo-on-dark.svg" alt="" width={770} height={222} />
      <span className="brand-tag">Cybersecurity / Local AI</span>
    </span>
  );
});

const LangSwitcher = memo(function LangSwitcher() {
  const { lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lang" ref={ref}>
      <button
        ref={btnRef}
        type="button"
        className="icon-btn"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={LANG_NAMES[lang]}
        onClick={() => {
          if (!open) prefetchLocales();
          setOpen((v) => !v);
        }}
      >
        <IconGlobe size={17} />
        <span>{LANG_LABELS[lang]}</span>
        <IconChevronDown size={14} />
      </button>
      {open && (
        <div className="lang-menu" role="listbox" aria-label="Language">
          {LANGS.map((l) => (
            <button
              key={l}
              type="button"
              role="option"
              aria-selected={l === lang}
              className={`lang-option ${l === lang ? "is-active" : ""}`}
              onClick={() => {
                setLang(l as Lang);
                setOpen(false);
                btnRef.current?.focus();
              }}
            >
              <span>{LANG_NAMES[l]}</span>
              <small>{LANG_LABELS[l]}</small>
            </button>
          ))}
        </div>
      )}
    </div>
  );
});

const Footer = memo(function Footer() {
  const { t, d } = useI18n();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <div className="footer-brand">
              <Img
                loading="lazy"
                decoding="async"
                className="footer-brand-logo"
                src="/brand/omni-logo-on-light.svg"
                alt="OMNI"
                width={770}
                height={222}
              />
            </div>
            <div className="footer-tagline">{t("brand.slogan")}</div>
            <p className="footer-text">{t("brand.footerText")}</p>
            <div className="footer-meta">
              <span className="footer-meta-item">{t("brand.park")}</span>
              <span className="footer-meta-item">{t("brand.alliance")}</span>
              <span className="footer-meta-item">{t("home.pillar1Title")}</span>
              <span className="footer-meta-item">{t("home.pillar2Title")}</span>
            </div>
          </div>

          <nav aria-label={t("nav.navigation")}>
            <div className="footer-col-title">{t("nav.navigation")}</div>
            {navItems.map((item) => (
              <Link key={item.to} href={item.to} className="footer-link">
                {t(item.key)}
              </Link>
            ))}
            <Link href="/login" className="footer-link">
              {t("nav.login")}
            </Link>
          </nav>

          <nav aria-label={t("nav.services")}>
            <div className="footer-col-title">{t("nav.services")}</div>
            {fields.map((f) => (
              <Link key={f.id} href={`/servicios?campo=${f.id}`} className="footer-link">
                {(d as any).fields?.[f.id]?.name ?? f.name}
              </Link>
            ))}
          </nav>

          <div className="footer-contact-col">
            <div className="footer-col-title">{t("nav.contact")}</div>
            <address className="footer-contact">
              <span className="footer-contact-line">
                <IconPin size={15} />
                <span>
                  {t("brand.park")}
                  <br />
                  {t("brand.location")}
                </span>
              </span>
              <span className="footer-contact-line">
                <IconMail size={15} />
                <a href="mailto:contacto@omni.cu" className="footer-contact-link">
                  contacto@omni.cu
                </a>
              </span>
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} OMNI. {t("brand.rights")}
          </span>
          <span className="footer-bottom-note">{t("brand.priceNote")}</span>
        </div>
      </div>
    </footer>
  );
});

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  const path = usePathname();
  const router = useRouter();
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setCatalogOpen(false);
    setMenuOpen(false);
  }, [path]);

  return (
    <div className="shell">
      <a href="#main" className="skip-link">
        {t("common.skip")}
      </a>
      <header className="site-header is-solid">
        <div className="wrap header-inner">
          <div className="header-left">
            <button
              type="button"
              className="icon-btn back-btn"
              onClick={() => {
                if (window.history.length > 1) router.back();
                else router.push("/");
              }}
              aria-label={t("common.back")}
            >
              <IconArrowLeft size={18} />
            </button>
            <Link href="/" aria-label="OMNI — Inicio" className="brand-link">
              <Brand />
            </Link>
          </div>

          <nav className="nav" aria-label={t("nav.navigation")}>
            {navItems.map((item) => (
              <Link
                key={item.to}
                href={item.to}
                className={`nav-link ${path === item.to ? "is-active" : ""}`}
                aria-current={path === item.to ? "page" : undefined}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn menu-btn"
              onClick={() => setMenuOpen(true)}
              onPointerEnter={() => void MobileMenu.preload()}
              onFocus={() => void MobileMenu.preload()}
              aria-label={t("nav.navigation")}
            >
              <IconMenu size={18} />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setCatalogOpen(true)}
              onPointerEnter={() => void CatalogModal.preload()}
              onFocus={() => void CatalogModal.preload()}
              aria-label={t("nav.catalog")}
            >
              <IconGrid size={17} />
              <span className="icon-btn-label">{t("nav.catalog")}</span>
            </button>
            <LangSwitcher />
            <Link href="/login" className="icon-btn icon-btn--accent" aria-label={t("nav.access")}>
              <IconLock size={16} />
              <span className="icon-btn-label">{t("nav.access")}</span>
            </Link>
          </div>
        </div>
      </header>

      <main id="main" className="main" tabIndex={-1}>
        {children}
      </main>

      <Footer />
      {catalogOpen && <CatalogModal onClose={() => setCatalogOpen(false)} />}
      {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} path={path} />}
      <BackToTop />
    </div>
  );
}
