"use client";
import { useCallback, useMemo, useState } from "react";
import Img from "./Img";
import { fieldById } from "../data/catalog";
import type { Product } from "../data/catalog";
import { IconArrowLeft, IconArrowRight, IconBolt, IconCheck, IconClose, IconCpu, IconTag } from "./Icons";
import { useI18n } from "../i18n/I18nProvider";
import { useModal } from "../hooks/useModal";

function Carousel({ images }: { images: { src: string; caption: string }[] }) {
  const { t } = useI18n();
  const [i, setI] = useState(0);
  const count = images.length;
  const go = useCallback((dir: number) => setI((cur) => (cur + dir + count) % count), [count]);

  return (
    <div className="detail-media">
      {images.map((img, idx) => (
        <Img
          decoding="async"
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

export default function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const { t, d } = useI18n();
  const panelRef = useModal(true, onClose);

  const local = (d as any).products?.[product.slug] ?? {};
  const images = useMemo(() => {
    const f = fieldById[product.field];
    return [
      { src: product.image, caption: product.name },
      { src: f.image, caption: t("services.carousel1") },
      {
        src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=80",
        caption: t("services.carousel2"),
      },
    ];
  }, [product, t]);

  return (
    <div className="modal-shell">
      <div className="modal-backdrop" onClick={onClose} />
      <div
        className="modal-panel detail-modal"
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        tabIndex={-1}
        ref={panelRef}
      >
        <div className="modal-head">
          <div>
            <span className="detail-kicker">{local.tag ?? product.tag}</span>
            <h2 className="modal-title detail-title">{product.name}</h2>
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
                <span className="detail-label">
                  <IconBolt size={13} />
                  {t("services.description")}
                </span>
                <p className="detail-desc">{local.description ?? product.description}</p>
              </section>

              <section className="detail-block">
                <span className="detail-label">{t("services.idealFor")}</span>
                <p className="detail-desc">{local.idealFor ?? product.idealFor}</p>
              </section>

              <section className="detail-block">
                <span className="detail-label">
                  <IconCheck size={13} />
                  {t("services.includes")}
                </span>
                <ul className="detail-list">
                  {(local.includes ?? product.includes).map((item: string) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="detail-block">
                <span className="detail-label">
                  <IconCpu size={13} />
                  {t("services.hardware")}
                </span>
                <div className="detail-hw">
                  <div>
                    <strong>vCPU:</strong> {product.hardware.vcpu}
                  </div>
                  <div>
                    <strong>RAM:</strong> {product.hardware.ram}
                  </div>
                  <div>
                    <strong>Disco:</strong> {product.hardware.disco}
                  </div>
                  <div>
                    <strong>GPU:</strong> {product.hardware.gpu}
                  </div>
                  {product.hardware.nota && <div className="detail-hw-note">{product.hardware.nota}</div>}
                </div>
              </section>

              <section className="detail-block">
                <span className="detail-label">
                  <IconTag size={13} />
                  {t("services.prices")}
                </span>
                <div className="detail-prices">
                  {product.prices.map((row) => (
                    <div className="price-pill" key={row.concepto}>
                      <span className="price-pill-label">{row.concepto}</span>
                      <span className="price-pill-value">{row.valor}</span>
                      {row.nota && <span className="price-pill-label price-pill-note">{row.nota}</span>}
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
