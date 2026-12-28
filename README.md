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

### Footer (every page)

Rebuilt Dec 16, 2026 (Erica); it replaces the old footer and the
"Follow us on Instagram" band that used to sit above it (the band is gone
from every page). `src/components/Footer.astro`, placed once by
`src/layouts/Base.astro`. Logo, a short Walnut rule, then three centered
columns: Visit (address, opens Google Maps), Contact (phone, email, ROC)
and Work With Us (Request a Bid and Follow on Instagram buttons). Under a
divider: the copyright line, with the year set at build time and the
places read from `SITE.areaServed` ("© 2026 Reveal Cabinet Co · Custom
cabinetry for luxury general contractors and designers in Phoenix,
Scottsdale and Paradise Valley", Dec 28, 2026, Erica).

The column labels, button words and the copyright's wording
(`copyrightLine`) and separator live in **`content/footer.json`**; address, phone, email, ROC,
Instagram and areas served stay in `src/config.ts`. Sizes and colours are
the `--footer-*`, `--space-footer-*`, `--size-footer-*` and `--color-*`
tokens in `src/styles/tokens.css`. Contact details keep the Cormorant
figures (see Numerals). Where it departs from
`brand/reveal-brand-identity.html`:

- Five colours not on the brand sheet: column text `--color-footer-text`
  #4A443D, copyright `--color-fine-print` #8A8178 (3.39:1 on Parchment,
  under the 4.5:1 guideline for small text), divider
  `--color-divider-warm` #D8CFC3, Instagram button border
  `--color-btn-quiet-border` #C9BBA9 and text `--color-btn-quiet-text`
  #6B6259.
- A 1px Walnut line across the top and a short 80px Walnut rule under the
  logo (site rules elsewhere are Stone).
- Sizes off the type scale: labels 11px (tracking 0.2em), column text
  15px (line height 1.8), buttons 12px (tracking 0.18em; site caps use
  0.12em).
- Request a Bid button fills Ink with Parchment text on hover (site
  buttons elsewhere turn Walnut).
- Fixed padding (80px top, 36px bottom) and a 1100px content width
  (site content: 1200px).

### Request a Bid confirmation and Instagram link

After a successful send the form, the "Request a Bid" label and the h1
are hidden and a centered confirmation shows (the heading takes focus and
is scrolled to the top). Its heading and paragraph live in
**`content/bid-confirmation.json`**. Under it,
`src/components/InstagramCta.astro` shows a short Walnut rule, the "While
you wait" line and a text link "Follow @account" with an arrow; the line
and the word "Follow" live in **`content/instagram.json`**, and the
account name is read from `SITE.instagramUrl`. Where it departs from the
brand sheet: the heading is 40px desktop and 30px phones (brand scale: 47
and 29); the text is centered in a 640px column; the link is Inter
Regular 400 at 15px with 0.08em tracking and a Walnut underline 4px below.

### "Formerly Artisan Custom Cabinets" line (home)

Added Dec 16, 2026 (Erica). One centered line under the hero, above the
tagline line, Inter Light 300 at 16px (off the scale; brand body is 18px)
in Slate. Text in **`content/home.json`**.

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
   { "file": "07.jpg", "alt": "Rift-sawn white oak slab kitchen, natural matte finish - Phoenix custom cabinetry", "caption": "White oak slab kitchen" }
   ```

   **alt** is required. Follow the house convention:
   `"[species] [door style] [room], [finish] - Phoenix custom cabinetry"`.
   Photos stay anonymous: no client or GC names. No em dashes.
3. `npm run build && vercel --prod`.

Optional photo fields: `caption` (short line under the photo on its tab),
`project` (a project slug; adds "From <project name> →" linking to the
project page), `awardTag` (small copper caps after the caption) and
`"inTab": false` (the photo is used only inside a project page; its alt
text still lives here, once). Order in the file is order on the tab.

### Gallery tabs and project pages (Dec 28, 2026, Erica)

/gallery/ has four tabs: PROJECTS, then one tab per category file
(`tabLabel`, `tabId`; the tab link is `/gallery/#<tabId>`: `#projects`,
`#kitchens`, `#baths`, `#functional-spaces`). Tabs switch without a page
reload; every tab's photos are in the page HTML. Page words (heading,
title, description, "photos", "View project", "Built by", "From", arrow,
separator) live in **`content/gallery-page.json`**.

Each project is one file, **`content/projects/<slug>.json`**, and gets a
card on PROJECTS and a page at `/projects/<slug>/` (added to the sitemap
by itself). Only projects with at least `minPhotosForProject` (3) photos
get a card and a page; singles and pairs go only on the category tabs.
Fields: `name` (rename "White Shaker Kitchen" and "Navy Bar" here),
`order`, `tags`, `badge` (on the card photo only), `description`,
`award` (`text` and `url`, the copper line on the page; `null` for none),
`title` and `metaDescription` (the page's search tags), `cover`, and
`rows`: each row is one photo (full width) or two (side by side; stacked
on phones), with an optional centered `caption`. Photos are named
`"<category>/<file>"` and must be listed in that category's file.

**Builder credit:** each project file has `"builder": ""`. Leave it empty
to show nothing; type a name and rebuild and both the card and the page
show "Built by <name>". No code change.

Old /gallery/kitchens/, /gallery/bathrooms/ and /gallery/functional-spaces/
pages still build and show the same photos as their tabs; nothing links
to them any more.

### As Featured In (home)

Under the "Formerly Artisan" line: kicker, title and two award cards,
all in **`content/awards.json`** (image, alt, heading, text, link label,
`url`). Each card has `"credit": ""`; type a name and rebuild and the
card shows "Photo courtesy of <name>" under its link. `schemaAwards` is
merged into the one business JSON-LD block as `award`, on the home page
only (Base.astro's `award` prop). The old "Phoenix, Arizona · ROC ·
Luxury general contractors and designers" line is gone from the home
page; the ROC stays in the footer.

Where the gallery, project pages and As Featured In depart from
`brand/reveal-brand-identity.html` (values are the tokens in the
"Gallery tabs, project cards, project pages" block of `tokens.css`):

- Two more weights load: Cormorant Garamond 400 (featured title, card
  and project names; brand headlines are 300) and Inter 600 (award card
  headings, the card badge, the award tag; brand uses no bold cut).
  Award card text and project descriptions are Inter Regular 400 (brand
  body is Light 300).
- Four colours not on the brand sheet: line `--color-line-light`
  #D9D2C7, warm grey text `--color-text-warm` #6B6560 (5.10:1), inactive
  tabs `--color-tab-muted` #8F8880 (3.11:1, under the 4.5:1 guideline),
  credit `--color-credit` #9A928A (2.72:1, under the guideline).
- Sizes off the type scale: tabs 11px, tags 10px, badge and award tag
  9px, captions 12px, builder 13px, card names 25px, project titles 42px
  (30px phones), featured title 38px (30px phones), award text 14.5px,
  award headings 16px. Caps tracking 0.2em to 0.26em (site caps: 0.12em).
- Gallery and project photos are cropped to 4:3 on tabs and cards (site
  cards were 3:2); award photos are square. Layout switches at 760px
  (site phones: 767.98px).
- On phones the tab row scrolls sideways rather than wrapping.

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
