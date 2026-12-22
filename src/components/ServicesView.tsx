"use client";
import dynamic from "next/dynamic";
import Img from "./Img";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { fields, fieldById, productsByField, priceAnchor, services } from "../data/catalog";
import type { FieldId, Product } from "../data/catalog";
import { FieldIcon, IconArrowLeft, IconArrowRight, IconChevronRight } from "./Icons";
import { useI18n } from "../i18n/I18nProvider";

// Product detail is only fetched when a visitor opens a product.
const ProductModal = dynamic(() => import("./ProductModal"), { ssr: false });

const isFieldId = (v: string | null): v is FieldId =>
  v === "ciberseguridad" || v === "empresarial" || v === "arte" || v === "sociedad";

function SpecPlate({ p }: { p: Product }) {
  const { t } = useI18n();
  return (
    <div className="product-hw">
      <span className="product-hw-label">{t("services.hardware")}</span>
      <span className="product-hw-value">
        vCPU: {p.hardware.vcpu} | RAM: {p.hardware.ram} | Disco: {p.hardware.disco} | GPU: {p.hardware.gpu}
      </span>
      {p.hardware.nota && <div className="detail-note spec-note">{p.hardware.nota}</div>}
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
                  <button
                    type="button"
                    key={f.id}
                    className="field-card"
                    onClick={() => selectField(f.id)}
                    aria-label={`${t("services.seeServices")}: ${local.name ?? f.name}`}
                  >
                    <div className="field-media">
                      <Img
                        decoding="async"
                        src={f.image}
                        alt={local.name ?? f.name}
                        loading="lazy"
                        sizes="(max-width: 700px) 100vw, (max-width: 1120px) 50vw, 25vw"
                      />
                      <span className="field-icon">
                        <FieldIcon name={f.icon} size={22} />
                      </span>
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
                    <Img
                      loading="lazy"
                      decoding="async"
                      src={activeDef.image}
                      alt={(d as any).fields?.[activeField]?.name ?? activeDef.name}
                      sizes="(max-width: 700px) 100vw, 240px"
                    />
                  </div>
                  <div className="field-focus-body">
                    <span className="field-mini-meta">{t("services.selectedField")}</span>
                    <h3 className="field-focus-name">{(d as any).fields?.[activeField]?.name ?? activeDef.name}</h3>
                    <p className="field-focus-desc">
                      {(d as any).fields?.[activeField]?.description ?? activeDef.description}
                    </p>
                    <div className="field-focus-actions">
                      <span className="meta">
                        <IconChevronRight size={14} /> {activeProducts.length} {t("services.solutionsInField")}
                      </span>
                      <button type="button" className="btn btn--ghost" onClick={resetFields}>
                        <IconArrowLeft size={16} />
                        {t("services.backToFields")}
                      </button>
                    </div>
                  </div>
                </article>

                <div className="field-others">
                  {fields
                    .filter((f) => f.id !== activeField)
                    .map((f) => (
                      <button key={f.id} type="button" className="field-mini" onClick={() => selectField(f.id)}>
                        <span className="field-mini-icon">
                          <FieldIcon name={f.icon} size={18} />
                        </span>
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
                        <Img
                          decoding="async"
                          src={p.image}
                          alt={p.name}
                          loading="lazy"
                          sizes="(max-width: 700px) 100vw, (max-width: 980px) 50vw, (max-width: 1120px) 33vw, 25vw"
                        />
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
                          <button
                            type="button"
                            className="btn-details"
                            onClick={() => openProduct(p.slug)}
                            onPointerEnter={() => void ProductModal.preload()}
                            onFocus={() => void ProductModal.preload()}
                          >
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
            {services.map((s, i) => {
              const local = (d as any).servicesList?.[i] ?? {};
              return (
                <article className="card service-card" key={s.name}>
                  <h3 className="product-name">{local.name ?? s.name}</h3>
                  <p className="product-desc">{local.description ?? s.description}</p>
                  <div className="product-foot">
                    <div>
                      <span className="price-pill-label">{t("services.prices")}</span>
                      <span className="product-price">{local.price ?? s.price}</span>
                    </div>
                    <span className="service-unit">{local.unit ?? s.unit}</span>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="promo-note">{t("services.priceFootnote")}</p>
        </div>
      </section>

      {openProductDef && <ProductModal product={openProductDef} onClose={closeProduct} />}
    </>
  );
}
