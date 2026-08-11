# Launch checklist — the honesty bar

The site does not go public (noindex does not come off) until every box is
checked. Each item exists because shipping it unfinished would put something
untrue or unowned in front of the trade.

- [ ] **Room category galleries populated with real photos.** Every image
      in the three category galleries — Kitchens, Bathrooms, Functional
      Spaces — is a generated placeholder. Replace with real project
      photography (`PHOTOS_NEEDED.md` is the shot list; README covers the
      swap — a photo is a file drop in `public/gallery/<category>/` plus
      one line in `content/galleries/<category>.json`).
- [ ] **Products tiles made real.** The seven door-profile tiles on
      /products/ are placeholder names ("Profile 01"…) and placeholder
      images — Luke's real profile names and light-box shots go into
      `content/profiles.json` + `public/images/profiles/`. The two cabinet
      style tiles need real photos in `public/images/styles/`
      (`content/styles.json` holds the names).
- [ ] **Hero replaced with Luke's purchased shot**
      (`public/images/hero.jpg` swap, then rebuild).
- [ ] **Real GC quotes added** to `content/quotes.json`
      (`[{ "quote": "...", "name": "...", "company": "..." }]`) — the
      "What contractors say" section un-hides itself on the next build.
      Until then the file stays `[]` and nothing renders.
- [ ] **Lead-time table numbers confirmed by Luke** as promises the shop
      holds.
- [ ] **artisan-cc.com references resolved** — the rebrand-day switch.
      Find them: `grep -rn "REVIEW" src` (the intake `email` in
      `src/config.ts` and the form-fallback address in
      `src/pages/request-a-bid.astro`).
- [ ] **Remove noindex** — the one-line delete in `src/layouts/Base.astro`
      (see README "Launch day"). This is last.
