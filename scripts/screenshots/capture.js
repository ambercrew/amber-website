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
      const { left, right, top, height } = range.getBoundingClientRect();
      return { left: left + 1, right, y: top + height / 2 };
    }
  }, text);
  await page.mouse.move(line.left, line.y);
  await page.mouse.down();
  await page.mouse.move(line.right, line.y, { steps: 8 });
  await page.mouse.up();
};

const chat = (name) => ({
  path: article,
  cfg: { chat: name, storage: { "aside.open-tab": "ai" } },
  size: [900, 760],
  act: async (page) => {
    await hideSidebar(page);
    await page.getByLabel("Toggle right sidebar").click();
    await page.waitForTimeout(800);
    await page.locator("aside input").first().click();
    await page.getByRole("option", { name: "Why spacing works" }).click();
    await page.waitForTimeout(600);
    await page.evaluate(() => document.activeElement?.blur());
  },
});

/**
 * One entry per file in src/assets/screenshots, each taken in light and dark. `clip` crops, in CSS
 * pixels; a changed size must be changed where the picture is used too, as width and height there.
 */
const scenes = {
  main: { path: article, size: [1280, 800], act: expandTree },
  import: {
    path: "/folder/f-learn",
    size: [860, 640],
    act: async (page) => {
      await page.keyboard.press("Control+Shift+N");
      const input = page.getByLabel("Link or content");
      await input.fill("https://example.com/why-we-forget");
      await input.press("Enter");
      await page.locator("input[type=file]").first().setInputFiles([
        { name: "How We Learn.epub", mimeType: "application/epub+zip", buffer: Buffer.alloc(1) },
        { name: "Spacing effects, a review.pdf", mimeType: "application/pdf", buffer: Buffer.alloc(1) },
      ]);
      await page.waitForTimeout(500);
      await page.mouse.move(5, 5);
      await page.evaluate(() => document.activeElement?.blur());
    },
  },
  read: {
    path: article,
    cfg: { recall: true, noAi: true, readBlock: 4, storage: { "aside.open-tab": "tableOfContents" } },
    size: [1040, 760],
    act: async (page) => {
      await hideSidebar(page);
      await page.getByLabel("Toggle right sidebar").click();
      await page.waitForTimeout(800);
      await page.getByRole("button", { name: "Expand all" }).click();
      await page.mouse.move(400, 300);
      await page.evaluate(() => document.activeElement?.blur());
    },
  },
  extract: {
    path: article,
    size: [780, 1000],
    clip: { x: 1, y: 310, width: 768, height: 555 },
    act: async (page) => {
      await hideSidebar(page);
      await select(page, "The best moment to review is just before you would forget");
    },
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
    size: [1000, 600],
    act: async (page) => {
      await page.getByRole("tab", { name: /^Priority queue/ }).click();
      await showAnswer(page);
      await page.mouse.move(700, 420);
      await page.evaluate(() => document.activeElement?.blur());
    },
  },
  // Close-ups: parts of the app at about the size they're shown on the page.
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
  "close-ask": { ...chat("ask"), clip: { x: 584, y: 153, width: 312, height: 400 } },
  "close-draft": { ...chat("card"), clip: { x: 584, y: 153, width: 312, height: 400 } },
  "close-cards": {
    path: "/extract/ex-spacing",
    size: [640, 480],
    clip: { x: 12, y: 60, width: 616, height: 330 },
    act: (page) => select(page, "crammed into one sitting"),
  },
  "close-review": {
    path: article,
    size: [800, 580],
    act: async (page) => {
      await page.getByRole("tab", { name: /^Priority queue/ }).click();
      await showAnswer(page);
      await page.mouse.move(500, 420);
      await page.evaluate(() => document.activeElement?.blur());
    },
  },
  "close-writing": {
    path: article,
    cfg: { recall: true, noAi: true, readBlock: 7 },
    size: [760, 900],
    clip: { x: 10, y: 86, width: 736, height: 592 },
    act: async (page) => {
      const box = page.getByPlaceholder(/^Click here and the text hides/);
      await box.scrollIntoViewIfNeeded();
      await box.click();
      await page.keyboard.type(
        "Reading a book once is like his list of syllables: most of it fades. Highlighting doesn't fix that, because",
      );
    },
  },
  "close-recall": {
    path: article,
    cfg: { recall: true, recalled: true },
    size: [420, 900],
    clip: { x: 44, y: 341, width: 332, height: 426 },
    act: async (page) => {
      await page.getByText("You have the main idea").scrollIntoViewIfNeeded();
    },
  },
  "close-image": {
    path: "/card/card-earth",
    cfg: { extraCards: true },
    size: [640, 560],
    clip: { x: 12, y: 60, width: 612, height: 432 },
  },
  "close-math": {
    path: "/card/card-bayes",
    cfg: { extraCards: true },
    size: [600, 640],
    clip: { x: 12, y: 60, width: 572, height: 404 },
  },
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
    locale: "en-GB",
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
  await page.goto(origin + scene.path);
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
    .flatMap(([name, scene]) => [false, true].map((dark) => [name, scene, dark]));
  const work = async () => {
    for (let job; (job = queue.shift()); ) await capture(browser, ...job);
  };
  await Promise.all([work(), work(), work(), work()]);
} finally {
  await browser?.close();
  server.kill();
}
