"use client";
import Img from "./Img";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { fields, priceAnchor, productsByField } from "../data/catalog";
import {
  IconClose,
  IconGrid,
  IconMenu,
  IconChevronDown,
  IconArrowLeft,
  IconLock,
  IconGlobe,
  IconCheck,
  IconMail,
  IconPin,
  FieldIcon,
} from "./Icons";
import { prefetchLocales, useI18n } from "../i18n/I18nProvider";
import { LANGS, LANG_LABELS, LANG_NAMES, type Lang } from "../i18n/config";
import BackToTop from "./BackToTop";

const navItems = [
  { to: "/", key: "nav.home" },
  { to: "/nosotros", key: "nav.about" },
  { to: "/servicios", key: "nav.services" },
  { to: "/cta", key: "nav.cta" },
  { to: "/noticias", key: "nav.news" },
  { to: "/promociones", key: "nav.promos" },
  { to: "/faq", key: "nav.faq" },
];

function Brand() {
  return (
    <span className="brand">
      <Img decoding="async" className="brand-logo" src="/brand/omni-logo-on-dark.svg" alt="" width={770} height={222} />
      <span className="brand-tag">Cybersecurity / Local AI</span>
    </span>
  );
}

function LangSwitcher() {
  const { lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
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
}

function CatalogModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, d } = useI18n();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    panelRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-shell" aria-hidden={!open}>
      <div className="modal-backdrop" onClick={onClose} />
      <div
        className="modal-panel modal-panel--catalog"
        role="dialog"
        aria-modal="true"
        aria-label={t("nav.catalog")}
        tabIndex={-1}
        ref={panelRef}
      >
        <div className="modal-head">
          <div className="modal-head-brand">
            <Img
              loading="lazy"
              decoding="async"
              className="modal-brand-logo"
              src="/brand/omni-logo-on-light.svg"
              alt="OMNI"
              width={770}
              height={222}
            />
            <div className="modal-sub">{t("nav.catalog")}</div>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label={t("nav.close")}>
            <IconClose size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="catalog-grid">
            {fields.map((f) => {
              const list = productsByField(f.id);
              return (
                <div className="catalog-field" key={f.id}>
                  <div className="catalog-field-head">
                    <span className="catalog-field-icon">
                      <FieldIcon name={f.icon} size={18} />
                    </span>
                    <div>
                      <div className="catalog-field-name">{(d as any).fields?.[f.id]?.name ?? f.name}</div>
                      <div className="catalog-field-count">
                        {list.length} {list.length === 1 ? t("nav.solutions_one") : t("nav.solutions_other")}
                      </div>
                    </div>
                  </div>
                  <div className="catalog-list">
                    {list.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/servicios?campo=${p.field}&producto=${p.slug}`}
                        onClick={onClose}
                        className="catalog-link"
                      >
                        <span className="catalog-link-name">{p.name}</span>
                        <span className="catalog-price">{priceAnchor(p)}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="catalog-contact">
            <div className="catalog-contact-item">
              <IconPin size={15} />
              <span>
                {t("brand.park")} — {t("brand.location")}
              </span>
            </div>
            <div className="catalog-contact-item">
              <IconMail size={15} />
              <span>contacto@omni.cu</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


function MobileMenu({ open, onClose, path }: { open: boolean; onClose: () => void; path: string }) {
  const { t } = useI18n();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    panelRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-shell">
      <div className="modal-backdrop" onClick={onClose} />
      <div
        className="modal-panel mobile-menu-panel"
        role="dialog"
        aria-modal="true"
        aria-label={t("nav.navigation")}
        tabIndex={-1}
        ref={panelRef}
      >
        <div className="modal-head">
          <div className="modal-head-brand">
            <Img
              className="modal-brand-logo"
              src="/brand/omni-logo-on-light.svg"
              alt="OMNI"
              width={770}
              height={222}
            />
            <div className="modal-sub">{t("nav.navigation")}</div>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label={t("nav.close")}>
            <IconClose size={20} />
          </button>
        </div>
        <div className="modal-body">
          <nav className="mobile-nav" aria-label={t("nav.navigation")}>
            {navItems.map((item) => (
              <Link
                key={item.to}
                href={item.to}
                onClick={onClose}
                className={`mobile-nav-link ${path === item.to ? "is-active" : ""}`}
                aria-current={path === item.to ? "page" : undefined}
              >
                {t(item.key)}
              </Link>
            ))}
            <Link href="/login" onClick={onClose} className="mobile-nav-link mobile-nav-link--accent">
              {t("nav.login")}
            </Link>
          </nav>
          <div className="catalog-contact" style={{ marginTop: 20 }}>
            <div className="catalog-contact-item">
              <IconPin size={15} />
              <span>{t("brand.park")} — {t("brand.location")}</span>
            </div>
            <div className="catalog-contact-item">
              <IconMail size={15} />
              <span>contacto@omni.cu</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  const { t, d } = useI18n();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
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

          <div>
            <div className="footer-col-title">{t("nav.navigation")}</div>
            {navItems.map((item) => (
              <Link key={item.to} href={item.to} className="footer-link">
                {t(item.key)}
              </Link>
            ))}
            <Link href="/login" className="footer-link">
              {t("nav.login")}
            </Link>
          </div>

          <div>
            <div className="footer-col-title">{t("nav.services")}</div>
            {fields.map((f) => (
              <Link key={f.id} href={`/servicios?campo=${f.id}`} className="footer-link">
                {(d as any).fields?.[f.id]?.name ?? f.name}
              </Link>
            ))}
          </div>

          <div>
            <div className="footer-col-title">{t("nav.contact")}</div>
            <p className="footer-contact">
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
                <span>contacto@omni.cu</span>
              </span>
            </p>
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
}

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
              aria-label={t("nav.navigation")}
            >
              <IconMenu size={18} />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setCatalogOpen(true)}
              aria-label={t("nav.catalog")}
            >
              <IconGrid size={17} />
              <span className="icon-btn-label">{t("nav.catalog")}</span>
            </button>
            <LangSwitcher />
            <Link href="/login" className="icon-btn icon-btn--accent">
              <IconLock size={16} />
              <span className="icon-btn-label">{t("nav.access")}</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="main">{children}</main>

      <Footer />
      <CatalogModal open={catalogOpen} onClose={() => setCatalogOpen(false)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} path={path} />
      <BackToTop />
    </div>
  );
}
