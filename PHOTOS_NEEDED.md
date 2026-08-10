# Photography shot list — ordered by impact

Every image on the site is a generated placeholder. This list is ordered by
what unlocks the most: **Tier 1 makes the Home page and Gallery cards real,
Tier 2 fills the project stories, Tier 3 finishes About.** Shoot in that
order and the site gets credible fastest.

To swap a photo in: drop the file over the same path, delete that folder's
stale `*.w480/w800/w1200/w1800.*` variant files, and `npm run build`
regenerates all responsive sizes (see README).

**House rules for every shot:** minimum 2400px wide, landscape 3:2 unless
noted, natural light preferred, no people or client-identifying items in
project frames (projects are anonymous). Alt-text convention when updating
JSON: `"[species] [door style] [room], [finish] — Phoenix custom cabinetry"`.

**Shot types:** `project hero` (the room, wide, composed) · `detail` (tight
on joinery, grain, reveals, hardware) · `shop` (floor, benches, finishing) ·
`portrait` (people). No `crew` slot exists yet — if you shoot the crew while
the photographer is booked, it slots into a future About expansion.

---

## Tier 1 — unlocks Home + every Gallery card (4 shots)

| # | File | Where it shows | Dimensions | Shot |
|---|------|----------------|-----------|------|
| 1 | `public/images/hero.jpg` | Home full-screen hero — the first thing every visitor sees | 2560×1707+ (crops to viewport; keep subject centered, darker frames carry the parchment logo overlay best) | **project hero** — the single best full-bleed kitchen or great room |
| 2 | `public/work/north-scottsdale-whole-home/01.jpg` | Home lead card + gallery card + project lead | 2400×1600 | **project hero** — rift-oak slab kitchen, wide |
| 3 | `public/work/paradise-valley-kitchen-study/01.jpg` | Home card + gallery card + project lead | 2400×1600 | **project hero** — walnut inset kitchen, wide |
| 4 | `public/work/arcadia-guest-house/01.jpg` | Home card + gallery card + project lead | 2400×1600 | **project hero** — painted Shaker kitchenette |

## Tier 2 — fills the three project stories (12 shots)

**Whole-Home, North Scottsdale** (`public/work/north-scottsdale-whole-home/`) — rift-sawn white oak, slab, natural matte:

| # | File | Layout | Dimensions | Shot |
|---|------|--------|-----------|------|
| 5 | `02.jpg` | half-pair | 2400×1600 | **detail** — butler's pantry, appliance garage open |
| 6 | `03.jpg` | half-pair | 2400×1600 | **detail** — primary bath floating double vanity |
| 7 | `04.jpg` | full | 2400×1600 | **project hero** — office wall-to-wall built-ins |
| 8 | `05.jpg` | half-pair | 2400×1600 | **detail** — mudroom lockers |
| 9 | `06.jpg` | half-pair | 2400×1600 | **detail** — grain-matched drawer fronts, continuous grain readable |

**Kitchen & Study, Paradise Valley** (`public/work/paradise-valley-kitchen-study/`) — black walnut, flat-panel inset, clear satin:

| # | File | Layout | Dimensions | Shot |
|---|------|--------|-----------|------|
| 10 | `02.jpg` | half-pair | 2400×1600 | **detail** — scullery storage wall |
| 11 | `03.jpg` | half-pair | 2400×1600 | **detail** — island waterfall panel, mitered return |
| 12 | `04.jpg` | full | 2400×1600 | **project hero** — study shelving |
| 13 | `05.jpg` | full | 2400×1600 | **detail** — inset door + hinge showing the 3/32" reveal (the brand's namesake shot — make it count) |

**Guest House, Arcadia** (`public/work/arcadia-guest-house/`) — paint-grade maple, Shaker, sprayed enamel:

| # | File | Layout | Dimensions | Shot |
|---|------|--------|-----------|------|
| 14 | `02.jpg` | half-pair | 2400×1600 | **detail** — guest bath furniture-toe vanity |
| 15 | `03.jpg` | half-pair | 2400×1600 | **detail** — media wall, Shaker over open shelving |
| 16 | `04.jpg` | full | 2400×1600 | **detail** — door stile-and-rail corner, finish quality |

## Tier 3 — finishes the About page (2 shots)

| # | File | Where it shows | Dimensions | Shot |
|---|------|----------------|-----------|------|
| 17 | `public/images/shop.jpg` | About, full width under the story | 2400×1600 | **shop** — the floor in honest working order: benches, casework mid-build, good light |
| 18 | `public/images/portrait.jpg` | About, beside "Luke Eigsti, Principal" | 1600×2000 (4:5 portrait) | **portrait** — Luke in the shop, natural light, no posing |

`public/og.jpg` (the 1200×630 share image) is generated from the logo by
`scripts/generate-brand-assets.mjs` — no photograph needed.
