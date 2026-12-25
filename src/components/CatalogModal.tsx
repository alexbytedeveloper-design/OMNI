"use client";
import { useEffect, useRef, useState } from "react";
import Link from "./LocalizedLink";
import Img from "./Img";
import { fields, priceAnchor, productsByField, type FieldId } from "../data/catalog";
import { IconClose, IconChevronRight, IconMail, IconPin, FieldIcon } from "./Icons";
import { useI18n } from "../i18n/I18nProvider";
import { useModal } from "../hooks/useModal";

export default function CatalogModal({ onClose }: { onClose: () => void }) {
  const { t, d } = useI18n();
  const [active, setActive] = useState<FieldId>("ciberseguridad");
  const panelRef = useModal(true, onClose);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [active]);

  const activeField = fields.find((f) => f.id === active) ?? fields[0];
  const list = productsByField(activeField.id);

  return (
    <div className="modal-shell">
      <div className="modal-backdrop" onClick={onClose} />
      <div
        className="modal-panel modal-panel--catalog"
        role="dialog"
        aria-modal="true"
        aria-label={t("nav.catalog")}
        tabIndex={-1}
        ref={panelRef}
      >
        <div className="modal-head modal-head--catalog">
          <div className="modal-head-brand">
            <Img
              loading="lazy"
              decoding="async"
              className="modal-brand-logo"
              src="/brand/omni-logo-horizontal-on-light.svg"
              alt="OMNI"
              width={1053}
              height={348}
            />
            <span className="modal-sub">{t("nav.catalog")}</span>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label={t("nav.close")}>
            <IconClose size={18} />
          </button>
        </div>

        <div className="catalog-tabs" role="tablist" aria-label={t("nav.catalog")}>
          {fields.map((f) => {
            const count = productsByField(f.id).length;
            const isActive = active === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                id={`catalog-tab-${f.id}`}
                className={`catalog-tab ${isActive ? "is-active" : ""}`}
                aria-selected={isActive}
                aria-controls="catalog-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActive(f.id)}
              >
                <FieldIcon name={f.icon} size={15} />
                <span className="catalog-tab-name">{(d as any).fields?.[f.id]?.name ?? f.name}</span>
                <span className="catalog-tab-count" aria-hidden="true">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="modal-body catalog-body" ref={bodyRef}>
          <div
            className="catalog-panel"
            id="catalog-panel"
            role="tabpanel"
            aria-labelledby={`catalog-tab-${activeField.id}`}
            key={activeField.id}
          >
            <div className="catalog-panel-head">
              <span className="catalog-panel-name">
                {(d as any).fields?.[activeField.id]?.name ?? activeField.name}
              </span>
              <span className="catalog-panel-count">
                {list.length} {list.length === 1 ? t("nav.solutions_one") : t("nav.solutions_other")}
              </span>
            </div>

            <div className="catalog-list" aria-label={(d as any).fields?.[activeField.id]?.name ?? activeField.name}>
              {list.map((p) => (
                <Link
                  key={p.slug}
                  href={`/servicios?campo=${activeField.id}&producto=${p.slug}`}
                  onClick={onClose}
                  className="catalog-link"
                >
                  <span className="catalog-link-name">{p.name}</span>
                  <span className="catalog-link-meta">
                    <span className="catalog-price">{priceAnchor(p)}</span>
                    <IconChevronRight size={15} className="catalog-chevron" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="catalog-contact">
            <a className="catalog-contact-item catalog-contact-link" href="mailto:contacto@omni.cu">
              <IconMail size={14} />
              <span>contacto@omni.cu</span>
            </a>
            <span className="catalog-contact-item catalog-contact-place">
              <IconPin size={14} />
              <span>{t("brand.location")}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
