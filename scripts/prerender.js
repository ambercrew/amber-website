// Runs after the client and SSR builds: renders each page to static HTML so
// crawlers and link previews see the full content without running JS, then
// writes robots.txt and sitemap.xml.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = `${root}dist`;
const ssrDist = `${root}dist-ssr`;

const { render, SITE_URL, pages, pageUrl } = await import(`${ssrDist}/entry-server.js`);

const template = await readFile(`${dist}/index.html`, "utf8");

/** Replaces text that must be there, so a change to index.html can't silently leave a page wrong. */
function replace(html, from, to) {
  if (!html.includes(from)) throw new Error(`Missing from dist/index.html: ${from}`);
  return html.replaceAll(from, () => to);
}

const attribute = (text) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;");

for (const [id, page] of Object.entries(pages)) {
  let html = replace(template, '<div id="root"></div>', `<div id="root">${render(id)}</div>`);
  if (id === "notFound") html = replace(html, "index, follow, max-image-preview:large", "noindex");
  if (id !== "home") {
    html = replace(html, attribute(pages.home.title), attribute(page.title));
    html = replace(html, attribute(pages.home.description), attribute(page.description));
    html = replace(html, `rel="canonical" href="${SITE_URL}"`, `rel="canonical" href="${pageUrl(id)}"`);
    html = replace(html, `property="og:url" content="${SITE_URL}"`, `property="og:url" content="${pageUrl(id)}"`);
  }
  await mkdir(`${dist}/${page.path}`, { recursive: true });
  await writeFile(`${dist}/${page.path}${page.file ?? "index.html"}`, html);
}

await writeFile(`${dist}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`);

const lastmod = new Date().toISOString().slice(0, 10);
const listed = Object.keys(pages).filter((id) => id !== "notFound");
const urls = listed.map(
  (id) => `  <url>
    <loc>${pageUrl(id)}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`,
);
await writeFile(
  `${dist}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`,
);

await rm(ssrDist, { recursive: true, force: true });
console.log("Prerendered every page, wrote robots.txt and sitemap.xml");
