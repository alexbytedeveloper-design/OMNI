"use client";
import type { CSSProperties } from "react";
import Img from "./Img";
import { useI18n } from "../i18n/I18nProvider";
import { partners } from "../data/partners";

type LoopItem = { name?: string; role?: string };

/**
 * Infinite partner logo marquee.
 * - Shows only the partner logo (icon) on screen; the partner name stays as the
 *   image alt text so assistive tech still announces who each logo belongs to.
 * - The list is rendered twice; the second copy is hidden from assistive tech
 *   and the track translates by -50% for a seamless loop (no JS timers).
 * - Pauses on hover and keyboard focus.
 * - `prefers-reduced-motion` stops the animation and hides the duplicate copy.
 */
export default function PartnerMarquee() {
  const { t, tl } = useI18n();
  const labels = tl<LoopItem>("home.partnersLoop");
  const items = partners
    .map((partner, i) => ({
      ...partner,
      name: labels[i]?.name ?? "",
      role: labels[i]?.role ?? "",
    }))
    .filter((p) => p.name);

  if (items.length === 0) return null;

  const style = { "--marquee-duration": `${Math.max(18, items.length * 3)}s` } as CSSProperties;

  return (
    <section className="partners-band" aria-labelledby="partners-marquee-label">
      <div className="wrap">
        <div className="partners-head">
          <p className="partners-label" id="partners-marquee-label">
            {t("home.partnersLabel")}
          </p>
          <p className="partners-note">{t("home.partnersNote")}</p>
        </div>
      </div>

      <div className="marquee" role="group" aria-label={t("home.partnersLabel")} tabIndex={0}>
        <div className="marquee-track" style={style}>
          {[0, 1].map((copy) => (
            <ul
              className="marquee-group"
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              data-marquee-copy={copy}
            >
              {items.map((item) => (
                <li className="partner-pill" key={`${copy}-${item.id}`}>
                  <Img
                    className="partner-pill-logo"
                    src={item.logoSrc}
                    alt={item.name}
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
