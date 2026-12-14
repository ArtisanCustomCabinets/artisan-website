# Launch checklist — the honesty bar

The site does not go public (noindex does not come off) until every box is
checked. Each item exists because shipping it unfinished would put something
untrue or unowned in front of the trade.

- [x] **Room category galleries populated with real photos.** DONE
      2026-08-13 — purchased photography ingested: Kitchens (2), Bathrooms
      (2), Functional Spaces (4). Adding more is a file drop in
      `public/gallery/<category>/` plus one line in
      `content/galleries/<category>.json`.
- [x] **Products tiles made real.** DONE 2026-12-14: the door profile
      tiles are real (`content/profiles.json` + `public/images/profiles/`,
      Fully Customized keeps its line drawing). The cabinet style tiles
      were removed on 2026-12-08.
- [x] **Hero replaced with Luke's purchased shot.** DONE 2026-08-13 —
      #42 Kitchen on desktop, #102 Functional (portrait crop) on phones.
- [ ] **Real GC quotes added** (launched without, section hidden) to `content/quotes.json`
      (`[{ "quote": "...", "name": "...", "company": "..." }]`) — the
      "What contractors say" section un-hides itself on the next build.
      Until then the file stays `[]` and nothing renders.
- [x] **Lead-time table numbers confirmed by Luke** as promises the shop
      holds. DONE 2026-12-14, confirmed by Luke.
- [x] **artisan-cc.com references resolved.** DONE 2026-12-14: the
      `email` in `src/config.ts` is info@revealcabinetco.com; the form
      fallback on /request-a-bid/ already reads `SITE.emailPublic`.
- [x] **Remove noindex.** DONE 2026-12-14: removed from
      `src/layouts/Base.astro`; the site is public.
