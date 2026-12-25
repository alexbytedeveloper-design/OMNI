"use client";
import Img from "./Img";
import { useI18n } from "../i18n/I18nProvider";
import { partners } from "../data/partners";

type LoopItem = { name?: string; role?: string };

/**
 * How many times the partner list repeats inside each half of the track.
 * Five repeats of six logos (30 items, ~3120px at desktop spacing) guarantee
 * each group is wider than any common viewport, so the loop never shows a gap.
 */
const REPEATS = 5;

/**
 * Infinite partner logo marquee.
 * - Shows only the partner logo (icon) on screen; the partner name stays as the
 *   image alt text on the first repeat so assistive tech still announces who
 *   each logo belongs to.
 * - The group is repeated twice; the second copy is hidden from assistive tech
 *   and the track translates by -50% for a seamless loop (no JS timers).
 * - Pauses on hover and keyboard focus.
 * - `prefers-reduced-motion` stops the animation and hides every duplicate so
 *   only the six unique logos remain, wrapped in place.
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
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul
              className="marquee-group"
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              data-marquee-copy={copy}
            >
              {Array.from({ length: REPEATS }, (_, repeat) =>
                items.map((item, i) => {
                  const isPrimary = copy === 0 && repeat === 0;
                  const key = `${copy}-${repeat}-${item.id}`;
                  return (
                    <li
                      className={`partner-pill ${isPrimary ? "" : "partner-pill--dup"}`.trim()}
                      key={key}
                      aria-hidden={isPrimary ? undefined : true}
                      data-marquee-dup={isPrimary ? undefined : "true"}
                    >
                      <Img
                        className="partner-pill-logo"
                        src={item.logoSrc}
                        alt={isPrimary ? item.name : ""}
                        width={48}
                        height={48}
                        loading="eager"
                        decoding="async"
                      />
                    </li>
                  );
                })
              )}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
