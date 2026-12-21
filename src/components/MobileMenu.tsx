"use client";
import Link from "next/link";
import Img from "./Img";
import { IconClose, IconMail, IconPin } from "./Icons";
import { navItems } from "./nav";
import { useI18n } from "../i18n/I18nProvider";
import { localizedPath, routeFromPath } from "../i18n/routes";
import { useModal } from "../hooks/useModal";

export default function MobileMenu({ onClose, path }: { onClose: () => void; path: string }) {
  const { t, lang } = useI18n();
  const panelRef = useModal(true, onClose);
  const activeKey = routeFromPath(path)?.key;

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
            {navItems.map((item) => {
              const active = activeKey === item.key;
              return (
                <Link
                  key={item.key}
                  href={localizedPath(lang, item.key)}
                  onClick={onClose}
                  className={`mobile-nav-link ${active ? "is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {t(item.labelKey)}
                </Link>
              );
            })}
            <Link
              href={localizedPath(lang, "login")}
              onClick={onClose}
              className="mobile-nav-link mobile-nav-link--accent"
            >
              {t("nav.login")}
            </Link>
          </nav>
          <div className="catalog-contact catalog-contact--menu">
            <div className="catalog-contact-item">
              <IconPin size={15} />
              <span>
                {t("brand.park")} — {t("brand.location")}
              </span>
            </div>
            <a className="catalog-contact-item catalog-contact-link" href="mailto:contacto@omni.cu">
              <IconMail size={15} />
              <span>contacto@omni.cu</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
