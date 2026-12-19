"use client";
import Img from "./Img";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { fields, fieldById, productsByField, priceAnchor, services } from "../data/catalog";
import type { FieldId, Product } from "../data/catalog";
import {
  FieldIcon,
  IconArrowLeft,
  IconArrowRight,
  IconClose,
  IconCheck,
  IconChevronRight,
  IconCpu,
  IconTag,
  IconBolt,
} from "./Icons";
import { useI18n } from "../i18n/I18nProvider";

const isFieldId = (v: string | null): v is FieldId =>
  v === "ciberseguridad" || v === "empresarial" || v === "arte" || v === "sociedad";

function Carousel({ images }: { images: { src: string; caption: string }[] }) {
  const { t } = useI18n();
  const [i, setI] = useState(0);
  const count = images.length;
  const go = useCallback((dir: number) => setI((cur) => (cur + dir + count) % count), [count]);

  return (
    <div className="detail-media">
      {images.map((img, idx) => (
        <Img decoding="async"
          key={idx}
          src={img.src}
          alt={img.caption}
          loading={idx === 0 ? "eager" : "lazy"}
          sizes="(max-width: 980px) 100vw, 480px"
          style={{ display: idx === i ? "block" : "none" }}
        />
      ))}
      {count > 1 && (
        <div className="carousel-controls">
          <button type="button" className="carousel-btn" onClick={() => go(-1)} aria-label={t("common.previous")}>
            <IconArrowLeft size={18} />
          </button>
          <button type="button" className="carousel-btn" onClick={() => go(1)} aria-label={t("common.next")}>
            <IconArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}

function SpecPlate({ p }: { p: Product }) {
  const { t } = useI18n();
  return (
    <div className="product-hw">
      <span className="product-hw-label">{t("services.hardware")}</span>
      <span className="product-hw-value">
        vCPU: {p.hardware.vcpu} | RAM: {p.hardware.ram} | Disco: {p.hardware.disco} | GPU: {p.hardware.gpu}
      </span>
      {p.hardware.nota && <div className="detail-note" style={{ marginTop: 8 }}>{p.hardware.nota}</div>}
    </div>
  );
}

function ProductModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const { t, d } = useI18n();
  const panelRef = useRef<HTMLDivElement>(null);
  const open = !!product;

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

  const local = product ? ((d as any).products?.[product.slug] ?? {}) : {};
  const images = useMemo(() => {
    if (!product) return [];
    const f = fieldById[product.field];
    return [
      { src: product.image, caption: product.name },
      { src: f.image, caption: t("services.carousel1") },
      { src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=80", caption: t("services.carousel2") },
    ];
  }, [product, t]);

  if (!open || !product) return null;

  return (
    <div className="modal-shell">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-panel detail-modal" role="dialog" aria-modal="true" aria-label={product.name} tabIndex={-1} ref={panelRef}>
        <div className="modal-head">
          <div>
            <span className="detail-kicker">{local.tag ?? product.tag}</span>
            <h2 className="modal-title" style={{ fontSize: "1.35rem", letterSpacing: 0 }}>{product.name}</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label={t("common.close")}>
            <IconClose size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="detail-layout">
            <Carousel images={images} />

            <div>
              <section className="detail-block">
                <span className="detail-label"><IconBolt size={13} style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }} />{t("services.description")}</span>
                <p className="detail-desc">{local.description ?? product.description}</p>
              </section>

              <section className="detail-block">
                <span className="detail-label">{t("services.idealFor")}</span>
                <p className="detail-desc">{local.idealFor ?? product.idealFor}</p>
              </section>

              <section className="detail-block">
                <span className="detail-label"><IconCheck size={13} style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }} />{t("services.includes")}</span>
                <ul className="detail-list">
                  {(local.includes ?? product.includes).map((item: string) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="detail-block">
                <span className="detail-label"><IconCpu size={13} style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }} />{t("services.hardware")}</span>
                <div className="detail-hw">
                  <div><strong>vCPU:</strong> {product.hardware.vcpu}</div>
                  <div><strong>RAM:</strong> {product.hardware.ram}</div>
                  <div><strong>Disco:</strong> {product.hardware.disco}</div>
                  <div><strong>GPU:</strong> {product.hardware.gpu}</div>
                  {product.hardware.nota && <div style={{ marginTop: 8 }}>{product.hardware.nota}</div>}
                </div>
              </section>

              <section className="detail-block">
                <span className="detail-label"><IconTag size={13} style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }} />{t("services.prices")}</span>
                <div className="detail-prices">
                  {product.prices.map((row) => (
                    <div className="price-pill" key={row.concepto}>
                      <span className="price-pill-label">{row.concepto}</span>
                      <span className="price-pill-value">{row.valor}</span>
                      {row.nota && <span className="price-pill-label" style={{ marginTop: 4, textTransform: "none", letterSpacing: 0 }}>{row.nota}</span>}
                    </div>
                  ))}
                </div>
                <p className="detail-note">{t("services.priceFootnote")}</p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ServicesView() {
  const { t, d } = useI18n();
  const params = useSearchParams();
  const [activeField, setActiveField] = useState<FieldId | null>(null);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const focusRef = useRef<HTMLDivElement>(null);
  const didInit = useRef(false);

  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;
    const campo = params.get("campo");
    const producto = params.get("producto");
    if (isFieldId(campo)) {
      setActiveField(campo);
      if (producto && productsByField(campo).some((p) => p.slug === producto)) setOpenSlug(producto);
    }
  }, [params]);

  const syncUrl = useCallback((field: FieldId | null, slug: string | null) => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (field) url.searchParams.set("campo", field);
    else url.searchParams.delete("campo");
    if (slug) url.searchParams.set("producto", slug);
    else url.searchParams.delete("producto");
    window.history.replaceState(null, "", url.toString());
  }, []);

  const selectField = (id: FieldId) => {
    setActiveField(id);
    setOpenSlug(null);
    syncUrl(id, null);
    requestAnimationFrame(() => focusRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const resetFields = () => {
    setActiveField(null);
    setOpenSlug(null);
    syncUrl(null, null);
    requestAnimationFrame(() => document.getElementById("campos")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const openProduct = (slug: string) => {
    setOpenSlug(slug);
    syncUrl(activeField, slug);
  };

  const closeProduct = () => {
    setOpenSlug(null);
    syncUrl(activeField, null);
  };

  const activeProducts = activeField ? productsByField(activeField) : [];
  const activeDef = activeField ? fieldById[activeField] : null;
  const openProductDef = openSlug ? activeProducts.find((p) => p.slug === openSlug) ?? null : null;

  return (
    <>
      <section className="band band--light" id="campos">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2">
              {t("services.fieldsTitleA")}
              <span className="accent">{t("services.fieldsTitleB")}</span>
            </h2>
            <p className="lead">{t("services.fieldsLead")}</p>
          </div>

          {!activeField && (
            <div className="fields-grid">
              {fields.map((f) => {
                const local = (d as any).fields?.[f.id] ?? {};
                const count = productsByField(f.id).length;
                return (
                  <button type="button" key={f.id} className="field-card" onClick={() => selectField(f.id)} aria-label={`${t("services.seeServices")}: ${local.name ?? f.name}`}>
                    <div className="field-media">
                      <Img decoding="async" src={f.image} alt={local.name ?? f.name} loading="lazy" sizes="(max-width: 700px) 100vw, (max-width: 1120px) 50vw, 25vw" />
                      <span className="field-icon"><FieldIcon name={f.icon} size={22} /></span>
                    </div>
                    <div className="field-body">
                      <span className="field-name">{local.name ?? f.name}</span>
                      <span className="field-desc">{local.short ?? f.short}</span>
                      <span className="field-cta">
                        {t("services.seeServices")}
                        <IconArrowRight size={15} />
                      </span>
                      <span className="meta" style={{ marginTop: 10 }}>
                        {count} {count === 1 ? t("nav.solutions_one") : t("nav.solutions_other")}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {activeField && activeDef && (
            <div ref={focusRef} className="services-layout">
              <div className="field-focus">
                <article className="card field-focus-card card--static">
                  <div className="field-focus-media">
                    <Img loading="lazy" decoding="async" src={activeDef.image} alt={(d as any).fields?.[activeField]?.name ?? activeDef.name} sizes="(max-width: 700px) 100vw, 240px" />
                  </div>
                  <div className="field-focus-body">
                    <span className="field-mini-meta">{t("services.selectedField")}</span>
                    <h3 className="field-focus-name">{(d as any).fields?.[activeField]?.name ?? activeDef.name}</h3>
                    <p className="field-focus-desc">{(d as any).fields?.[activeField]?.description ?? activeDef.description}</p>
                    <div className="field-focus-actions">
                      <span className="meta"><IconChevronRight size={14} /> {activeProducts.length} {t("services.solutionsInField")}</span>
                      <button type="button" className="btn btn--ghost" onClick={resetFields}>
                        <IconArrowLeft size={16} />
                        {t("services.backToFields")}
                      </button>
                    </div>
                  </div>
                </article>

                <div className="field-others">
                  {fields.filter((f) => f.id !== activeField).map((f) => (
                    <button key={f.id} type="button" className="field-mini" onClick={() => selectField(f.id)}>
                      <span className="field-mini-icon"><FieldIcon name={f.icon} size={18} /></span>
                      <span>
                        <span className="field-mini-name">{(d as any).fields?.[f.id]?.name ?? f.name}</span>
                        <span className="field-mini-meta">{(d as any).fields?.[f.id]?.short ?? f.short}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="section-head" style={{ marginBottom: 8 }}>
                <h3 className="h3">{(d as any).fields?.[activeField]?.name ?? activeDef.name}</h3>
              </div>

              <div className="products-grid">
                {activeProducts.map((p) => {
                  const local = (d as any).products?.[p.slug] ?? {};
                  return (
                    <article className="card product-card" key={p.slug}>
                      <div className="product-media">
                        <Img decoding="async" src={p.image} alt={p.name} loading="lazy" sizes="(max-width: 700px) 100vw, (max-width: 980px) 50vw, 33vw" />
                        <span className="product-tag">{local.tag ?? p.tag}</span>
                      </div>
                      <div className="product-body">
                        <h4 className="product-name">{p.name}</h4>
                        <p className="product-desc">{local.short ?? p.short}</p>
                        <SpecPlate p={p} />
                        <div className="product-foot">
                          <div>
                            <span className="price-pill-label">{t("services.priceFrom")}</span>
                            <span className="product-price">{priceAnchor(p)}</span>
                          </div>
                          <button type="button" className="btn-details" onClick={() => openProduct(p.slug)}>
                            {t("services.viewDetails")}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="band band--paper" id="transversales">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2">{t("services.heroTitleA")}</h2>
            <p className="lead">{t("services.heroLead")}</p>
          </div>
          <div className="products-grid">
            {services.map((s) => (
              <article className="card card-pad" key={s.name}>
                <h3 className="product-name">{s.name}</h3>
                <p className="product-desc" style={{ marginTop: 8 }}>{s.description}</p>
                <div className="product-foot" style={{ marginTop: 16 }}>
                  <div>
                    <span className="price-pill-label">{t("services.prices")}</span>
                    <span className="product-price">{s.price}</span>
                  </div>
                  <span className="muted" style={{ fontSize: "0.76rem" }}>{s.unit}</span>
                </div>
              </article>
            ))}
          </div>
          <p className="promo-note">{t("services.priceFootnote")}</p>
        </div>
      </section>

      <ProductModal product={openProductDef} onClose={closeProduct} />
    </>
  );
}
