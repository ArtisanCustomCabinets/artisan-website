# Photography shot list — ordered by impact

Every image on the site is a generated placeholder. This list is ordered by
what unlocks the most: **Tier 1 makes the Home hero and the three Gallery
category cards real, Tier 2 fills the category grids, Tier 3 is the
light-box profile shoot for /products/.** Shoot in that order and the site
gets credible fastest.

To swap a photo in: drop the file over the same path, delete that folder's
stale `*.w480/w800/w1200/w1800.*` variant files, and `npm run build`
regenerates all responsive sizes (see README). To ADD a photo to a category:
drop a new file in `public/gallery/<category>/` and add one line to
`content/galleries/<category>.json`.

**House rules for every shot:** minimum 2400px wide, landscape 3:2 unless
noted, natural light preferred, no people or client-identifying items in
project frames (projects stay anonymous). Alt-text convention when updating
JSON: `"[species] [door style] [room], [finish] — Phoenix custom cabinetry"`.

---

## Tier 1 — unlocks Home + all three Gallery category cards (5 shots)

| # | File | Where it shows | Dimensions | Shot |
|---|------|----------------|-----------|------|
| 1 | `public/images/hero.jpg` | Home full-screen hero, desktop — the first thing every visitor sees (Luke is purchasing a professional shot for this slot) | 2560×1707+ (crops to viewport; keep subject centered, darker frames carry the parchment headline best) | **project hero** — the single best full-bleed kitchen or great room |
| 1b | `public/images/hero-mobile.jpg` | Home hero at PHONE widths (art-directed portrait slot) | 1440×2160+ portrait (2:3) — a portrait CROP of the hero shot works; darker frames carry the parchment headline | **project hero** — same scene as the hero, framed for a vertical screen |
| 2 | `public/gallery/kitchens/01.jpg` | Kitchens category card + grid lead | 2400×1600 | **project hero** — the best kitchen, wide and composed |
| 3 | `public/gallery/bathrooms/01.jpg` | Bathrooms category card + grid lead | 2400×1600 | **project hero** — the best bath vanity or full bath |
| 4 | `public/gallery/functional-spaces/01.jpg` | Functional Spaces category card + grid lead | 2400×1600 | **project hero** — office built-ins, pantry, or mudroom, wide |

## Tier 2 — fills the three category grids (13 shots)

**Kitchens** (`public/gallery/kitchens/`) — 5 more:

| # | File | Dimensions | Shot |
|---|------|-----------|------|
| 5 | `02.jpg` | 2400×1600 | **project hero** — a second full kitchen, different species/finish than 01 |
| 6 | `03.jpg` | 2400×1600 | **detail** — island, waterfall or furniture detail |
| 7 | `04.jpg` | 2400×1600 | **detail** — door/drawer front, grain or finish quality readable |
| 8 | `05.jpg` | 2400×1600 | **detail** — appliance garage, pantry pull-outs, or interior fittings |
| 9 | `06.jpg` | 2400×1600 | **project hero or detail** — third kitchen or best remaining kitchen frame |

**Bathrooms** (`public/gallery/bathrooms/`) — 3 more:

| # | File | Dimensions | Shot |
|---|------|-----------|------|
| 10 | `02.jpg` | 2400×1600 | **detail** — floating or furniture-toe vanity |
| 11 | `03.jpg` | 2400×1600 | **detail** — double vanity or linen tower |
| 12 | `04.jpg` | 2400×1600 | **detail** — powder bath or bath storage detail |

**Functional Spaces** (`public/gallery/functional-spaces/`) — 5 more:

| # | File | Dimensions | Shot |
|---|------|-----------|------|
| 13 | `02.jpg` | 2400×1600 | **project hero** — office or study built-ins |
| 14 | `03.jpg` | 2400×1600 | **detail** — mudroom lockers |
| 15 | `04.jpg` | 2400×1600 | **detail** — butler's pantry or scullery |
| 16 | `05.jpg` | 2400×1600 | **detail** — media wall or living built-ins |
| 17 | `06.jpg` | 2400×1600 | **detail** — laundry, closet system, or bar |

Categories hold any number of photos — shoot more than the slots above and
add them with a file drop + one content line each.

## Tier 3 — /products/ tiles (9 shots)

**Cabinet styles** (`public/images/styles/`) — square 1:1, minimum
1200×1200, the two tiles sit side by side and should match in lighting
and framing:

| # | File | Tile |
|---|------|------|
| 18 | `public/images/styles/full-access.jpg` | Full Access Cabinetry |
| 19 | `public/images/styles/integrated-pull.jpg` | Integrated Pull Full Access Cabinetry |

**Door profiles** (`public/images/profiles/`) — Luke's light-box door
sample shoot. **Square 1:1, minimum 1200×1200, consistent lighting and
framing across all seven** — the tiles sit in one grid and read as a set.
Same door position, same distance, same light.

| # | File | Tile |
|---|------|------|
| 20 | `public/images/profiles/profile-01.jpg` | Profile 01 (rename in `content/profiles.json` when real names land) |
| 21 | `public/images/profiles/profile-02.jpg` | Profile 02 |
| 22 | `public/images/profiles/profile-03.jpg` | Profile 03 |
| 23 | `public/images/profiles/profile-04.jpg` | Profile 04 |
| 24 | `public/images/profiles/profile-05.jpg` | Profile 05 |
| 25 | `public/images/profiles/profile-06.jpg` | Profile 06 |
| 26 | `public/images/profiles/profile-07.jpg` | Profile 07 |

## Team — Our Process page (1 shot)

| # | File | Where it shows | Dimensions | Shot |
|---|------|----------------|-----------|------|
| 27 | `public/images/team-luke.jpg` | "Our Team" on /process/ | 1200×1500 (4:5 portrait, larger fine) | **portrait** — crisp professional portrait of Luke, neutral background (current stand-in is initials on parchment, never a stock face) |

`public/og.jpg` (the 1200×630 share image) is generated from the logo by
`scripts/generate-brand-assets.mjs` — no photograph needed.
