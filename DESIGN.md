# Design: queerham

The locked system. Every page reads this first and shares it. Change it on purpose; this file is the rule. Tokens live in `src/assets/editorial.css`, which loads after `style.css` and is the source of truth.

## System

- Genre: editorial. A civic newsroom with a Southern voice: ProPublica and The Texas Tribune for authority, The Bitter Southerner for warmth.
- Concept: **The Desk.** queerham reads like an independent paper's front page with a live legislative desk beside it. Broadsheet hairlines do the separating; color is reserved for meaning.
- Signature: the Session Watch desk. A tabular monospace countdown, a dated calendar with status badges, set beside the lead story on the first screen.
- Theme: custom, locked by the art direction brief in `CLAUDE.md` (brief wins: the paper and clay palette and the 01 to 05 guide numerals are requested, not defaults).

## Tokens

```css
:root {
  --paper: #F7F5F0;   /* archival newsprint, the page */
  --paper-2: #EFEBE2; /* culture and community surface shift */
  --paper-3: #E6EEE9; /* pine wash: LGBTQ+ Joy, local help */
  --ink: #141413;     /* all type */
  --ink-2: #3B3A36;   /* decks and secondary copy */
  --muted: #625F58;   /* meta, timestamps (AA on paper) */
  --rule: #D8D3C8;    /* 1px hairlines */
  --rule-strong: #141413;
  --clay: #C84B31;    /* Session Watch and urgent legislative alerts only */
  --clay-ink: #9C3520;/* clay text on paper (AA) */
  --pine: #1E4D3B;    /* LGBTQ+ Joy and community resources */
  --accent: var(--clay-ink); /* links, focus, the one action color */
  --focus: #1F4FD1;   /* focus ring: cobalt, never confused with status */
  --font-display: "Newsreader", Georgia, serif;
  --font-body: "Public Sans", "Helvetica Neue", Arial, sans-serif;
  --font-data: "IBM Plex Mono", ui-monospace, Menlo, monospace;
  --font-mark: "Gilbert";  /* the wordmark only */
  --hair: 1px;  --radius: 0;  --shadow: none;
}
```

Dark mode ("after hours"): paper `#121311`, paper-2 `#1A1B18`, paper-3 `#15211B`, ink `#ECE8DF`, muted `#A29E94`, rule `#34332E`, clay `#E26A4E`, pine `#6FB393`, focus `#8AA9FF`.

## Type

- Headlines: Newsreader 600 to 700, optical size 36 to 72, tight leading, `text-wrap: balance`. Heads are one weight and one color; never an italic or colored word inside a head.
- Body and interface: Public Sans 400 at 17px / 1.6. Labels, nav, meta and table heads are Public Sans 600 a step smaller, sentence case, untracked.
- Data: IBM Plex Mono with `tabular-nums` for bill numbers, the session countdown, timestamps, dates in the calendar and the reading tracker. Never for prose labels.
- Scale (rem): 0.8125 / 0.9375 / 1.0625 / 1.25 / 1.625 / 2.25 / 3.25 / 4.5.

## Grid

- Container 1240px max, centred, 20px gutters on phones and 40px from 760px. At 1920 the gutters grow; the measure does not.
- Front page: 12 columns, 32px column gap everywhere, columns separated by 1px vertical rules. Lead 8 / desk 4; Latest 8 / Alabama 4; culture band 7 / 5; guides as an asymmetric index (one tall lead entry, four stacked).
- Spacing on a 4px scale: 4, 8, 12, 16, 24, 32, 48, 64, 96.

## Components

- Masthead: the Gilbert wordmark centred between a double hairline; dateline row in mono; the live reading tracker (`0%` to `100%`, mono) at the right of the menu bar with a 2px ink progress line.
- Section head: a 2px ink rule over the section name in Newsreader; actions are plain text links ("All headlines"), never with glued arrows.
- Status badge: square corners, 1px border, mono 12px, sentence case: `Open` (pine), `Next` (clay), `Watching`, `Law`, `Stopped`.
- Civic index (local help): a ruled table. Name in Newsreader, what they do, where, when. Tags are bordered rectangles, not pills.
- Story list: hairline between items, mono timestamp column, Newsreader headline, source in Public Sans.
- Callouts: 1px border on paper-2. No dashed outlines, no side stripes, no shadows.
- Buttons: one primary style, ink fill on paper, square, 44px tall; secondary is a 1px ink outline.
- Sources: a hairline-topped list in a smaller size, set as a citation block.

## States and motion

- Every interactive element: hover (underline or rule shift), `:focus-visible` (2px cobalt ring, instant), active (ink inverts).
- Motion is still: no preloader, no custom cursor, no reveal-on-scroll. The ticker pauses on hover and stops under reduced motion.
- `overflow-x: clip` on html and body.

## Do and don't

- Do let hairlines and type carry hierarchy; spend color only on clay (legislative urgency) and pine (joy, community).
- Don't use rainbow gradients, purple or pink palettes, Inter or Roboto, icon cards, rounded pills, drop shadows, tracked all-caps labels, middle-dot meta strings or arrows glued to links.
