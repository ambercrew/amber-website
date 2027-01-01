# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

The website of [Amber](https://github.com/ambercrew/amber), a free, open-source incremental reading app: a landing page and a privacy policy. React 19, Mantine 9 and Vite, prerendered to static HTML and served by GitHub Pages at amberapp.dev.

**Pushing `main` publishes the site** (`.github/workflows/deploy.yml` builds it and pushes `dist` to the `release` branch), so push only when asked to.

What the site says about the app must be true of the app. Its repository, usually beside this one in `../amber`, has the `amber-website` skill (`.claude/skills/amber-website/SKILL.md`): read it before changing texts, screenshots, downloads or the privacy policy, as it covers what to keep in step with the app's README and store metadata.

## Commands

```bash
npm run dev            # Dev server
npm run build          # Type check, client and SSR builds, then prerendering into dist/
npm run preview        # Serves dist/, the only way to see prerendering and hydration
npm run screenshots    # Retakes the app's screenshots (-- main cards for only some)
```

`dev` and `build` ask GitHub for the app's latest release, so they need the network; set `GITHUB_TOKEN` if GitHub rate limits you. There are no tests: after a change, run the build and look at the page with `npm run preview`, in light and dark, at phone and desktop widths.

## Structure

- `src/App.tsx` — the sections of the landing page, in order; `src/components/` holds one file per section, most wrapped in `Section`
- `src/components/Steps.tsx` — the page's main part: the five steps from importing to reviewing, each showing the features used in it. The sentence saved in Extract is the one on the cards after it, so change them together. What fits no step is a tile in `More.tsx`
- `src/pages.ts` — the site's pages. To add one, add it here with its path, handle it in `pageAt` and `App`; `scripts/prerender.js` then writes its HTML, title, canonical URL and sitemap entry. The home page's title and description are also in `index.html`, and the build fails if the two differ
- `src/release.ts`, `src/platforms.ts`, `src/DownloadProvider.tsx` — downloads (below)
- `src/theme.ts` — the app's own theme, copied from its `src/theme.ts`, but for a darker `amber-filled`, so white text on buttons is readable
- `scripts/screenshots/` — `capture.js` runs the app's real frontend from `AMBER_DIR` (default `../amber`) on the demo library in `mock.js`. Needs `npx playwright install chromium` once

## Downloads

The latest release is looked up at build time (`vite.config.ts`, as `__RELEASE__`), so links work at once and without JavaScript, and again in the browser, so a new release shows up without a deploy. `assetPatterns` finds each file by how its name ends; a file it doesn't find is left out of the page. `detectDevice` picks the platform and format to suggest. Only Chromium tells a Mac's chip, so other browsers get Apple silicon with a link to the Intel file.

## Conventions

- **Prerendered pages must match the first render in the browser.** Anything that depends on the visitor (device, storage, time) is read in an effect, as `DownloadProvider` does, never while rendering.
- **Dark mode follows the system setting**; there's no switch. Colours Mantine doesn't swap itself are variables in `src/global.css` (`--line`, `--accent`, `--tint`…): use those rather than `gray-*` or `amber-*` shades, whose dark values don't fit. The script in `index.html` sets the scheme before the first paint.
- Show the app with `Screenshot`, giving it the light and dark files, and a `phone` picture when the other can't be read on one; the browser downloads only the one it needs. `width` and `height` must match the file, or the page shifts while loading.
- Use Mantine components and props first, then a CSS module next to the component. Icons come from `@phosphor-icons/react`; brand marks it lacks or draws badly are in `src/components/icons/`, from simple-icons.
- **No requests to other companies** beyond GitHub's API: fonts are bundled, and there are no analytics or embeds. The privacy policy says so; change it first if that ever has to change.
- Links to a section start with `/#`, so they work from the privacy page too.
- Keep comments to one or two lines, saying why.
- American spelling, plain words, no claims you haven't checked in the app's code.
