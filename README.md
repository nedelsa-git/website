# nedelsa.co

Static site for Nedelsa by Sona. Astro, no server, deployed to Cloudflare Pages.

Design tokens live in `DESIGN.md`, kept outside this repo — that document is
authoritative, `src/styles/tokens.css` follows it. Outstanding content and decisions
are tracked alongside it in `CONTENT-NEEDED.md`.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # -> dist/
npm run preview  # serve dist/ locally
```

## Deploy

Cloudflare Pages, connected to the repo:

- Build command: `npm run build`
- Output directory: `dist`
- Node version: 20 or later

`public/_redirects` is picked up automatically and carries the 301 map from the old
Squarespace URLs. **Do not delete it** — it is what protects the existing rankings.

`nedelsa.com` must keep its single 301 to `nedelsa.co`, set as a Cloudflare redirect
rule rather than a second deployment.

## Structure

```
src/
  data/site.ts        contact details, locations, feature flags
  data/courses.ts     all nine courses, ported from the Squarespace pages
  styles/tokens.css   the design system, mirrors DESIGN.md
  styles/global.css   reset, type scale, layout helpers
  layouts/Base.astro  <head>, SEO meta, JSON-LD graph
  components/         Button, CourseCard, CurvedSection, ArchImage, CalloutBand
  pages/              index, classes, classes/[slug], offerings, about, contact, 404
public/
  fonts/              Fraunces + Inter, latin subsets, self-hosted
  images/             logo, favicons, photography
  _redirects          old URL -> new URL, 301
```

## Conventions worth knowing

**Adding a course** is a data change only — append to `courses.ts` and the card, the
detail page, the sitemap, the footer and the `Course` JSON-LD all follow.

**Prices** render through `formatPrice()`. A `null` price shows "Ask for pricing"
rather than a guess. Every course also carries `priceConfirmed`, currently `false`
across the board.

**Seat counts** are opt-in. `<CourseCard seats={2} />` renders the low-seat chip;
`seats={0}` renders sold out plus a waitlist CTA. Passing nothing renders no chip.
Never populate this with anything other than real inventory.

**Delhi** is behind `site.locations[1].published`. One flag, and it appears in the
header, footer, schema and contact page together.

**There is no dark mode.** This is deliberate, not an omission — see DESIGN.md.

**A `<=` inside JSX markup** is parsed by the Astro compiler as a tag. Compute those
expressions in the frontmatter instead (see `CourseCard.astro`).

**Scoped styles do not cross component boundaries.** A class passed from a parent to
a child component needs `:global()` in the parent's stylesheet, or the rule silently
never applies.

## Checks

```bash
npm run build   # must pass with no errors
npm run audit   # titles, descriptions, JSON-LD, overflow (needs preview running)
```
