# Design: queerham (Radar edition)

The locked system. Every page reads it and shares it. Tokens live in `src/assets/radar.css`, loaded after `style.css`.

## System

- Concept: Modern Southern Zine + Civic Radar. A Birmingham alt-weekly that also runs the state's sharpest legislative tracker.
- Signature: the Session Watch card in the split hero, a hard-bordered module with an offset shadow, live countdown and status filters.
- Brief-locked choices (kept on purpose, scanners told to ignore): Birds of a Feather accents on ink and paper, uppercase monospace tags, 01 to 05 indices, arrow on the primary action.

## Tokens

```css
:root {
  --bone: #F1EEE7; --bone-2: #E4DED2; --ink: #10201F; --ink-2: #3A3833; --muted: #5E5A52;
  --diode-blue: #2350C8; --aqua-splash: #85CED1; --amphibious: #0E3B3A; --gold-flake: #C99A2E; --focus: #1D44AE;
  --line: 2px; --line-thin: 1.5px;
  --shadow: 4px 4px 0 var(--ink); --shadow-press: 2px 2px 0 var(--ink);
  --ease: cubic-bezier(0.2, 0, 0, 1); --fast: 150ms; --snap: 220ms;
  --font-display: "Gilbert", "Arial Rounded MT Bold", sans-serif;
  --font-body: "Newsreader", Georgia, serif;
  --font-data: "IBM Plex Mono", ui-monospace, Menlo, monospace;
  --font-mark: "Gilbert";
}
```

Dark ("after the show"): bone becomes ink `#111111` / `#1B1B1A`, ink becomes `#F1EDE4`, shadows become bone `4px 4px 0 #F1EDE4`, Diode Blue lifts to `#8FA8FF` for text, Aqua Splash stays `#85CED1` with ink text.

## Fluid type

- Display XL (hero manifesto): `clamp(3rem, 8vw, 7rem)`, Gilbert 700, -0.01em, line-height 0.92.
- H1: `clamp(2.5rem, 6vw, 5rem)`. H2: `clamp(1.75rem, 3.4vw, 3rem)`. H3: `1.25rem` to `1.5rem`, Gilbert 700.
- Body: Newsreader 18px / 1.6. Small: 0.875rem. Data: IBM Plex Mono 0.8125rem, uppercase allowed for tags only, tabular numerals.

## Breakpoints and grid

- 390 (phone), 760 (tablet), 1080 (desktop), container 1280px max with 20 / 32 / 48px gutters.
- Hero: 7 / 5 split from 1080, stacked below. News: 8 / 4. Directory: auto-fill cards, min 260px. One 24px gap everywhere.

## Components

- HUD: sticky ink bar. Wordmark left, menu, live `%` read-out and a Diode Blue `NN DAYS TO SESSION` badge right.
- Module: 2px ink border, bone fill, `--shadow`. Hover and active press 2px into the shadow (`translate(2px, 2px)`, `--shadow-press`).
- Buttons: primary is ink fill with bone text and offset shadow; on aqua and deep-green bands they invert. Square corners.
- Tags: IBM Plex Mono, uppercase, 1.5px ink border, no radius.
- Bands: Aqua Splash (Joy) and ink (Your Voices) are full-bleed; news sits on bone.
- Guides: `details` rows, mono index at display size; the row inverts on hover; click expands a preview and link.

## Motion

- 150 to 220ms, transform, opacity and colors only. Marquees (fast, pausable on hover, static under reduced motion): the community strip under the hero, the Diode Blue Session Watch strip, and the headline ticker on news pages. Small details move: countdown rolls up, section rules draw in, the HUD badge pulses, arrows nudge, cards tilt, guide "+" turns. No preloader, no custom cursor. Under reduced motion every transition is instant.

## Palette update (Jan 1, 2027)
The Birds of a Feather palette is replaced by a permanent palette built from the Gilbert Color wordmark (tokens at the top of `src/assets/issue.css`):
paper `#F4EFE6`, ink `#0E1A2B`, civic blue `#00299F` (news, Session Watch, links), joy magenta `#E04CBC` (the wordmark magenta #DA3AB3, nudged lighter so ink text passes contrast) (community and Joy, background only with ink text),
sun `#FFC843` (highlights, reader support), print orange `#FF6B00` (zine blocks only). Wordmark-only colors: `#00B3E3`, `#05CE7C`, `#DA2D2F`.
Each year's zine takes one issue accent; 2027 is Pantone Aqua Splash `#85CED1`.
