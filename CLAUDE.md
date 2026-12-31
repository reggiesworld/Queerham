# queerham.com: art direction

queerham is an independent LGBTQ+ news, legislative tracking and civic guide publication for Alabama and the South. Every design decision should make it read as a flagship independent newsroom, never as a template.

## Editorial identity

- The authority of investigative civic journalism (ProPublica, The Texas Tribune), paired with warm, grounded Southern editorial character (The Bitter Southerner).
- Never: rainbow gradients, generic purple or pink "AI startup" palettes, Inter or Roboto, stock SaaS three-column icon cards, heavy drop shadows, rounded pill chips.
- The `queerham` wordmark is set in Gilbert and stays.

## Typography

- Headlines: a high-contrast editorial serif (Newsreader at display optical sizes).
- Body copy and interface: a clean grotesque sans (Public Sans).
- Data: a technical monospace (IBM Plex Mono) for bill numbers, session countdowns, timestamps and the reading progress indicator. Use tabular numerals for anything that counts or updates.

## Color and surface

- Paper `#F7F5F0`, ink `#141413`, hairline rules `#D8D3C8` at 1px, separating sections like a broadsheet.
- Clay `#C84B31`: urgent legislative alerts and Session Watch only.
- Pine `#1E4D3B`: LGBTQ+ Joy and community resources.
- Every color and font goes through a token in `src/assets/editorial.css`. No literal colors past the token block.

## Information architecture

- Masthead: the wordmark plus the live scroll-percentage reading tracker, print meets digital.
- Alabama home base and Session Watch: an authoritative live legislative desk. Tabular countdown, clear status badges.
- Local help: a scannable civic index with hairline borders and location and schedule tags.
- Hard news and trackers (The Latest, Wider World) differ from culture and community (LGBTQ+ Joy, Your Voices) by typographic hierarchy and subtle surface shifts, not shadows.
- Guides 01 to 05: an asymmetric editorial index with large monospace numerals and hairline dividers.

## Working rules

- `DESIGN.md` is the locked design system. Read it before changing any template or style.
- Keep every link, form field, id, data attribute and script hook. `site.js` and `feed.js` render the header, feeds, ticker, countdown and footer.
- Copy rules: never use em dashes; write "LGBTQ+" in site copy (the brand name queerham stays); independent and community sources only; no personal political views.
- Test desktop (1440) and phone (390) in light and dark mode with Playwright before publishing. Preview on the `editorial` branch; `cloudflare` is the live branch.
