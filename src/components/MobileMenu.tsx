"use client";
import Link from "next/link";
import {
  IconBook,
  IconClose,
  IconHelp,
  IconHome,
  IconInfo,
  IconLayers,
  IconLock,
  IconMail,
  IconPin,
  IconTag,
} from "./Icons";
import { navItems } from "./nav";
import { useI18n } from "../i18n/I18nProvider";
import { localizedPath, routeFromPath, type RouteKey } from "../i18n/routes";
import { useModal } from "../hooks/useModal";

type IconComponent = (p: { size?: number }) => React.ReactElement;

const navIcons: Record<RouteKey, IconComponent> = {
  home: IconHome,
  about: IconInfo,
  services: IconLayers,
  contact: IconMail,
  news: IconBook,
  promos: IconTag,
  faq: IconHelp,
  login: IconLock,
};

/**
 * Bottom navigation dock shown on small screens. The header hamburger (which
 * replaces the login button below 1280px) morphs into an X while this dock is
 * open, so the panel stays below the header and never covers the close button.
 */
export default function MobileMenu({ onClose, path }: { onClose: () => void; path: string }) {
  const { t, lang } = useI18n();
  const panelRef = useModal(true, onClose);
  const activeKey = routeFromPath(path)?.key;

  return (
    <div className="mobile-dock-shell">
      <div className="mobile-dock-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className="mobile-dock-panel"
        id="mobile-dock"
        role="dialog"
        aria-modal="true"
        aria-label={t("nav.navigation")}
        tabIndex={-1}
        ref={panelRef}
      >
        <div className="dock-head">
          <span className="dock-title">{t("nav.navigation")}</span>
          <button
            type="button"
            className="dock-close"
            onClick={onClose}
            aria-label={t("nav.close")}
            title={t("nav.close")}
          >
            <IconClose size={18} />
          </button>
        </div>

        <nav className="dock-nav" aria-label={t("nav.navigation")}>
          {navItems.map((item) => {
            const Icon = navIcons[item.key];
            const active = activeKey === item.key;
            return (
              <Link
                key={item.key}
                href={localizedPath(lang, item.key)}
                onClick={onClose}
                className={`dock-link ${active ? "is-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                <span className="dock-link-icon">
                  <Icon size={19} />
                </span>
                <span className="dock-link-label">{t(item.labelKey)}</span>
              </Link>
            );
          })}
        </nav>

        <Link href={localizedPath(lang, "login")} onClick={onClose} className="dock-login">
          <IconLock size={17} />
          <span>{t("nav.login")}</span>
        </Link>

        <div className="dock-contact">
          <a className="dock-contact-item" href="mailto:contacto@omni.cu">
            <IconMail size={15} />
            <span>contacto@omni.cu</span>
          </a>
          <span className="dock-contact-item">
            <IconPin size={15} />
            <span>{t("brand.location")}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
