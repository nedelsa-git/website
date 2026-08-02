// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// The GitHub Pages job overrides these two so the staging copy resolves at
// nedelsa-git.github.io/website/. Unset everywhere else, so a local or
// production build is byte-identical to what it was before.
const SITE = process.env.SITE ?? "https://nedelsa.co";
const BASE = process.env.BASE_PATH || undefined;

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404"),
      changefreq: "weekly",
      lastmod: new Date(),
    }),
  ],
});
