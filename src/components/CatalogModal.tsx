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

        <div className="catalog-tabs" role="group" aria-label={t("nav.catalog")}>
          {fields.map((f) => {
            const count = productsByField(f.id).length;
            const isActive = active === f.id;
            return (
              <button
                key={f.id}
                type="button"
                id={`catalog-tab-${f.id}`}
                className={`catalog-tab ${isActive ? "is-active" : ""}`}
                aria-pressed={isActive}
                aria-controls={`catalog-panel-${f.id}`}
                onClick={() => setActive(f.id)}
              >
                <FieldIcon name={f.icon} size={17} />
                <span className="catalog-tab-name">{(d as any).fields?.[f.id]?.name ?? f.name}</span>
                <span className="catalog-tab-count" aria-hidden="true">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="modal-body" ref={bodyRef}>
          <div className="catalog-grid">
            {fields.map((f) => {
              const list = productsByField(f.id);
              return (
                <div
                  className={`catalog-field ${active === f.id ? "is-active" : ""} ${list.length > 9 ? "catalog-field--wide" : ""}`}
                  key={f.id}
                  id={`catalog-panel-${f.id}`}
                  role="region"
                  aria-labelledby={`catalog-tab-${f.id}`}
                >
                  <div className="catalog-field-head">
                    <span className="catalog-field-icon">
                      <FieldIcon name={f.icon} size={18} />
                    </span>
                    <div className="catalog-field-title">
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
                        href={`/servicios?campo=${f.id}&producto=${p.slug}`}
                        onClick={onClose}
                        className="catalog-link"
                      >
                        <span className="catalog-link-name">{p.name}</span>
                        <span className="catalog-link-meta">
                          <span className="catalog-price">{priceAnchor(p)}</span>
                          <IconChevronRight size={14} className="catalog-chevron" />
                        </span>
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
