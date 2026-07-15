# Artisan Custom Cabinets — artisan-cc.com

Static site built with [Astro](https://astro.build). Every page is prerendered
to plain HTML — no servers, no client framework. Hosted on Vercel.

```bash
npm install        # once
npm run dev        # local dev at http://localhost:4321
npm run build      # production build into dist/ (also regenerates image variants)
npm run preview    # serve the production build locally
```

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
- **featured** — `true` puts it in the three Selected Work slots on the home
  page (the first three featured projects by `order`).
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

The three shipped projects (`north-scottsdale-whole-home`,
`paradise-valley-kitchen-study`, `arcadia-guest-house`) use generated
placeholder images. Replace the files in `public/work/<slug>/` with real
photography (same filenames), update the JSON if the specs differ, delete the
stale `*.w480/w800/...` variant files in those folders, and rebuild. Also
replace `public/images/hero.jpg` (the home hero — pick the best full-bleed
photograph you have) and `public/og.jpg` (the 1200×630 share image).

---

## The bid-request form

The form on `/request-a-bid/` posts `multipart/form-data` (fields + files) to
the Artisan app intake endpoint. The URL lives in **one place**:
`src/config.ts` → `SUBMIT_URL`. Update it there when the endpoint ships.
It includes a `website` honeypot field servers should treat as spam when
filled.

Business details (address, phone, email, ROC) also live in `src/config.ts`.

## Deploying to Vercel

First time:

```bash
npm i -g vercel
vercel          # link: create new project "artisan-website", accept detected Astro defaults
vercel --prod
```

After that, `vercel --prod` after any change. The build is fully static
(`dist/`); Vercel auto-detects Astro. Point the artisan-cc.com domain at the
project in the Vercel dashboard (Settings → Domains).
