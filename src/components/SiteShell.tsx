"use client";
import dynamic from "next/dynamic";
import Img from "./Img";
import { memo, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { fields } from "../data/catalog";
import {
  IconGrid,
  IconChevronDown,
  IconArrowLeft,
  IconLock,
  IconGlobe,
  IconMail,
  IconPin,
} from "./Icons";
import { useI18n } from "../i18n/I18nProvider";
import { LANGS, LANG_LABELS, LANG_NAMES, type Lang } from "../i18n/config";
import { localizedPath, routeFromPath, type RouteKey } from "../i18n/routes";
import BackToTop from "./BackToTop";
import LocalizedLink from "./LocalizedLink";
import { navItems } from "./nav";

// Heavy overlays are split into their own chunks and loaded on first interaction.
const CatalogModal = dynamic(() => import("./CatalogModal"), { ssr: false });
const MobileMenu = dynamic(() => import("./MobileMenu"), { ssr: false });

/** Canonical (Spanish) path for a logical route, rewritten per language by LocalizedLink. */
const canonicalPath = (key: RouteKey) => localizedPath("es", key);

const Brand = memo(function Brand() {
  return (
    <span className="brand">
      <Img
        decoding="async"
        className="brand-logo"
        src="/brand/omni-logo-horizontal-on-dark.svg"
        alt=""
        width={1053}
        height={348}
      />
      <span className="brand-tag">Cybersecurity / Local AI</span>
    </span>
  );
});

const LangSwitcher = memo(function LangSwitcher() {
  const { lang } = useI18n();
  const pathname = usePathname();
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

  const switchTo = (next: Lang) => {
    if (next === lang) {
      setOpen(false);
      return;
    }
    try {
      localStorage.setItem("omni-lang", next);
    } catch {
      /* Private mode or blocked storage: navigation still works. */
    }
    const current = routeFromPath(pathname || "/");
    const suffix = `${window.location.search}${window.location.hash}`;
    const target = current ? localizedPath(next, current.key, suffix) : localizedPath(next, "home");
    setOpen(false);
    // Each locale is its own root layout: use a document navigation so <html lang> and the dictionary swap atomically.
    window.location.assign(target);
  };

  return (
    <div className="lang" ref={ref}>
      <button
        ref={btnRef}
        type="button"
        className="icon-btn"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={LANG_NAMES[lang]}
        title={LANG_NAMES[lang]}
        onClick={() => setOpen((v) => !v)}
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
              onClick={() => switchTo(l)}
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
      <Img
        className="footer-stamp"
        src="/brand/omni-stamp.svg"
        alt=""
        aria-hidden="true"
        width={579}
        height={504}
        loading="lazy"
        decoding="async"
      />
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <div className="footer-brand">
              <Img
                loading="lazy"
                decoding="async"
                className="footer-brand-logo"
                src="/brand/omni-logo-stacked-on-light.svg"
                alt="OMNI"
                width={396}
                height={427}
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
              <LocalizedLink key={item.key} href={canonicalPath(item.key)} className="footer-link">
                {t(item.labelKey)}
              </LocalizedLink>
            ))}
            <LocalizedLink href="/login" className="footer-link">
              {t("nav.login")}
            </LocalizedLink>
          </nav>

          <nav aria-label={t("nav.services")}>
            <div className="footer-col-title">{t("nav.services")}</div>
            {fields.map((f) => (
              <LocalizedLink key={f.id} href={`/servicios?campo=${f.id}`} className="footer-link">
                {(d as any).fields?.[f.id]?.name ?? f.name}
              </LocalizedLink>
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
  const { t, lang } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const current = pathname ? routeFromPath(pathname) : null;
  const activeKey = current?.key;

  useEffect(() => {
    setCatalogOpen(false);
    setMenuOpen(false);
  }, [pathname]);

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
                else router.push(localizedPath(lang, "home"));
              }}
              aria-label={t("common.back")}
              title={t("common.back")}
            >
              <IconArrowLeft size={18} />
            </button>
            <LocalizedLink href="/" aria-label={`OMNI — ${t("nav.home")}`} className="brand-link">
              <Brand />
            </LocalizedLink>
          </div>

          <nav className="nav" aria-label={t("nav.navigation")}>
            {navItems.map((item) => {
              const active = activeKey === item.key;
              return (
                <LocalizedLink
                  key={item.key}
                  href={canonicalPath(item.key)}
                  className={`nav-link ${active ? "is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {t(item.labelKey)}
                </LocalizedLink>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setCatalogOpen(true)}
              onPointerEnter={() => void CatalogModal.preload()}
              onFocus={() => void CatalogModal.preload()}
              aria-label={t("nav.catalog")}
              title={t("nav.catalog")}
            >
              <IconGrid size={17} />
              <span className="icon-btn-label">{t("nav.catalog")}</span>
            </button>
            <LangSwitcher />
            <LocalizedLink
              href="/login"
              className="icon-btn icon-btn--accent header-login"
              aria-label={t("nav.access")}
              title={t("nav.access")}
            >
              <IconLock size={16} />
              <span className="icon-btn-label">{t("nav.access")}</span>
            </LocalizedLink>
            <button
              type="button"
              className={`icon-btn icon-btn--accent menu-btn ${menuOpen ? "is-open" : ""}`}
              onClick={() => setMenuOpen((v) => !v)}
              onPointerEnter={() => void MobileMenu.preload()}
              onFocus={() => void MobileMenu.preload()}
              aria-label={menuOpen ? t("nav.close") : t("nav.navigation")}
              title={menuOpen ? t("nav.close") : t("nav.navigation")}
              aria-expanded={menuOpen}
              aria-controls="mobile-dock"
            >
              <span className="menu-icon" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <main id="main" className="main" tabIndex={-1}>
        {children}
      </main>

      <Footer />
      {catalogOpen && <CatalogModal onClose={() => setCatalogOpen(false)} />}
      {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} path={pathname || "/"} />}
      <BackToTop />
    </div>
  );
}
