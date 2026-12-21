import type { ReactNode } from "react";
import type { Lang } from "../i18n/config";
import { HTML_LANG } from "../i18n/config";
import { getDictionary } from "../i18n/getDictionary";
import { I18nProvider } from "../i18n/I18nProvider";
import { globalNodes, jsonLdGraph } from "../lib/seo";
import JsonLd from "./JsonLd";
import SiteShell from "./SiteShell";

/**
 * Shared document for every public language tree.
 * The dictionary is resolved on the server so the first paint matches the URL language.
 */
export default function RootDocument({ lang, children }: { lang: Lang; children: ReactNode }) {
  const dict = getDictionary(lang);
  return (
    <html lang={HTML_LANG[lang]}>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <JsonLd data={jsonLdGraph(globalNodes(lang))} />
      </head>
      <body>
        <I18nProvider lang={lang} dict={dict}>
          <SiteShell>{children}</SiteShell>
        </I18nProvider>
      </body>
    </html>
  );
}
