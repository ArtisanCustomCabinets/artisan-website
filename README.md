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

### Type roles

- **Headline**: Cormorant Garamond Light 300. h1, h2, the hero line, page titles.
- **Subheader**: Inter Medium 500. h3 to h6, card titles, eyebrows, caps labels.
  Subheaders can be Ink or Walnut. Walnut is the default (`--color-subhead`);
  Ink (`--ink`) is allowed where a page calls for it, such as the section
  titles on Products.
- **Body**: Inter Light 300. Paragraphs, descriptions, bios, footer, helper text.
- **UI**: Inter Medium 500. Navigation, buttons, form labels; typed field text is Regular 400.

The faces, weights and sizes for each role live in `src/styles/tokens.css`.

### Numerals

Numbers, `$` and `%` inside running body text (paragraphs, the line under
each process step, the delivery note, any body sentence) use the body font,
Inter Light, the same weight as the words around them. Cormorant Garamond
lining figures stay on headlines, subheaders (including the step numbers
01, 02, 03), the timelines table on Our Process, standalone price labels,
and the footer contact details: there each digit and `$` is one step bolder
than the text around it. Body sentences use `--font-body` (plain Inter);
body-weight text that keeps Cormorant figures uses `--font-figures`. Both
live in `src/styles/tokens.css`; `src/layouts/Base.astro` builds the
composite numeral faces from those tokens.

### Follow us on Instagram band (every page) and bid prompt

Added Dec 14, 2026 (Erica); reworked the same day from a large home page
section into one slim band. `src/components/InstagramCta.astro` is used in
two places with the same Follow button:

- **The band** sits directly above the footer on every page except Request
  a Bid. `src/layouts/Base.astro` places it; a page turns it off with
  `instagramBand={false}` (only `request-a-bid.astro` does).
- **The bid prompt** (`variant="bid"`) sits inside the Request a Bid
  confirmation, so it shows only after a bid is sent.

The eyebrow, headline, button word and the bid prompt line live in
**`content/instagram.json`**; the address is `SITE.instagramUrl` in
`src/config.ts`, and the account name on the button is read from that
address. Its sizes are tokens in `src/styles/tokens.css` (`--size-ig-headline`,
`--size-ig-prompt`, `--space-ig-band`, `--space-ig-bid`, `--ig-band-max`,
`--ig-rule-length`, `--rule-width`, `--pad-btn-solid-y`, `--pad-btn-solid-x`,
`--tap-min`). On phones the button's side padding shrinks from 36px toward
16px so the account name stays on one line where it fits (about 400px wide
and up); on narrower phones the button text wraps to two lines. If the
Instagram address changes to a much shorter or longer name, adjust the
372px in `--pad-btn-solid-x`. Where it departs from
`brand/reveal-brand-identity.html`:

- Band headline is 32px on desktop and 26px on phones (brand scale: 47 and 29).
- The button is solid Ink with Parchment text and a Walnut fill on hover
  and focus (site buttons elsewhere are outlined).
- A 1px Walnut line runs across the top of the band, and a short 80px
  Walnut line sits above the bid prompt (site rules elsewhere are Stone).
- The bid prompt line is Inter Light 300 at 16px, off the type scale
  (brand body is 18px), centered while the page around it is left-aligned.
- Band padding is a fixed 64px (48px on phones), not `--space-section`,
  and its content runs 1100px wide (site content: 1200px).

### Products intro

Added Dec 14, 2026 (Erica). A centered intro on Products between the
"Products" heading and Our Custom Door Profiles. Its headline, paragraph and
lead-in line live in **`content/products-intro.json`**. Its sizes are tokens
in `src/styles/tokens.css` (`--size-intro-headline`, `--size-intro-lead`,
`--leading-intro`, `--measure-intro`, `--space-intro`, `--space-intro-gap`).
Where it departs from `brand/reveal-brand-identity.html`:

- Headline is 40px on desktop and 30px on phones (brand scale: 47 and 29).
- Paragraph line height is 1.6 (site body text: 1.65).
- The lead-in line is Inter Light 300 at 16px, a size off the type scale
  (brand body is 18px). Its colour is Slate (`--slate`, the muted
  secondary-text colour), changed from Walnut on Dec 14, 2026 (Erica).
- Text is centered in a 640px column; elsewhere on inner pages text is
  left-aligned in a 68ch column.
- Padding is a fixed 80px (56px on phones), not `--space-section`.

### Our Process FAQ

Added Dec 14, 2026 (Erica). "Frequently Asked Questions" sits on Our
Process between the timelines and Our Team. The questions and answers live
in **`content/faq.json`**; the page's accordion (native details/summary, no
script) and the page's FAQPage search data are both built from that file,
so editing it changes both. Keep the lead time answer in step with the
timelines table on the same page. Questions use the approvals list look
(Cormorant Light, Stone hairlines); the open/closed sign is a Walnut +/-.

## Search engines and Google tags

- Each page's title and description are set at the top of that page file
  (`src/pages/*.astro`); the og and twitter tags copy them.
- Our Process also writes one FAQPage JSON-LD block (Base.astro's `schema`
  prop), built from `content/faq.json`.

- The business data search engines read (one `HomeAndConstructionBusiness`
  JSON-LD block on every page) is built in `src/layouts/Base.astro` from
  `SITE` in `src/config.ts`: name, alternate name, address, phone, email,
  hours, areas served and the Instagram address. Change them in
  `src/config.ts` only. The logo it lists is `public/brand/logo-header.png`.
- **Google Search Console**: paste the verification code into
  `SITE.googleSiteVerification` in `src/config.ts`, rebuild and publish. While
  it is empty no verification tag is written.
- **Google Analytics 4**: paste the Measurement ID into
  `SITE.gaMeasurementId`. While it is empty no Google script loads.
- The sitemap is generated by `@astrojs/sitemap` on every build, so new pages
  are listed by themselves. `public/robots.txt` allows all crawlers and points
  to `/sitemap-index.xml`.

Derived assets (header logo, favicons, OG share image) are generated from the
master PNG — never redrawn, never retyped:

```bash
node scripts/generate-brand-assets.mjs
```

Outputs: `public/brand/logo-header.png` (+ `-light` for the transparent hero
nav), `public/favicon-{32,192,512}.png`, `public/apple-touch-icon.png`,
`public/og.jpg`.

## Launch day

The site launched on Dec 14, 2026. The noindex line is off and robots.txt
allows crawlers, so search engines can list every page. Never add a noindex
line or block crawlers again.

---

## Adding a gallery photo (no code required)

The gallery is organized by room category — **Kitchens · Bathrooms ·
Functional Spaces**. Each category is one JSON file
(`content/galleries/<category>.json`) plus one folder of photos
(`public/gallery/<category>/`). Adding a photo is a file drop + one content
line:

1. Drop the photo into the category folder, e.g.
   `public/gallery/kitchens/07.jpg`. Use large originals — **2400px wide or
   more, 3:2 aspect ratio** (the site's grid ratio). The build generates all
   responsive avif/webp/jpg sizes automatically; never resize by hand.
2. Add one line to that category's JSON `photos` array:

   ```json
   { "file": "07.jpg", "alt": "Rift-sawn white oak slab kitchen, natural matte finish — Phoenix custom cabinetry" }
   ```

   **alt** is required. Follow the house convention:
   `"[species] [door style] [room], [finish] — Phoenix custom cabinetry"`.
   Photos stay anonymous — no client or GC names.
3. `npm run build && vercel --prod`.

`photos[0]` is the category's card image on /gallery/. Category `order`
sets card position (lowest first). No layout code is touched.

### Products page tiles (/products/)

The square tiles render from content files: door profiles from
**`content/profiles.json`** (images in `public/images/profiles/`; an
optional `alt` field overrides the default caption) and stain swatches
from **`content/colors.json`**. Swapping in real names and shots is a content
edit: replace the image file (square, 1200×1200+), update the `name`,
rebuild. Same drill for adding or removing a tile — each grid follows its
JSON. The Our Materials list and its closing line live in
**`content/materials.json`**. The cabinet styles section was removed on
Dec 8, 2026; `content/styles.json` and `public/images/styles/` are kept
but no longer shown.

Door profiles are transparent PNG cut-outs (`flat-face.png`, ...). Each
sits on a square Walnut tile; the tile opacity is `--profile-tile-opacity`
at the top of the styles in `src/pages/products.astro` (75%). The image
pipeline keeps transparency for any PNG original with an alpha channel:
it makes avif/webp with alpha and a PNG fallback (no JPG) and marks the
manifest entry `"alpha": true`, which `Pic.astro` reads. JPG originals are
handled as before. The Custom Colors copy is Luke's verbatim wording in
`src/pages/products.astro` — don't rephrase it.

### Replacing the placeholder photos

Every placeholder slot, its dimensions, and the shot that belongs there is
catalogued in **`PHOTOS_NEEDED.md`** — that file is the photography shot
list. Replace files with real photography (same filenames), delete the
stale `*.w480/w800/...` variant files in those folders, and rebuild. Also
replace `public/images/hero.jpg` (the home hero — pick the best full-bleed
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

The build is fully static (`dist/`); Vercel auto-detects Astro. Production
serves https://www.revealcabinetco.com.
