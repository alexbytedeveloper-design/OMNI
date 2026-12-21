import type { ComponentType } from "react";
import JsonLd from "../components/JsonLd";
import type { Lang } from "../i18n/config";
import type { RouteKey } from "../i18n/routes";
import AboutView from "../views/AboutView";
import ContactView from "../views/ContactView";
import FaqView from "../views/FaqView";
import HomeView from "../views/HomeView";
import LoginView from "../views/LoginView";
import NewsView from "../views/NewsView";
import PromosView from "../views/PromosView";
import ServicesPageView from "../views/ServicesPageView";
import { jsonLdGraph, routeJsonLd } from "./seo";

const VIEWS: Record<RouteKey, ComponentType> = {
  home: HomeView,
  about: AboutView,
  services: ServicesPageView,
  contact: ContactView,
  news: NewsView,
  promos: PromosView,
  faq: FaqView,
  login: LoginView,
};

/** Renders one localized route: page-level JSON-LD plus the matching view. */
export function RoutePage({ lang, routeKey }: { lang: Lang; routeKey: RouteKey }) {
  const nodes = routeJsonLd(lang, routeKey);
  const View = VIEWS[routeKey];
  return (
    <>
      {nodes.length > 0 && <JsonLd data={jsonLdGraph(nodes)} />}
      <View />
    </>
  );
}
