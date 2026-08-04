// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Production builds at the domain root and needs no override. The two env
// vars stay as an escape hatch for a subpath preview build; unset everywhere,
// including the deploy job.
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
