// @ts-check
import { defineConfig, envField } from "astro/config";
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
      filter: (page) => !page.includes("/404") && !page.includes("/buy/"),
      changefreq: "weekly",
      lastmod: new Date(),
    }),
  ],
  env: {
    schema: {
      // Same self-hosted Umami instance as the blog (analytics.apxlab.cc),
      // its own website ID. Optional so a build with no secrets set still
      // works — the script tag just doesn't render.
      PUBLIC_UMAMI_SCRIPT_URL: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
      PUBLIC_UMAMI_WEBSITE_ID: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
    },
  },
});
