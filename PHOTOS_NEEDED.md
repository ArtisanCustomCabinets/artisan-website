# Photography shot list

**2026-08-13: the purchased photography is IN.** Both hero slots and all
three gallery categories now carry real photos. What remains below is the
/products/ tile shoot (door profiles + cabinet styles), Luke's portrait,
and optional gallery fill — the galleries hold any number of photos, so
more shots are always a file drop + one content line each.

To swap a photo: drop the file over the same path, delete that folder's
stale `*.w480/w800/w1200/w1800.*` variant files, and `npm run build`
regenerates all responsive sizes (see README). To ADD a gallery photo:
drop a new file in `public/gallery/<category>/` and add one line to
`content/galleries/<category>.json`.

**House rules for every shot:** minimum 2400px wide, natural light
preferred, no people or client-identifying items in project frames
(projects stay anonymous). Alt-text convention:
`"[species] [door style] [room], [finish] — Phoenix custom cabinetry"`.

---

## DONE — filled with purchased photography (2026-08-13)

| Slot | File | Source photo |
|------|------|--------------|
| Home hero, desktop | `public/images/hero.jpg` | #42 Kitchen (6720×4480) |
| Home hero, phone (portrait) | `public/images/hero-mobile.jpg` | #102 Functional, center-cropped to 2:3 |
| Kitchens 01 (card + lead) | `public/gallery/kitchens/01.jpg` | #42 Kitchen (deliberate double with the hero) |
| Kitchens 02 | `public/gallery/kitchens/02.jpg` | #56 Kitchen |
| Bathrooms 01 (card + lead) | `public/gallery/bathrooms/01.jpg` | #1 Vanity |
| Bathrooms 02 | `public/gallery/bathrooms/02.jpg` | #63 Vanity |
| Functional Spaces 01 (card + lead) | `public/gallery/functional-spaces/01.jpg` | #102 Functional (deliberate double with the mobile hero) |
| Functional Spaces 02 | `public/gallery/functional-spaces/02.jpg` | #2 Functional |
| Functional Spaces 03 | `public/gallery/functional-spaces/03.jpg` | #3 Functional |
| Functional Spaces 04 | `public/gallery/functional-spaces/04.jpg` | #83 Functional |

## STILL NEEDED — /products/ tiles (9 shots)

**Cabinet styles** (`public/images/styles/`) — square 1:1, minimum
1200×1200, the two tiles sit side by side and should match in lighting
and framing:

| # | File | Tile |
|---|------|------|
| 1 | `public/images/styles/full-access.jpg` | Full Access Cabinetry |
| 2 | `public/images/styles/integrated-pull.jpg` | Integrated Pull Full Access Cabinetry |

**Door profiles** (`public/images/profiles/`) — Luke's light-box door
sample shoot. **Square 1:1, minimum 1200×1200, consistent lighting and
framing across all seven** — the tiles sit in one grid and read as a set.
Same door position, same distance, same light.

| # | File | Tile |
|---|------|------|
| 3 | `public/images/profiles/profile-01.jpg` | Profile 01 (rename in `content/profiles.json` when real names land) |
| 4 | `public/images/profiles/profile-02.jpg` | Profile 02 |
| 5 | `public/images/profiles/profile-03.jpg` | Profile 03 |
| 6 | `public/images/profiles/profile-04.jpg` | Profile 04 |
| 7 | `public/images/profiles/profile-05.jpg` | Profile 05 |
| 8 | `public/images/profiles/profile-06.jpg` | Profile 06 |
| 9 | `public/images/profiles/profile-07.jpg` | Profile 07 |

## STILL NEEDED — team portrait (1 shot)

| # | File | Where it shows | Dimensions | Shot |
|---|------|----------------|-----------|------|
| 10 | `public/images/team-luke.jpg` | "Our Team" on /process/ | 1200×1500 (4:5 portrait, larger fine) | **portrait** — crisp professional portrait of Luke, neutral background (current stand-in is initials on parchment, never a stock face) |

## OPTIONAL — gallery fill, whenever more photography lands

Kitchens holds 2 photos, Bathrooms 2, Functional Spaces 4. More per
category always helps the credibility check — wide project heroes and
tight joinery/finish details both work. Landscape 3:2 sits best in the
grid but portrait mixes fine.

`public/og.jpg` (the 1200×630 share image) is generated from the logo by
`scripts/generate-brand-assets.mjs` — no photograph needed.
