"use client";
import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { useI18n } from "../i18n/I18nProvider";
import { localizeHref } from "../i18n/routes";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & LinkProps & { children?: ReactNode };

/**
 * Next.js Link that rewrites canonical Spanish paths (`/servicios`, `/nosotros`…)
 * to the equivalent URL in the active language, preserving query and hash.
 */
export default function LocalizedLink({ href, children, ...rest }: Props) {
  const { lang } = useI18n();
  const target = typeof href === "string" ? localizeHref(lang, href) : href;
  return (
    <Link href={target} {...rest}>
      {children}
    </Link>
  );
}
