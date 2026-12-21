# queerham.com

A static site built with Eleventy and hosted free on Cloudflare Pages. Every push to the `cloudflare` branch redeploys it.

## Where things live

- `src/pages/` has one file per page.
- `src/stories/` has one file per story. The address is `/blogs/news/` plus the file name.
- `src/assets/style.css` is the look. `site.js` runs the menu, dark mode, feeds and footer. `feed.js` tags and shows headlines. `support.js` holds the Stripe links.
- `functions/api/story.js` receives the "Share your story" form and saves it to the private D1 database `queerham-stories`.
- Headlines come from the separate `queerham-feed` Cloudflare Worker.

Cloudflare Pages build settings: build command `npx @11ty/eleventy`, output directory `_site`.

## Publish a story

Add `src/stories/your-story-name.html`:

```
---
title: "Headline"
date: 2027-01-05T15:00:00Z
type: news
places: ["Alabama", "Legislature"]
description: "One or two sentence summary."
---
<p>The story.</p>
```

`type` is `news`, `explainer`, `take` (Perspective) or `voices` (Your Voices, which also needs `byline: "Name"`). Stories with `Legislature` in `places` also show on Session Watch. End with a `<div class="sources">` block. Add `archived: true` to keep an old story off the home page, and `updated: "date"` plus a dated note when you change one.

## Preview before publishing

Push to the `refresh` branch and deploy it to see changes at refresh.queerham.pages.dev. Merge into `cloudflare` to publish.
