#!/usr/bin/env node
// Turn public/_redirects into static redirect pages in dist/.
//
//   node scripts/redirects.mjs
//
// GitHub Pages serves plain files and has no redirect engine, so the legacy
// Squarespace URLs would 404 there and the rankings they still hold would be
// lost. A meta-refresh page plus rel=canonical is the closest equivalent
// Google supports; it consolidates the same way a 301 does, just slower.
//
// public/_redirects stays the single source of truth so a move to Cloudflare
// later needs no second list. Wildcard rules cannot be expressed as files and
// are reported, not silently dropped.

import { readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";

const DIST = new URL("../dist/", import.meta.url).pathname;
const MAP = new URL("../public/_redirects", import.meta.url).pathname;
const SITE = "https://nedelsa.co";

if (!existsSync(DIST)) {
  console.log("  dist/ not found. Run `npm run build` first.");
  process.exit(1);
}

const page = (to) => {
  const canonical = SITE + to.split("#")[0];
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Redirecting</title>
<link rel="canonical" href="${canonical}">
<meta http-equiv="refresh" content="0; url=${to}">
</head>
<body><p>This page has moved to <a href="${to}">${to}</a>.</p></body>
</html>
`;
};

let written = 0;
let skipped = 0;

for (const line of readFileSync(MAP, "utf8").split("\n")) {
  const row = line.trim();
  if (!row || row.startsWith("#")) continue;

  const [from, to] = row.split(/\s+/);
  if (from.includes("*")) {
    console.log(`  skip  ${from} -> ${to} (wildcards need a redirect engine)`);
    skipped++;
    continue;
  }

  // build.format: "file" means /about is served from about.html, so a stub at
  // <path>.html answers the extensionless URL the old site used.
  const out = join(DIST, `${from.replace(/^\//, "")}.html`);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page(to));
  console.log(`  ok    ${from} -> ${to}`);
  written++;
}

// Squarespace served its sitemap at /sitemap.xml, which is where Google (and
// any old Search Console submission) still looks. Astro writes the index to
// sitemap-index.xml, so publish the same file under the old name too.
copyFileSync(join(DIST, "sitemap-index.xml"), join(DIST, "sitemap.xml"));
console.log("  ok    /sitemap.xml (copy of sitemap-index.xml)");

console.log(`\n  ${written} redirect pages written, ${skipped} skipped.`);
