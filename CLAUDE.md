# queerham.com: creative and motion direction

queerham is an LGBTQ+ news, legislative tracking and community hub for Alabama and the South, made in Birmingham.

## Concept: Modern Southern Zine + Civic Radar

- Confident, kinetic, unapologetic and deeply useful. Alt-weekly zine energy with high-craft civic data design.
- Avoid: traditional newspaper layouts, sterile SaaS templates, rainbow motifs, purple-blue gradients, Inter or Roboto, cookie-cutter three-column card grids, slow decorative marquees, animation libraries.
- The `queerham` wordmark is the brand's Gilbert lettering. Headlines use the display face below.

## Typography

- Display: Syne 700 to 800, tracking -0.03em, oversized for major headlines.
- Body: Work Sans.
- Data and meta: JetBrains Mono for bill numbers, countdowns, reading percentages and location tags, with tabular numerals.

## Color: Electric Southern Earth

- Bone `#F4F1EA` base, obsidian ink `#111111`.
- Signal vermilion `#E63926`: urgent civic alerts, the 2027 Session Watch countdown and active legislative tracking only.
- Electric chartreuse `#C8F135`: LGBTQ+ Joy, community wins and active interactive highlights. A background color only; never chartreuse text on bone.
- Tactile craft: 2px solid ink borders and offset solid shadows (`4px 4px 0 #111111`) on key interactive modules. No blurred shadows.
- Every color and font goes through a token in `src/assets/radar.css`.

## Motion

- Fast: 150 to 220ms, `cubic-bezier(0.2, 0, 0, 1)`. Transform and opacity only.
- Physical press: buttons and cards translate 2px, 2px into their offset shadow on hover and active.
- Respect `prefers-reduced-motion` everywhere.

## Signature components

- Sticky civic HUD: wordmark, live scroll percentage and a live "days to session" badge for Feb. 2.
- Alabama Radar split hero: manifesto and "What is law in Alabama now" on the left; the Session Watch 2027 card on the right with the countdown, prefiling status and quick-jump status filters.
- Local help: a filterable directory with monospace tags and clear action links.
- Rhythm: bone and ink news feeds (The Latest, Wider World) alternate with full-bleed chartreuse (LGBTQ+ Joy) and ink (Your Voices) bands.
- Guides 01 to 05: oversized rows with monospace indices that invert on hover and expand on click.

## Working rules

- `DESIGN.md` is the locked system. Read it before changing a template or style.
- Keep every link, form field, id, data attribute and script hook. `site.js` and `feed.js` render the header, feeds, countdown and footer.
- Copy: never use em dashes; "LGBTQ+" in site copy; independent and community sources only; no personal political views.
- Test desktop (1440) and phone (390), light and dark, with Playwright before publishing. Preview branch `radar`; live branch `cloudflare`.
