# queerham.com: creative and motion direction

queerham is an LGBTQ+ news, legislative tracking and community hub for Alabama and the South, made in Birmingham.

## Concept: Modern Southern Zine + Civic Radar

- Confident, kinetic, unapologetic and deeply useful. Alt-weekly zine energy with high-craft civic data design.
- Avoid: traditional newspaper layouts, sterile SaaS templates, rainbow motifs, purple-blue gradients, Inter or Roboto, cookie-cutter three-column card grids, slow or decorative-only marquees, animation libraries.
- The `queerham` wordmark is the brand's Gilbert lettering. Gilbert Color (from the SVG-in-OpenType file, rendered as `src/assets/img/queerham-color.svg` so it shows in every browser) is used on purpose: HUD wordmark on hover, marquee markers and the footer wordmark. Gilbert Bold in one color everywhere else. Headlines use the display face below.

## Typography

- Display: Gilbert Bold (the brand font, one weight) for headlines, section names and big numbers such as the countdown and issue numbers. Tracking about -0.01em.
- Body and UI: Newsreader, 18px, for reading, buttons and the menu.
- Data and meta: IBM Plex Mono for bill numbers, countdowns, reading percentages and location tags, with tabular numerals.

## Color: Pantone 2027 "Birds of a Feather"

- Feather-gray paper `#F1EEE7` base, deep green-black ink `#10201F`. Only Aqua Splash `#85CED1` is a published hex; the other values are screen approximations of the named Pantone colors.
- Diode Blue `#2350C8`: the 2027 Session Watch countdown, active legislative tracking and urgent civic alerts. Paper text on blue fills.
- Aqua Splash `#85CED1`: LGBTQ+ Joy, community wins and active interactive highlights. Background only, always with ink text.
- Amphibious `#0E3B3A` for the Your Voices band; Gold Flake `#C99A2E` for the reader-support band; Feather Gray, Polished Turquoise, Celtic Glow and Willow are reserved for illustration and social graphics.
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
- queerham is a news site and a print project: stories, poems, essays, photos and art collected all year; zines through the year (Issue 01 for Pride 2027) collected into an annual book. Printed contributors get credit and a free copy. `/pages/zine` explains it; the share form on `/blogs/news#share` takes all five kinds plus a print-consent box.
- The home page is community-first: hero, Local help, Your Voices / The Zine (Amphibious band), LGBTQ+ Joy (Aqua Splash band), a doorway to the newsroom, then Guides 01 to 05. No news feeds on the home page except the Joy band.
- News lives on its own pages: `/pages/newsroom` (lead stories, The Latest, Alabama, Wider World) plus The Latest, States, Federal, Wider World and Stories. The nav "News" item lights up on all of them.
- Guides 01 to 05: oversized rows with monospace indices that invert on hover and expand on click.

## Working rules

- `DESIGN.md` is the locked system. Read it before changing a template or style.
- Keep every link, form field, id, data attribute and script hook. `site.js` and `feed.js` render the header, feeds, countdown and footer.
- Copy: never use em dashes; "LGBTQ+" in site copy; independent and community sources only; no personal political views.
- Test desktop (1440) and phone (390), light and dark, with Playwright before publishing. Preview branch `radar`; live branch `cloudflare`.

## Palette update (Jan 1, 2027)
The Birds of a Feather palette is replaced by a permanent palette built from the Gilbert Color wordmark (tokens at the top of `src/assets/issue.css`):
paper `#F4EFE6`, ink `#0E1A2B`, civic blue `#00299F` (news, Session Watch, links), joy magenta `#E04CBC` (the wordmark magenta #DA3AB3, nudged lighter so ink text passes contrast) (community and Joy, background only with ink text),
sun `#FFC843` (highlights, reader support), print orange `#FF6B00` (zine blocks only). Wordmark-only colors: `#00B3E3`, `#05CE7C`, `#DA2D2F`.
Each year's zine takes one issue accent; 2027 is Pantone Aqua Splash `#85CED1`.
