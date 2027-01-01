// Retakes the site's screenshots from the real app frontend, running on demo data (mock.js).
//   npm run screenshots                 all of them
//   npm run screenshots -- main cards   only these
// Needs the app's repository with its packages installed (AMBER_DIR, else ../amber) and
// `npx playwright install chromium` once.
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = fileURLToPath(new URL("../..", import.meta.url));
const amberDir = process.env.AMBER_DIR ?? `${root}../amber`;
const port = 1499;
const origin = `http://localhost:${port}`;
const mock = await readFile(new URL("mock.js", import.meta.url), "utf8");

const webPageUrl = new URL("web-page.html", import.meta.url);
const webPage = await readFile(webPageUrl, "utf8");

const article = "/learningAsset/la-forget";
const phone = {
  viewport: { width: 393, height: 800 },
  deviceScaleFactor: 2,
  hasTouch: true,
  isMobile: true,
};

const hideSidebar = async (page) => {
  await page.getByLabel("Toggle left sidebar").click();
  await page.waitForTimeout(600);
};
const expandTree = async (page) => {
  for (const name of ["Learning & memory", "Why we forget", "Reviews spread over days"]) {
    await page.getByRole("treeitem", { name }).first().focus();
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(250);
  }
  await page.evaluate(() => document.activeElement?.blur());
};
const showAnswer = async (page) => {
  await page.keyboard.press("Control+Shift+L");
  await page.waitForTimeout(1500);
  await page.keyboard.press("Space");
};
const select = async (page, text) => {
  const line = await page.evaluate((text) => {
    const walker = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const start = walker.currentNode.data.indexOf(text);
      if (start < 0) continue;
      const range = document.createRange();
      range.setStart(walker.currentNode, start);
      range.setEnd(walker.currentNode, start + text.length);
      // A passage can run over several lines.
      const rects = [...range.getClientRects()], first = rects[0], last = rects.at(-1);
      return {
        from: [first.left + 1, first.top + first.height / 2],
        to: [last.right, last.top + last.height / 2],
      };
    }
  }, text);
  // From its end, so the menu opens above it instead of over it.
  await page.mouse.move(...line.to);
  await page.mouse.down();
  await page.mouse.move(...line.from, { steps: 8 });
  await page.mouse.up();
  // Away from the text, so its scrollbar fades.
  await page.mouse.move(1, 1);
  await page.waitForTimeout(1500);
};

const tutor = {
  path: article,
  cfg: { chat: "tutor", storage: { "aside.open-tab": "ai" } },
  size: [840, 892],
  act: async (page) => {
    await page.getByLabel("Toggle right sidebar").click();
    await page.waitForTimeout(800);
    await page.locator("aside input").first().click();
    await page.getByRole("option", { name: "Why spacing works" }).click();
    await page.waitForTimeout(600);
    await page.evaluate(() => {
      document.activeElement?.blur();
      const heading = [...document.querySelectorAll("main h2")].find((h) => h.textContent === "The spacing effect");
      heading.scrollIntoView();
    });
    await page.mouse.move(250, 500);
    await page.mouse.wheel(0, -28);
  },
};

const writing = {
  path: article,
  cfg: { recall: true, noAi: true, readBlock: 7 },
  act: async (page) => {
    const box = page.getByPlaceholder(/^Click here and the text hides/);
    await box.scrollIntoViewIfNeeded();
    await box.click();
    await page.keyboard.type(
      "Reading a book once is like his list of syllables: most of it fades. Highlighting doesn't fix that, because",
    );
  },
};

const passage = "Reviews spread over days are worth far more than the same number of reviews crammed into one sitting.";

/**
 * One entry per file in src/assets/screenshots, each taken in light and dark. `clip` crops, in CSS
 * pixels; a changed size must be changed where the picture is used too, as width and height there.
 */
const scenes = {
  main: { path: article, size: [1280, 800], act: expandTree },
  // The passage saved here is the one on the card in `cards` and `close-review`.
  extract: {
    path: article,
    cfg: { unsaved: "ex-spacing" },
    size: [1000, 600],
    act: (page) => select(page, passage),
  },
  cards: {
    path: "/extract/ex-spacing",
    size: [1000, 600],
    act: async (page) => {
      await expandTree(page);
      await select(page, "spread over days");
    },
  },
  review: {
    path: article,
    cfg: { extraCards: true },
    size: [1000, 600],
    act: async (page) => {
      await page.getByRole("tab", { name: /^Study queue/ }).click();
      await showAnswer(page);
      await page.mouse.move(1, 1);
      await page.waitForTimeout(1500);
      await page.evaluate(() => document.activeElement?.blur());
    },
  },
  // Close-ups: parts of the app at about the size they're shown on the page.
  // So narrow that the sidebars start hidden.
  // A web page, as it opens once imported.
  "close-page": { path: "/learningAsset/la-tides", cfg: { noAi: true, webPage }, size: [760, 600] },
  "close-extract": {
    path: article,
    cfg: { unsaved: "ex-spacing" },
    size: [680, 520],
    act: (page) => select(page, passage),
  },
  "close-read": { path: article, cfg: { noAi: true, readBlock: 4 }, size: [700, 540] },
  "close-activity": { path: "/", size: [760, 700], clip: { x: 34, y: 401, width: 692, height: 236 } },
  "close-tutor": tutor,
  "close-browser": {
    path: "/browser",
    size: [1200, 640],
    clip: { x: 18, y: 46, width: 1164, height: 382 },
    act: async (page) => {
      await hideSidebar(page);
      for (const name of ["Reviews spread over days", "Reviews [...]", "Forgetting is steepest right after"])
        await page.getByRole("row", { name }).first().getByRole("checkbox").click();
      await page.getByRole("button", { name: "Actions (3)" }).click();
      await page.mouse.move(5, 5);
    },
  },
  "close-review": {
    path: article,
    size: [800, 580],
    act: async (page) => {
      await page.getByRole("tab", { name: /^Study queue/ }).click();
      await showAnswer(page);
      await page.mouse.move(500, 420);
      await page.evaluate(() => document.activeElement?.blur());
    },
  },
  "close-writing": {
    ...writing,
    size: [760, 900],
    clip: { x: 10, y: 86, width: 736, height: 592 },
  },
  "phone-writing": { ...writing, size: [420, 900], clip: { x: 10, y: 330, width: 396, height: 525 } },
  "close-recall": {
    path: article,
    cfg: { recall: true, recalled: true },
    size: [420, 900],
    clip: { x: 50, y: 346, width: 320, height: 415 },
    act: async (page) => {
      await page.getByText("You have the main idea").scrollIntoViewIfNeeded();
    },
  },
  "close-image": {
    path: "/card/card-earth",
    // The page covers the labels itself, for visitors to uncover.
    cfg: { extraCards: true, uncovered: true },
    size: [640, 560],
    clip: { x: 12, y: 60, width: 612, height: 432 },
  },
  "close-math": {
    path: "/card/card-bayes",
    cfg: { extraCards: true },
    size: [480, 640],
    clip: { x: 12, y: 60, width: 456, height: 404 },
  },
  // Shown in place of the close-ups on a phone.
  "phone-stop": {
    path: article,
    cfg: { os: "android", noAi: true, readBlock: 4 },
    context: { ...phone, viewport: { width: 393, height: 520 } },
  },
  "phone-extract": {
    path: article,
    cfg: { os: "android", unsaved: "ex-spacing" },
    context: phone,
    clip: { x: 0, y: 345, width: 393, height: 385 },
    act: (page) => select(page, passage),
  },
  "phone-review": {
    path: article,
    cfg: { os: "android" },
    context: { ...phone, viewport: { width: 393, height: 520 } },
    act: showAnswer,
  },
  "phone-tutor": { ...tutor, clip: { x: 547, y: 153, width: 293, height: 675 } },
  "phone-read": { path: article, cfg: { os: "android" }, context: phone },
  // Shorter, so the whole phone, with its grade buttons, fits its section.
  "phone-study": {
    path: article,
    cfg: { os: "android", extraCards: true },
    context: { ...phone, viewport: { width: 393, height: 700 } },
    act: showAnswer,
  },
};

/** Chromium encodes the WebP itself, so no image tool is needed. */
async function toWebp(page, png) {
  const base64 = await page.evaluate(async (data) => {
    const image = new Image();
    image.src = `data:image/png;base64,${data}`;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    canvas.getContext("2d").drawImage(image, 0, 0);
    return canvas.toDataURL("image/webp", 0.86).split(",")[1];
  }, png.toString("base64"));
  return Buffer.from(base64, "base64");
}

async function capture(browser, name, scene, dark) {
  const file = `${name}${dark ? "-dark" : ""}`;
  const context = await browser.newContext({
    deviceScaleFactor: 2,
    locale: "en-US",
    colorScheme: dark ? "dark" : "light",
    ...(scene.size && { viewport: { width: scene.size[0], height: scene.size[1] } }),
    ...scene.context,
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15_000);
  page.on("pageerror", (error) => console.warn(`${file}: ${error.message}`));
  // The React devtools script the app's dev server asks for.
  await page.route("http://localhost:8097/**", (route) => route.abort());
  await page.addInitScript(`window.__SHOT__ = ${JSON.stringify({ ...scene.cfg, dark })};\n${mock}`);
  await page.goto(scene.url ?? origin + scene.path);
  await page.locator("header").first().waitFor();
  await page.waitForTimeout(1500);
  await scene.act?.(page);
  await page.waitForTimeout(700);
  const png = await page.screenshot({ clip: scene.clip });
  await writeFile(`${root}src/assets/screenshots/${file}.webp`, await toWebp(page, png));
  const missing = await page.evaluate(() => [...(window.__MISSING__ ?? [])]);
  const unanswered = missing.filter((command) => command !== "set_system_chrome_theme");
  if (unanswered.length) console.warn(`${file}: mock.js doesn't answer ${unanswered.join(", ")}`);
  await context.close();
  console.log(`${file}.webp`);
}

const names = process.argv.slice(2);
const unknown = names.filter((name) => !(name in scenes));
if (unknown.length) throw new Error(`No such screenshot: ${unknown.join(", ")}`);
if (!existsSync(`${amberDir}/node_modules/vite`))
  throw new Error(`No app with its packages installed in ${amberDir}; set AMBER_DIR`);

const server = spawn(
  process.execPath,
  ["node_modules/vite/bin/vite.js", "--port", String(port), "--strictPort"],
  { cwd: amberDir, stdio: ["ignore", "ignore", "inherit"] },
);
let browser;
try {
  browser = await chromium.launch();
  // The first load compiles the whole app, so do it once before the scenes share the server.
  const warmUp = await browser.newPage();
  await warmUp.addInitScript(mock);
  for (let attempt = 0; ; attempt++) {
    try {
      await warmUp.goto(origin, { timeout: 45_000 });
      break;
    } catch (error) {
      if (attempt === 20 || server.exitCode !== null) throw error;
      await warmUp.waitForTimeout(500);
    }
  }
  await warmUp.close();

  const queue = Object.entries(scenes)
    .filter(([name]) => !names.length || names.includes(name))
    .flatMap(([name, scene]) => (scene.url ? [false] : [false, true]).map((dark) => [name, scene, dark]));
  const work = async () => {
    for (let job; (job = queue.shift()); ) await capture(browser, ...job);
  };
  await Promise.all([work(), work(), work(), work()]);
} finally {
  await browser?.close();
  server.kill();
}
