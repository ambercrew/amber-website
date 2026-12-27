import { SITE_URL } from "./constants.ts";

export type PageId = "home" | "privacy" | "notFound";

type Page = { path: string; file?: string; title: string; description: string };

/** Every page of the site. Each is written to its own HTML file by scripts/prerender.js. */
export const pages: Record<PageId, Page> = {
  // The title and description are also in index.html, for link previews and the dev server.
  home: {
    path: "",
    title: "Amber: Remember What You Read | Free Incremental Reading App",
    description:
      "Turn books, articles and PDFs into knowledge you keep. Amber is a free, open-source incremental reading app that shows you what to read and review next.",
  },
  privacy: {
    path: "privacy/",
    title: "Privacy Policy | Amber",
    description: "What data Amber stores, why, for how long, and the choices you have.",
  },
  // GitHub Pages answers any address it has no file for with 404.html.
  notFound: {
    path: "",
    file: "404.html",
    title: "Page Not Found | Amber",
    description: "This page doesn't exist.",
  },
};

export const pageUrl = (page: PageId) => SITE_URL + pages[page].path;

export function pageAt(pathname: string): PageId {
  const path = pathname.replace(/^\/|(index\.html|\/)$/g, "");
  if (path === "") return "home";
  return path === "privacy" ? "privacy" : "notFound";
}
