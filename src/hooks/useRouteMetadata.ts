import { useEffect } from "react";
import { SITE_URL } from "../config/site";
import {
  APPOINTMENTS_META,
  CALCULATOR_META,
  HOME_META,
  OTHER_META,
  PROJECTS_META,
  type PageMeta,
} from "../config/publicPages";
import { SERVICES, SERVICES_INDEX, SERVICES_INDEX_PATH, servicePath } from "../config/services";
import { LOCATIONS } from "../config/locations";
import { SERVICE_LOCATIONS } from "../config/serviceLocations";
import { ABOUT_META } from "../config/about";
import { PROJECTS_CATALOG, projectPath } from "../config/projects";

type Meta = Pick<PageMeta, "path" | "title" | "description">;

const pages: Meta[] = [
  HOME_META,
  APPOINTMENTS_META,
  PROJECTS_META,
  CALCULATOR_META,
  ...OTHER_META,
  { path: SERVICES_INDEX_PATH, title: SERVICES_INDEX.title, description: SERVICES_INDEX.description },
  ...SERVICES.map((s) => ({ path: servicePath(s.slug), title: s.title, description: s.description })),
  ...LOCATIONS.map((page) => ({ path: page.path, title: page.title, description: page.description })),
  ...SERVICE_LOCATIONS.map((page) => ({ path: page.path, title: page.title, description: page.description })),
  ABOUT_META,
  ...PROJECTS_CATALOG.filter((project) => project.hasDetailPage).map((project) => ({
    path: projectPath(project.slug),
    title: project.pageTitle || project.title,
    description: project.pageDescription || project.summary,
  })),
];

function upsert(selector: string, tag: "meta" | "link", key: string, keyValue: string, attr: string, value: string) {
  let els = Array.from(document.head.querySelectorAll(selector));
  if (els.length === 0) {
    const el = document.createElement(tag);
    el.setAttribute(key, keyValue);
    document.head.appendChild(el);
    els = [el];
  }
  els[0].setAttribute(attr, value);
  els.slice(1).forEach((el) => el.remove());
}

export function applyRouteMetadata(pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const meta = pages.find((p) => p.path === path);
  if (!meta) {
    // Never let an unlisted route claim that it is the homepage.
    document.head.querySelectorAll('link[rel="canonical"]').forEach((el) => el.remove());
    document.head.querySelectorAll('meta[property="og:url"]').forEach((el) => el.remove());
    return;
  }

  const url = SITE_URL + meta.path;
  document.title = meta.title;
  upsert('link[rel="canonical"]', "link", "rel", "canonical", "href", url);
  const set = (key: "name" | "property", name: string, value: string) =>
    upsert('meta[' + key + '="' + name + '"]', "meta", key, name, "content", value);
  set("name", "description", meta.description);
  set("property", "og:title", meta.title);
  set("property", "og:description",
    meta.description);
  set("property", "og:url", url);
  set("name", "twitter:title", meta.title);
  set("name", "twitter:description", meta.description);
}

/** Keeps head metadata aligned with the current path in both development and production. */
export function useRouteMetadata() {
  useEffect(() => {
    const sync = () => applyRouteMetadata(window.location.pathname);
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
}
