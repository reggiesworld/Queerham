# Design: queerham (Radar edition)

The locked system. Every page reads it and shares it. Tokens live in `src/assets/radar.css`, loaded after `style.css`.

## System

- Concept: Modern Southern Zine + Civic Radar. A Birmingham alt-weekly that also runs the state's sharpest legislative tracker.
- Signature: the Session Watch card in the split hero, a hard-bordered module with an offset shadow, live countdown and status filters.
- Brief-locked choices (kept on purpose, scanners told to ignore): ink with one chartreuse accent, uppercase monospace tags, 01 to 05 indices, arrow on the primary action.

## Tokens

```css
:root {
  --bone: #F4F1EA; --bone-2: #EAE5D9; --ink: #111111; --ink-2: #3A3833; --muted: #5E5A52;
  --vermilion: #E63926; --vermilion-ink: #B3261A; --chartreuse: #C8F135;
  --line: 2px; --line-thin: 1.5px;
  --shadow: 4px 4px 0 var(--ink); --shadow-press: 2px 2px 0 var(--ink);
  --ease: cubic-bezier(0.2, 0, 0, 1); --fast: 150ms; --snap: 220ms;
  --font-display: "Syne", "Arial Black", sans-serif;
  --font-body: "Work Sans", "Helvetica Neue", Arial, sans-serif;
  --font-data: "JetBrains Mono", ui-monospace, Menlo, monospace;
  --font-mark: "Gilbert";
}
```

Dark ("after the show"): bone becomes ink `#111111` / `#1B1B1A`, ink becomes `#F1EDE4`, shadows become bone `4px 4px 0 #F1EDE4`, vermilion lifts to `#FF5A45`, chartreuse stays `#C8F135` with ink text.

## Fluid type

- Display XL (hero manifesto): `clamp(3rem, 8vw, 7rem)`, Syne 800, -0.03em, line-height 0.92.
- H1: `clamp(2.5rem, 6vw, 5rem)`. H2: `clamp(1.75rem, 3.4vw, 3rem)`. H3: `1.25rem` to `1.5rem`, Syne 700.
- Body: Work Sans 17px / 1.6. Small: 0.875rem. Data: JetBrains Mono 0.8125rem, uppercase allowed for tags only, tabular numerals.

## Breakpoints and grid

- 390 (phone), 760 (tablet), 1080 (desktop), container 1280px max with 20 / 32 / 48px gutters.
- Hero: 7 / 5 split from 1080, stacked below. News: 8 / 4. Directory: auto-fill cards, min 260px. One 24px gap everywhere.

## Components

- HUD: sticky ink bar. Wordmark left, menu, live `%` read-out and a vermilion `NN DAYS TO SESSION` badge right.
- Module: 2px ink border, bone fill, `--shadow`. Hover and active press 2px into the shadow (`translate(2px, 2px)`, `--shadow-press`).
- Buttons: primary is ink fill with bone text and offset shadow; on chartreuse and ink bands they invert. Square corners.
- Tags: JetBrains Mono, uppercase, 1.5px ink border, no radius.
- Bands: chartreuse (Joy) and ink (Your Voices) are full-bleed; news sits on bone.
- Guides: `details` rows, mono index at display size; the row inverts on hover; click expands a preview and link.

## Motion

- 150 to 220ms, transform, opacity and colors only. No marquee, no preloader, no custom cursor, no scroll reveals. Under reduced motion every transition is instant.
