#!/usr/bin/env node
// Pre-deploy audit for nedelsa.co.
//
//   node scripts/audit.mjs
//
// Static checks run against dist/ and always work.
// Layout checks need a headless Chrome with remote debugging and a served
// build; both are optional and skipped with a note if absent.
//
//   npx astro preview --port 4324 &
//   "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
//     --headless=new --remote-debugging-port=9222 --hide-scrollbars \
//     --user-data-dir=/tmp/nedelsa-audit about:blank &
//   node scripts/audit.mjs

import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const DIST = new URL("../dist/", import.meta.url).pathname;
const PREVIEW = process.env.PREVIEW_URL ?? "http://localhost:4324";
const CDP = process.env.CDP_URL ?? "http://127.0.0.1:9222";
const VIEWPORTS = [390, 768, 1440];

let failures = 0;
const fail = (m) => { console.log(`  FAIL  ${m}`); failures++; };
const warn = (m) => console.log(`  warn  ${m}`);
const ok = (m) => console.log(`  ok    ${m}`);

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
  });
}

// ---------------------------------------------------------------- static
console.log("\n== head, metadata and structured data ==");
if (!existsSync(DIST)) {
  console.log("  dist/ not found. Run `npm run build` first.");
  process.exit(1);
}

const pages = walk(DIST);
for (const p of pages) {
  const rel = relative(DIST, p);
  const h = readFileSync(p, "utf8");

  const title = h.match(/<title>(.*?)<\/title>/s)?.[1];
  const desc = h.match(/name="description" content="(.*?)"/s)?.[1];
  const canonical = h.match(/rel="canonical" href="(.*?)"/)?.[1];

  if (!title) fail(`${rel}: no <title>`);
  else if (title.length > 60) fail(`${rel}: title ${title.length} chars (max 60)`);

  if (!desc) fail(`${rel}: no meta description`);
  else if (desc.length > 160) fail(`${rel}: description ${desc.length} chars (max 160)`);

  if (!canonical) fail(`${rel}: no canonical`);

  for (const block of h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try {
      JSON.parse(block[1]);
    } catch (e) {
      fail(`${rel}: invalid JSON-LD (${e.message})`);
    }
  }

  // JSON-LD must not leak into the body as visible text.
  const body = h.split("</head>")[1] ?? "";
  if (body.replace(/<script[\s\S]*?<\/script>/g, "").includes('"@context"')) {
    fail(`${rel}: JSON-LD leaked into the body as text`);
  }

  // Every image needs alt. An empty alt is fine (decorative), a missing one is not.
  for (const img of h.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt=/.test(img[0])) fail(`${rel}: <img> without alt: ${img[0].slice(0, 70)}`);
  }
}
if (!failures) ok(`${pages.length} pages: titles, descriptions, canonicals, JSON-LD, alt text`);

// -------------------------------------------------------------- redirects
console.log("\n== redirect map ==");
const redirects = join(DIST, "_redirects");
if (!existsSync(redirects)) {
  fail("_redirects missing from dist/ — old URLs will 404");
} else {
  const rules = readFileSync(redirects, "utf8")
    .split("\n")
    .filter((l) => l.trim() && !l.startsWith("#"));
  // Every old URL from the Squarespace sitemap must be covered.
  const legacy = [
    "/home", "/welcome", "/contactus", "/list-of-courses", "/short-term-classes",
    "/beginner-baking-course", "/advanced-baking-course", "/podcast", "/events", "/blog",
  ];
  const missing = legacy.filter((u) => !rules.some((r) => r.split(/\s+/)[0] === u));
  if (missing.length) fail(`legacy URLs with no redirect: ${missing.join(", ")}`);
  else ok(`${rules.length} rules, all ${legacy.length} legacy URLs covered`);
}

// ---------------------------------------------------------------- layout
console.log("\n== horizontal overflow ==");
let targets;
try {
  targets = await (await fetch(`${CDP}/json/list`)).json();
} catch {
  warn("no headless Chrome on " + CDP + " — layout checks skipped");
  targets = null;
}

if (targets) {
  const page = targets.find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  await new Promise((r) => (ws.onopen = r));
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  };
  const send = (method, params = {}) =>
    new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });

  const routes = pages.map((p) => "/" + relative(DIST, p).replace(/index\.html$/, "").replace(/\.html$/, ""));
  const expr = `JSON.stringify({
    vw: document.documentElement.clientWidth,
    sw: document.documentElement.scrollWidth
  })`;

  for (const w of VIEWPORTS) {
    await send("Emulation.setDeviceMetricsOverride", { width: w, height: 900, deviceScaleFactor: 1, mobile: w < 700 });
    let bad = 0;
    for (const r of routes) {
      await send("Page.navigate", { url: PREVIEW + r });
      await new Promise((s) => setTimeout(s, 500));
      const res = await send("Runtime.evaluate", { expression: expr, returnByValue: true });
      const { vw, sw } = JSON.parse(res.result.result.value);
      if (sw > vw + 1) { fail(`${r} at ${w}px: scrollWidth ${sw} > viewport ${vw}`); bad++; }
    }
    if (!bad) ok(`${routes.length} pages at ${w}px: no horizontal scroll`);
  }
  ws.close();
}

// ----------------------------------------------------------------- result
console.log(failures ? `\n${failures} failure(s)\n` : "\nAll checks passed\n");
process.exit(failures ? 1 : 0);
