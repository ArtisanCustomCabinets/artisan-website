# Launch checklist — the honesty gate

The site does not go public (noindex does not come off) until every box is
checked. Each item exists because shipping it unfinished would put something
untrue or unowned in front of the trade.

- [ ] **Gallery placeholders replaced with real projects.** The three
      shipped projects — North Scottsdale, Paradise Valley, Arcadia — are
      **FICTIONAL**, with generated placeholder images and invented specs.
      Replace with real projects, real photography, real specs
      (`PHOTOS_NEEDED.md` is the shot list; README covers the swap).
- [ ] **Hero replaced with Luke's purchased professional shot**
      (`public/images/hero.jpg` swap, then rebuild).
- [ ] **Real GC/designer quotes added** to `content/quotes.json`
      (`[{ "quote": "...", "name": "...", "company": "..." }]`) — or the
      file stays `[]` and the quote section stays hidden. No placeholder
      testimonial ever ships.
- [ ] **Lead-time table on /process/ confirmed by Luke** as promises the
      shop actually holds.
- [ ] **artisan-cc.com references resolved** — the rebrand-day email switch.
      Find them: `grep -rn "REVIEW" src` (the intake `email` in
      `src/config.ts` and the form-fallback address in
      `src/pages/request-a-bid.astro`).
- [ ] **About DRAFT copy reworked by Luke** (marked at the top of
      `src/pages/about.astro`).
- [ ] **Remove noindex** — the one-line delete in `src/layouts/Base.astro`
      (see README "Launch day"). This is last.
