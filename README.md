# Reveal Cabinet Co — marketing site

Static site built with [Astro](https://astro.build). Every page is prerendered
to plain HTML — no servers, no client framework. Hosted on Vercel.

```bash
npm install        # once
npm run dev        # local dev at http://localhost:4321
npm run build      # production build into dist/ (also regenerates image variants)
npm run preview    # serve the production build locally
```

---

## Brand

The identity source of truth is **`brand/reveal-brand-identity.html`** and the
master logo **`brand/reveal-logo.png`**. Site-wide design tokens (palette,
faces, weights, tracking) live in one file: **`src/styles/tokens.css`** —
change brand values there and nowhere else.

Derived assets (header logo, favicons, OG share image) are generated from the
master PNG — never redrawn, never retyped:

```bash
node scripts/generate-brand-assets.mjs
```

Outputs: `public/brand/logo-header.png` (+ `-light` for the transparent hero
nav), `public/favicon-{32,192,512}.png`, `public/apple-touch-icon.png`,
`public/og.jpg`.

## Launch day (rebrand cut-over)

The site is deployed but must not be indexed under the new name before
launch. Before or on launch day, also rework the **DRAFT** About copy —
it's marked with a DRAFT comment block at the top of
`src/pages/about.astro`. Two cut-over steps:

1. **Remove the noindex — one line.** In `src/layouts/Base.astro`, delete the
   line `<meta name="robots" content="noindex, nofollow" />` (it has a
   comment pointing here).
2. **Switch the old-identity leftovers.** Everything that changes on launch
   day is marked with a `REVIEW` comment — find them all with:

   ```bash
   grep -rn "REVIEW" src astro.config.mjs public/robots.txt
   ```

   That's the domain (`site` in `astro.config.mjs`, `SITE.url` in
   `src/config.ts`, the Sitemap line in `public/robots.txt`) and the
   `info@artisan-cc.com` email (`src/config.ts`, plus the form-fallback in
   `src/pages/request-a-bid.astro`). Point the new domain at the Vercel
   project (Settings → Domains), then `npm run build && vercel --prod`.

---

## Adding a project (no code required)

A project is **one JSON file + one folder of photos**. The build picks it up
automatically — index page, story page, sitemap, and schema included.

### 1. Add the photos

Create a folder in `public/work/` named after the project's URL slug and drop
in the photos as `.jpg` (or `.png`):

```
public/work/silverleaf-primary-suite/
  01.jpg
  02.jpg
  03.jpg
  ...
```

Use large originals — **2400px wide or more, 3:2 aspect ratio** (the site's
grid ratio). The build generates all responsive avif/webp/jpg sizes
automatically; never resize by hand. Filenames are up to you; the JSON refers
to them.

### 2. Add the JSON file

Create `content/projects/silverleaf-primary-suite.json`:

```json
{
  "name": "Primary Suite, Silverleaf",
  "slug": "silverleaf-primary-suite",
  "location": "Silverleaf",
  "featured": false,
  "order": 4,
  "description": "One or two sentences for search engines and link previews.",
  "specs": {
    "species": "Rift-sawn white oak",
    "doorStyle": "Slab",
    "finish": "Natural matte conversion varnish",
    "scope": "Primary closet, bath, morning bar — 120 LF"
  },
  "photos": [
    {
      "file": "01.jpg",
      "alt": "Rift-sawn white oak slab closet system, natural matte finish — Phoenix custom cabinetry",
      "layout": "full"
    },
    {
      "file": "02.jpg",
      "alt": "Rift-sawn white oak slab bath vanity, natural matte finish — Phoenix custom cabinetry",
      "caption": "Optional short factual caption.",
      "layout": "half"
    }
  ]
}
```

Field notes:

- **slug** must match the folder name in `public/work/`.
- **name / location** — projects are anonymous: neighborhood, never client
  or GC names ("Whole-Home, North Scottsdale").
- **featured** — `true` puts it in the three "From the Gallery" slots on the
  home page (the first three featured projects by `order`).
- **order** — sort position on the Work index (lowest first).
- **photos[0]** is the card image and the story page's lead image.
- **layout** — `"full"` spans the page; two consecutive `"half"` photos sit
  side by side. Mix them for an editorial rhythm.
- **alt** is required on every photo. Follow the house convention:
  `"[species] [door style] [room], [finish] — Phoenix custom cabinetry"`.
- **caption** is optional — short and factual, shown under the photo.

### 3. Build & deploy

```bash
npm run build
vercel --prod
```

That's it. No layout code is touched.

### Replacing the placeholder projects

Every placeholder slot, its dimensions, and the shot that belongs there is
catalogued in **`PHOTOS_NEEDED.md`** — that file is the photography shot
list. Replace the files in `public/work/<slug>/` with real photography (same
filenames), update the JSON if the specs differ, delete the stale
`*.w480/w800/...` variant files in those folders, and rebuild. Also replace
`public/images/hero.jpg` (the home hero — pick the best full-bleed
photograph you have).

---

## The bid-request form

The form on `/request-a-bid/` posts `multipart/form-data` (fields + files) to
the shop-app intake endpoint. The URL lives in **one place**:
`src/config.ts` → `SUBMIT_URL`. The endpoint keeps its existing
(pre-rebrand) hostname — do not rename it from this repo.
It includes a `website` honeypot field servers should treat as spam when
filled.

Business details (address, phone, email, ROC) also live in `src/config.ts`.

## Deploying to Vercel

The repo is already linked to the Vercel project (`.vercel/`). Deploy with:

```bash
npm run build
vercel --prod
```

The build is fully static (`dist/`); Vercel auto-detects Astro. The
production `*.vercel.app` URL stays unlinked from any domain until launch
day (see **Launch day** above).
