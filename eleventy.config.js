import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const MONTHS = ["Jan.", "Feb.", "March", "April", "May", "June", "July", "Aug.", "Sept.", "Oct.", "Nov.", "Dec."];
const TYPES = { news: "News", take: "Perspective", explainer: "Explainer", voices: "Your Voices" };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Safe to print inside a <script> tag.
const json = (v) => JSON.stringify(v).replace(/</g, "\\u003c");
const clean = (url) => url.replace(/\.html$/, "");
// Alabama's calendar date, so nothing shifts a day at build time.
const central = (d) => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date(d));

export default function (config) {
  config.addPassthroughCopy("src/assets");
  config.addPassthroughCopy("src/_headers");
  config.addPassthroughCopy("src/_redirects");

  config.addCollection("stories", (api) => api.getFilteredByGlob("src/stories/*.html").sort((a, b) => b.date - a.date));

  config.addFilter("bust", (p) => `${p}?v=${createHash("sha1").update(readFileSync("src" + p)).digest("hex").slice(0, 8)}`);
  config.addFilter("json", json);
  config.addFilter("clean", clean);
  config.addFilter("typeName", (t) => TYPES[t] || "News");
  config.addFilter("isoDay", central);
  config.addFilter("isoTime", (d) => new Date(d).toISOString());
  config.addFilter("apDate", (d) => { const [y, m, day] = central(d).split("-").map(Number); return `${MONTHS[m - 1]} ${day}, ${y}`; });
  config.addFilter("withScope", (list, s) => (list || []).filter((p) => (p.data.places || []).includes(s)));
  config.addFilter("postList", (list) => json((list || []).slice(0, 50).map((p) => ({
    slug: p.fileSlug, url: clean(p.url), title: esc(p.data.title), type: p.data.type, date: central(p.date),
    scope: p.data.places || [], dek: esc(p.data.description), ...(p.data.byline ? { byline: esc(p.data.byline) } : {}), ...(p.data.archived ? { archived: true } : {})
  }))));
  // Whole days left at build time. site.js keeps it right after that.
  config.addShortcode("days", (to) => { const n = Math.round((Date.parse(to) - Date.parse(central(new Date()))) / 864e5); return n > 0 ? String(n) : n === 0 ? "Today" : "0"; });

  return { dir: { input: "src", output: "_site" }, htmlTemplateEngine: false };
}
