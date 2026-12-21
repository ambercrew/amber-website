import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { SITE_URL } from "./src/constants.ts";
import { fetchLatestRelease } from "./src/release.ts";

// Fills in index.html: %SITE_URL%, since canonical, Open Graph and structured data
// URLs must be absolute, and the app's %VERSION%.
function placeholders(version: string): Plugin {
  return {
    name: "placeholders",
    transformIndexHtml: {
      order: "pre",
      handler: (html) =>
        html.replaceAll("%SITE_URL%", SITE_URL).replaceAll("%VERSION%", version),
    },
  };
}

export default defineConfig(async ({ isPreview }) => {
  // The preview serves what was built, which already has the release in it.
  if (isPreview) return {};

  // Built into the page so downloads work at once and without JavaScript; the
  // browser then checks for a newer release (see src/DownloadProvider.tsx).
  const release = await fetchLatestRelease(process.env.GITHUB_TOKEN);

  return {
    // Served from the root of amberapp.dev (see public/CNAME).
    base: "/",
    plugins: [react(), placeholders(release.version)],
    define: { __RELEASE__: JSON.stringify(release) },
  };
});
