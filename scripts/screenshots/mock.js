// Runs in the page before the app: stands in for the Rust backend with a demo library, so no real
// library or account is ever opened. `H` answers the app's commands by name; one that's missing
// is printed by capture.js.
(() => {
const cfg = window.__SHOT__ || {};
const DAY = 864e5;
// The clock runs from the last November 12, so Home's year of activity is nearly full whenever this is run.
const RealDate = Date, start = new RealDate(new RealDate().getFullYear(), 10, 12, 14);
if (start > new RealDate()) start.setFullYear(start.getFullYear() - 1);
const shift = start - RealDate.now();
window.Date = class extends RealDate {
 constructor(...args) { if (args.length) super(...args); else super(RealDate.now() + shift); }
 static now() { return RealDate.now() + shift; }
};
const now = Date.now();
const iso = d => new Date(now + d * DAY).toISOString();
const la = id => ({ type: "learningAsset", id }), ex = id => ({ type: "extract", id }),
  card = id => ({ type: "card", id }), folder = id => ({ type: "folder", id });
// `cfg.unsaved` is a passage not extracted yet, close to the top as the figure is left out.
const hl = (id, t) => cfg.unsaved === id ? t : `<mark data-highlight-id="${id}" data-highlight-color="yellow">${t}</mark>`;

const curve = (() => {
  const W = 1360, H = 520, x0 = 90, y0 = 440, w = 1200, h = 370;
  const seg = (a, b, k) => { let p = ""; for (let i = 0; i <= 40; i++) { const t = a + (b - a) * i / 40; p += `${i ? "L" : "M"}${(x0 + w * t).toFixed(1)} ${(y0 - h * Math.exp(-(t - a) * k)).toFixed(1)} `; } return p; };
  const r = [[0, .1, 6], [.1, .3, 2.6], [.3, .62, 1.25], [.62, 1, .6]];
  const text = (x, y, s, a = "start", c = "#736c5e") => `<text x="${x}" y="${y}" font-family="Noto Sans, sans-serif" font-size="24" fill="${c}" text-anchor="${a}">${s}</text>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" rx="14" fill="#fbf8f1"/>
<path d="M${x0} 50V${y0}H${x0 + w}" fill="none" stroke="#c9c1b1" stroke-width="2.5"/>
<path d="${seg(0, 1, 3.6)}" fill="none" stroke="#b9b1a1" stroke-width="4" stroke-dasharray="4 11" stroke-linecap="round"/>
${r.map(([a, b, k]) => `<path d="${seg(a, b, k)}" fill="none" stroke="#cd7f05" stroke-width="6" stroke-linecap="round"/>`).join("")}
${r.slice(1).map(([a, , k], i) => `<path d="M${x0 + w * a} ${y0 - h}V${y0}" stroke="#e89b0c" stroke-opacity=".4" stroke-width="2"/><circle cx="${x0 + w * a}" cy="${y0 - h}" r="10" fill="#cd7f05"/>${text(x0 + w * a, 42, "Review " + (i + 1), "middle", "#874d0d")}`).join("")}
${text(x0 + w, 482, "Time", "end")}${text(x0 + w - 4, 410, "Without review", "end")}${text(x0 + w - 4, 210, "With spaced review", "end", "#874d0d")}
<text transform="translate(58 250) rotate(-90)" font-family="Noto Sans, sans-serif" font-size="24" fill="#736c5e" text-anchor="middle">Recall</text></svg>`;
  const swap = { "#fbf8f1": "#2b2721", "#c9c1b1": "#6b6156", "#b9b1a1": "#8a8172", "#736c5e": "#bfbbb6", "#874d0d": "#f2b32e", "#cd7f05": "#e89b0c" };
  return "data:image/svg+xml;base64," + btoa(cfg.dark ? svg.replace(/#[0-9a-f]{6}/g, c => swap[c] || c) : svg);
})();

const earth = (() => {
  const [bg, ink, crust, mantle, outer, inner] = cfg.dark ? ["#2b2721", "#d8d3c8", "#7a5a34", "#a8551c", "#d98a12", "#f5cb5f"] : ["#fbf8f1", "#4c463b", "#8a6a43", "#c8702c", "#eda12a", "#fbdf8e"];
  const cx = 300, cy = 250, ring = (r, fill) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
  const label = (r, y, name) => `<path d="M${cx + r} ${y}H590" stroke="${ink}" stroke-width="2"/><circle cx="${cx + r}" cy="${y}" r="5" fill="${ink}"/><text x="606" y="${y + 9}" font-family="Noto Sans, sans-serif" font-size="26" fill="${ink}">${name}</text>`;
  return "data:image/svg+xml;base64," + btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500"><rect width="800" height="500" fill="${bg}"/>${ring(215, crust)}${ring(200, mantle)}${ring(120, outer)}${ring(52, inner)}${label(93, 65, "Crust")}${label(110, 140, "Mantle")}${label(80, 215, "Outer core")}${label(10, 290, "Inner core")}</svg>`);
})();
const mask = (id, y) => ({ kind: "rect", id, x: .745, y: (y - 26) / 500, width: .215, height: .104, rotation: 0, fill: "#f5cb5f", groupId: null });
const occlusion = { id: "occ-1", name: "Layers of the Earth", imageAssetId: "earth", imageWidth: 800, imageHeight: 500, mode: "hideAllGuessOne", shapes: [mask("crust", 65), mask("mantle", 140), mask("outer", 215), mask("inner", 290)].filter(() => !cfg.uncovered) };
const occlusionText = () => JSON.stringify({ root: { type: "root", version: 1, direction: null, format: "", indent: 0, children: [{ type: "paragraph", version: 1, direction: null, format: "", indent: 0, textFormat: 0, textStyle: "", children: [{ type: "image", version: 1, src: earth, altText: "The layers of the Earth", occlusionId: "occ-1", occlusionTarget: { targetKey: "outer", revealed: false } }] }] } });
const equation = async tex => (await import("/src/components/Editor/plugins/EquationPlugin/equationElement.ts")).createEquationElement(document, tex, true).outerHTML;

const article = [
`<h1>Why we forget, and what to do about it</h1>
<p>In 1885 the psychologist Hermann Ebbinghaus published a curious experiment with a single subject: himself. He memorized long lists of meaningless syllables, waited, and measured how much effort it took to learn them again.</p>
<p>${hl("ex-curve", "Forgetting is steepest right after learning. Most of what will be lost goes within the first days, and whatever survives that drop fades far more slowly.")} Plotted over time, it gives the famous <strong>forgetting curve</strong>.</p>
${cfg.unsaved ? "" : `<p><img src="${curve}" alt="The forgetting curve, flattened by reviews" ${cfg.os?"":`width="680" height="260"`}></p>`}
<h2>The spacing effect</h2>
<p>The same experiments held better news. ${hl("ex-spacing", "Reviews spread over days are worth far more than the same number of reviews crammed into one sitting.")} Each well-timed review flattens the curve, so the next one can wait longer.</p>
<p>The best moment to review is just before you would forget: early enough that you can still recall it, late enough that recalling takes some effort. That effort is not a sign of failure. It is what makes the memory stronger.</p>
<h2>Reading with memory in mind</h2>
<p>A book read once obeys the same curve as a list of syllables. Highlighting feels productive, but a highlight never asks you anything. ${hl("ex-again", "To keep an idea you have to meet it again, and be made to retrieve it.")}</p>
<ul><li>Read in short sessions, and stop when your attention does.</li><li>Pull out the few passages that carry the argument.</li><li>Turn each one into a question your future self must answer.</li></ul>
<p>Done over weeks instead of evenings, reading stops being something that passes through you and becomes something you build on.</p>
<h2>Making it a habit</h2>
<p>Ten minutes a day beats an hour on Sunday. A short session is easy to start, and what you read has a night to settle before you meet it again.</p>
<h2>Where to begin</h2>
<p>Pick one text you have been meaning to read. Read the first page, keep one sentence, and come back tomorrow.</p>`,
];
const docs = {
 "la-forget": article,
 "la-cell": [`<h1>How cells make energy</h1><p>Cells store usable energy in ATP.</p>`],
};
// A web page as the app's own importer leaves it.
const imported = async page => {
 const { extractHtml } = await import("/src/features/Import/html/extract.ts"), { normalize } = await import("/src/features/Import/normalize/index.ts");
 return normalize(extractHtml(page).html, { baseUrl: null });
};
const extractHtml = {
 "ex-again": `<p>To keep an idea you have to meet it again, and be made to retrieve it.</p>`,
 "ex-spacing": `<p>Reviews spread over days are worth far more than the same number of reviews crammed into one sitting.</p>`,
 "ex-curve": `<p>Forgetting is steepest right after learning. Most of what will be lost goes within the first days, and whatever survives that drop fades far more slowly.</p>`,
};
const cards = {
 "card-spacing": { type: "cloze", text: `<p>Reviews {{spread over days}} are worth far more than the same number of reviews {{crammed}} into one sitting.</p>`, extra: null },
 "card-earth": { type: "imageOcclusion" },
 "card-bayes": { type: "basic", front: "<p>How do you update a belief when new evidence comes in?</p>", back: "" },
 "card-curve": { type: "cloze", text: `<p>Forgetting is steepest {{right after learning}}, then slows down.</p>`, extra: null },
};

const N = (elementId, name, kids = []) => ({ elementId, name, kids });
const tree = [
 N(folder("f-learn"), "Learning & memory", [
  N(la("la-forget"), "Why we forget", [
   N(ex("ex-curve"), "Forgetting is steepest right after learning", [N(card("card-curve"), "Forgetting is steepest [...], then slows down")]),
   N(ex("ex-spacing"), "Reviews spread over days", [N(card("card-spacing"), "Reviews [...] are worth far more"), N(card("card-spacing2"), "What is the spacing effect?")]),
   N(ex("ex-again"), "To keep an idea you have to meet it again"),
  ]),
  N(la("la-deep"), "Deliberate practice, a field guide", [N(ex("ex-dp"), "Practice at the edge of your ability"), N(ex("ex-dp2"), "Feedback has to come quickly"), N(card("card-dp"), "What makes practice deliberate?")]),
  N(la("la-notes"), "Taking notes that last", [N(ex("ex-n"), "Write for your future self"), N(card("card-n"), "Why use your own words?")]),
 ]),
 N(folder("f-bio"), "Biology", [N(la("la-cell"), "How cells make energy", [N(card("card-atp"), "Mitochondria image")])]),
 N(folder("f-hist"), "History of science", [N(la("la-hist"), "The longitude problem", [N(ex("ex-h"), "Harrison's sea clock")])]),
 N(folder("f-code"), "Rust, the hard parts", [N(la("la-rust"), "Ownership and borrowing", [N(card("card-r"), "What does a move do?")])]),
 N(folder("f-lang"), "Spanish", [N(card("card-es"), "madrugar")]),
 ...(cfg.webPage ? [N(la("la-tides"), "Why the sea rises twice a day")] : []),
 ...(cfg.extraCards ? [N(card("card-earth"), "Layers of the Earth"), N(card("card-bayes"), "Bayes' theorem")] : []),
];
const flat = {}; (function walk(ns, p) { ns.forEach(n => { flat[n.elementId.id] = { ...n, parent: p }; walk(n.kids, n.elementId); }); })(tree, null);
const key = { folder: "folders", learningAsset: "learningAssets", extract: "extracts", card: "cards" };
const toDto = (n, i) => { const c = { folders: [], learningAssets: [], extracts: [], cards: [] }; n.kids.forEach((k, j) => c[key[k.elementId.type]].push(toDto(k, j))); return { meta: { elementId: n.elementId, name: n.name, position: String.fromCharCode(97 + i) }, children: c }; };
const tag = name => ({ name, createdAt: iso(-20), modifiedAt: iso(-20) });
const meta = e => { const n = flat[e.id]; return { elementId: e, name: n.name, nameSource: "manual", parent: n.parent, position: "a", tags: ["memory", "psychology"].map(tag), createdAt: iso(-12), modifiedAt: iso(-1), bibliographicalSourceId: "src-1", derivedFrom: null }; };
const source = { id: "src-1", createdAt: iso(-12), modifiedAt: iso(-12), title: "Why we forget, and what to do about it", authors: "Demo Author", publicationDate: null, sourceType: "WebPage", location: "https://example.com/why-we-forget", elementCount: 6 };
const schedule = { initialIntervalMultiplier: 1.4, initialIntervalDays: 1, minIntervalDays: 1 };
const w6 = [0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542];
const profile = { id: "p1", createdAt: iso(-90), modifiedAt: iso(-90), name: "Default", isDefault: true, desiredRetention: .9, fsrsParams: w6, learningSteps: ["10m"], relearningSteps: ["10m"], maximumIntervalDays: 36500, newCardsPerDay: 20, leechThreshold: 8, leechAction: "tagOnly", cardInitialIntervalDays: 0, buryNewSiblings: false, buryReviewSiblings: false, learningAssetSchedule: schedule, extractSchedule: schedule, priorityInheritancePolicy: { placement: { type: "aboveParent" }, ceilingPercentile: null }, recallEnabled: !!cfg.recall, recallHeadingLevel: 2, recallMinWords: 10 };
const review = id => ({ cardId: id, due: iso(-.1), stability: 14.2, stabilityFast: 14.2, difficulty: 4.8, reps: 5, lapses: 0, state: "review", lastReviewed: iso(-14), scheduledDays: 14, learningSteps: 0 });
const laReview = e => ({ elementId: e, due: iso(3), intervalDays: 4, lastReviewed: iso(-1), finishedAt: null });
const recallSections = [{ key: "s3", heading: "Reading with memory in mind", start: { split: 0, block: 7 }, end: { split: 0, block: 10 } }];

const activity = () => { const out = [], fc = []; let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
 const y = new Date().getFullYear(), d = new Date(y, 0, 1, 12), t = new Date();
 for (; d.getFullYear() === y; d.setDate(d.getDate() + 1)) { const date = `${y}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; const p = d / 1 - new Date(y, 0, 1); const ramp = .35 + .65 * p / (365 * DAY); const r = rnd(), q = rnd();
  if (d <= t) { if (r > .13) { const reviews = Math.round((12 + 62 * q) * ramp); out.push({ date, reviews, durationMs: reviews * 14000 }); } } else fc.push({ date, reviews: Math.round(10 + 25 * q) }); }
 return { learningAssetCount: 4, extractCount: 11, cardCount: 46, todayStudyDurationMs: 27 * 60e3, studyHabit: habit(out, t), dailyActivity: out, dailyForecast: fc }; };
const habit = (days, today) => { let longest = 0, streak = 0, last = 0;
 for (const { date } of days) { const day = Math.round(Date.parse(date) / DAY); streak = day === last + 1 ? streak + 1 : 1; last = day; longest = Math.max(longest, streak); }
 const first = Math.round(Date.parse(days[0].date) / DAY);
 return { daysStudiedPercent: Math.round(days.length / (Math.floor(today / DAY) - first + 1) * 100), longestStreakDays: longest, currentStreakDays: streak }; };


let conv; const lex = async html => { conv ??= import("/src/components/Editor/lexicalJsonConversion.ts"); return (await conv).htmlToLexicalJson(html); };
const byId = async e => { const m = meta(e);
 if (e.type === "folder") return { type: "folder", data: { meta: m } };
 if (e.type === "learningAsset") return { type: "learningAsset", data: { meta: m, type: "extracted", readPoint: { split: 0, block: cfg.readBlock || 0 }, intervalMultiplier: 1.4 } };
 if (e.type === "extract") return { type: "extract", data: { meta: m, content: await lex(extractHtml[e.id] || "<p>…</p>"), intervalMultiplier: 1.4 } };
 if (e.id === "card-earth") return { type: "card", data: { meta: m, content: { type: "imageOcclusion", text: occlusionText(), extra: null } } };
 if (e.id === "card-bayes") cards[e.id].back = `<p>With Bayes' theorem:</p>${await equation("P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B)}")}<pre><code class="language-python">def update(prior, likelihood, evidence):\n    return likelihood * prior / evidence</code></pre>`;
 const c = cards[e.id] || { type: "basic", front: "<p>?</p>", back: "<p>!</p>" };
 return { type: "card", data: { meta: m, content: c.type === "cloze" ? { type: "cloze", text: await lex(c.text), extra: null } : { type: "basic", front: await lex(c.front), back: await lex(c.back) } } }; };

// What the Browser finds with `browserFilters`, most important first: id, priority percentile, days until due, tags.
const found = [
 ["ex-spacing", 98, 0, ["memory", "psychology"]], ["card-spacing", 95, 0, ["memory"]], ["card-curve", 91, 1, ["memory"]],
 ["ex-curve", 88, 2, ["memory", "psychology"]], ["ex-again", 84, 2, ["memory", "reading"]], ["card-spacing2", 79, 3, ["memory"]],
 ["ex-dp", 73, 4, ["memory", "practice"]], ["card-dp", 70, 4, ["memory", "practice"]], ["ex-n", 66, 5, ["memory", "writing"]],
 ["ex-dp2", 61, 6, ["memory", "practice"]], ["card-n", 57, 6, ["memory", "writing"]],
];
const browserFilters = [
 { id: "f1", field: "elementType", operator: "isAnyOf", types: ["extract", "card"] },
 { id: "f2", field: "tags", operator: "isAnyOf", tags: ["memory"] },
];
const byPriority = { column: "priority", direction: "desc" };
const search = () => found.map(([id, percentile, due, tags]) => ({ ...flat[id].elementId, name: flat[id].name, priority: { position: Math.round((100 - percentile) / 5) + 1, total: 19, percentile }, due: iso(due), tags, status: "active", createdAt: iso(-12), modifiedAt: iso(-1), lastReviewed: iso(-9), lapses: null, bibliographicalSourceId: "src-1", studyProfileId: null }));

const ref = e => `<element-ref data-type="${e.type}" data-id="${e.id}"></element-ref>`;
const field = (label, name, text) => `<approval-field data-label="${label}" data-name="${name}">${text}</approval-field>`;
const cardArgs = { front: "When is the best moment to review something?", back: "Just before you'd forget it. Recalling it then takes effort, which makes the memory stronger." };
const message = (n, content, more = {}) => ({ id: `m${n}`, createdDate: iso(-.01), chatId: "chat-1", content, contextSnippets: [], ...more });
const chats = {
 tutor: [
  message(1, { type: "human", value: "Why wait until I almost forget?" }),
  message(2, { type: "assistant", value: `Because recalling it then takes **effort**, and the effort is what makes the memory stronger.\n\nYou saved this idea in ${ref(ex("ex-dp"))}.` }),
  message(3, { type: "human", value: "Make a card about it" }),
  message(4, { type: "toolCall", value: { id: "t1", name: "create_card", arguments: cardArgs, approval: { context: null, status: "pending" } } }, { toolLocation: la("la-forget"), approvalMarkdown: field("Front", "front", cardArgs.front) + field("Back", "back", cardArgs.back), approvalOpenElement: la("la-forget") }),
 ],
};
const recalled = [{ sectionKey: "s3", status: "shown", attempts: [{ finished: true, text: "Reading a book once is like the list of syllables, you forget most of it. Highlighting is a good way to remember.", feedback: { summary: "You have the main idea. One thing is the other way around.", points: [
 { kind: "covered", point: "What you read once fades like anything else.", quote: "A book read once obeys the same curve as a list of syllables.", position: { split: 0, block: 8 } },
 { kind: "incorrect", point: "Highlighting alone doesn't help you remember.", quote: "a highlight never asks you anything", position: { split: 0, block: 8 } },
] } }] }];

const queue = [...(cfg.extraCards ? ["card-earth"] : []), "card-spacing", "la-forget", "card-curve", "ex-dp", "la-deep", "card-atp", "la-hist", "card-r", "card-es"];
const H = {
 get_settings: () => ({ baseDatabaseDirectory: "/home/demo/Amber", theme: cfg.dark ? "Dark" : "Light", font: { type: "systemDefault" }, fontHeadings: { type: "systemDefault" }, fontMonospace: { type: "systemDefault" }, zoomPercentage: 100, lineWidth: "Medium", autoSync: false, spellCheck: false, trashRetentionDays: 30, enableAi: !cfg.noAi, aiProvider: "ollama", aiProviders: { ollama: { modelName: "llama3.2", apiKeyIsSet: false }, openAI: { modelName: null, apiKeyIsSet: false }, openRouter: { modelName: null, apiKeyIsSet: false }, gemini: { modelName: null, apiKeyIsSet: false } } }),
 get_element_tree: () => tree.map(toDto), is_signed_in: () => true,
 get_user_information: () => ({ id: "u", username: "alex", firstName: "Alex", lastName: "Demo", email: "alex@example.com", isEmailVerified: true }),
 get_element_by_id: a => byId(a.elementId), get_element_meta: a => meta(a.elementId), get_element_name: a => flat[a.elementId.id].name, element_exists: () => true,
 get_element_details: a => ({ bibliographicalSource: source, derivedFromName: null, cardReview: a.elementId.type === "card" ? review(a.elementId.id) : null, learningAssetReview: a.elementId.type === "card" ? null : laReview(a.elementId), effectiveProfile: { profile, source: "default", inheritedFrom: null }, profiles: [profile], inheritedProfileName: "Default", priority: { position: 3, total: 19, percentile: 89.47 }, status: "active" }),
 get_learning_asset_split_manifest: a => (docs[a.learningAssetId] || ["<p>…</p>"]).map((h, seq) => ({ seq, charCount: h.length, blockCount: h.includes("spacing") ? 15 : 2 })),
 get_learning_asset_split_content: async a => lex(a.dto.learningAssetId === "la-tides" ? await imported(cfg.webPage) : (docs[a.dto.learningAssetId] || ["<p>…</p>"])[a.dto.seq]),
 get_learning_asset_split_texts: () => [], get_learning_asset_marks: () => [],
 get_learning_asset_headings: () => [{ seq: 0, block: 0, level: 1, text: "Why we forget, and what to do about it" }, { seq: 0, block: 4, level: 2, text: "The spacing effect" }, { seq: 0, block: 7, level: 2, text: "Reading with memory in mind" }, { seq: 0, block: 11, level: 2, text: "Making it a habit" }, { seq: 0, block: 13, level: 2, text: "Where to begin" }],
 find_learning_asset_highlights: () => [], get_recall_sections: () => cfg.recall ? recallSections : [], save_recall_checkpoint: () => null, get_recall_checkpoints: () => cfg.recalled ? recalled : [],
 get_due_elements: () => queue.map(id => ({ elementId: flat[id].elementId, title: flat[id].name })),
 get_card_review: a => review(a.cardId), get_card_scheduling: a => ({ review: review(a.cardId), profile }), get_learning_asset_review: a => laReview(a.elementId), preview_next_learning_asset: () => iso(5),
 list_study_profiles: () => [profile], get_effective_study_profile: () => ({ profile, source: "default", inheritedFrom: null }), get_fuzz_factor: () => .05,
 get_image_occlusion: () => ({ status: "found", occlusion }),
 get_home_statistics: activity, get_reviewed_today_count: () => 61,
 list_bibliographical_sources: () => [source], get_bibliographical_source: () => source, list_saved_queries: () => [{ id: "q1", createdAt: iso(-20), modifiedAt: iso(-20), name: "Memory", sort: byPriority, columns: ["priority", "due", "tags"] }], get_saved_query_filters: () => browserFilters.map((filter, index) => ({ index, filter })), search_elements: search, search_tags: () => [], get_trash: () => [], list_ai_prompts: () => [],
 get_all_ai_chats_sorted_by_date_desc: () => [{ id: "chat-1", createdDate: iso(-.01), lastActivityDate: iso(-.01), title: "Why spacing works" }], get_chat_messages_ordered: () => chats[cfg.chat],
 get_anki_sync_status: () => ({ isSignedIn: false }), is_card_synced_from_anki: () => false, is_store_installed: () => true, list_system_fonts: () => [],
 resolve_priority: () => ({ position: 3, total: 19, percentile: 89.47, percentileStep: 100 / 18 }),
 get_priority_position_for_new_element: () => ({ position: 3, total: 19 }), get_priority_queue_size: () => 19, get_priority_neighbors: () => ({ before: null, after: null }), register_card_review: a => ({ review: a.review, leeched: false, suspended: false }),
 "plugin:app|version": () => "0.28.0", "plugin:event|listen": () => 1, "plugin:updater|check": () => null,
};
const cbs = new Map(); let cid = 1;
window.__TAURI_INTERNALS__ = {
 metadata: { currentWindow: { label: "main" }, currentWebview: { label: "main", windowLabel: "main" } },
 invoke: async (cmd, args = {}) => { if (H[cmd]) return H[cmd](args); if (!cmd.startsWith("plugin:")) (window.__MISSING__ ??= new Set()).add(cmd); return null; },
 transformCallback: (cb) => { cbs.set(cid, cb); return cid++; }, unregisterCallback: id => cbs.delete(id), runCallback: (id, d) => cbs.get(id)?.(d), callbacks: cbs, convertFileSrc: p => p,
};
window.__TAURI_EVENT_PLUGIN_INTERNALS__ = { unregisterListener() {} };
window.__TAURI_OS_PLUGIN_INTERNALS__ = { os_type: cfg.os || "linux", platform: cfg.os || "linux", family: "unix", arch: "x86_64", version: "6", eol: "\n", exe_extension: "" };
window.isTauri = true;
for (const [k, v] of Object.entries({ "browser.search": { filters: browserFilters, sort: byPriority, columns: ["priority", "due", "tags"], loadedSavedQueryId: "q1" }, ...cfg.storage })) localStorage.setItem(k, JSON.stringify(v));
})();
