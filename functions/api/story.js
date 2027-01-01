/*
  "Share your story" form (Stories page and The Zine page).
  Saves each submission to the private D1 database "queerham-stories" (binding: STORIES). Nothing here is ever public.
  Photos and art go to private storage (binding: UPLOADS, a KV namespace for now; swap putFile() for R2 later).
  No IP address, browser details or location are saved, on purpose.
*/
const STATES = ["Alabama", "Georgia", "Florida", "Tennessee", "Mississippi", "South Carolina", "North Carolina", "Louisiana", "Kentucky", "Texas", "Arkansas", "Virginia", "West Virginia", "Oklahoma", "Somewhere else"];
const KINDS = ["story", "poem", "essay", "photo", "art"];
const VISUAL = ["photo", "art"];
const FILE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif", "image/tiff", "application/pdf"];
const MAX_FILES = 3;
const MAX_FILE_BYTES = 20 * 1024 * 1024;
const MAX_BYTES = MAX_FILES * MAX_FILE_BYTES + 100000;

function reply(request, status, message) {
  const wantsJson = (request.headers.get("accept") || "").includes("application/json");
  const headers = { "cache-control": "no-store" };
  if (wantsJson) return Response.json({ ok: status === 200, message }, { status, headers });
  return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Share your story | queerham</title><body style="font:18px Georgia,serif;max-width:560px;margin:60px auto;padding:0 20px"><p>${message}</p><p><a href="/blogs/news#share">Back to Stories</a></p>`, { status, headers: { ...headers, "content-type": "text/html; charset=utf-8" } });
}

async function putFile(env, key, file) {
  // KV values can be up to 25 MB. To move to R2: return env.UPLOADS_R2.put(key, file.stream(), { httpMetadata: { contentType: file.type } });
  await env.UPLOADS.put(key, await file.arrayBuffer(), { metadata: { type: file.type, name: file.name, bytes: file.size } });
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return reply(request, 403, "Please send your story from queerham.com.");
  if (Number(request.headers.get("content-length") || 0) > MAX_BYTES) return reply(request, 413, "That is too big for the form. Send up to 3 files, 20 MB each.");
  let form;
  try { form = await request.formData(); } catch { return reply(request, 400, "That did not go through. Please try again."); }
  const get = (k, max) => String(form.get(k) || "").trim().slice(0, max);
  // Only bots fill in the hidden box.
  if (get("_gotcha", 10)) return reply(request, 200, "Got it. Thank you.");
  const kind = KINDS.includes(get("kind", 10)) ? get("kind", 10) : "story";
  const s = { name: get("name", 60), email: get("email", 200), city: get("city", 60), state: get("state", 40), headline: get("headline", 120), story: get("story", 40000) };
  const files = form.getAll("files").filter((f) => f && typeof f === "object" && f.size > 0);
  const visual = VISUAL.includes(kind);
  if (!s.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email) || !STATES.includes(s.state) || get("consent", 5) !== "yes" || (!visual && !s.story) || (visual && !files.length)) {
    return reply(request, 400, visual ? "Please fill in your name, email and state, add at least one file, and check the box." : "Please fill in your name, email, state and your piece, and check the box.");
  }
  if (files.length > MAX_FILES) return reply(request, 400, "Please send up to 3 files at a time.");
  for (const f of files) {
    if (f.size > MAX_FILE_BYTES) return reply(request, 413, `"${f.name}" is over 20 MB. Please send a smaller copy.`);
    if (!FILE_TYPES.includes(f.type)) return reply(request, 400, `"${f.name}" is not a photo, image or PDF we can use.`);
  }
  if (files.length && !env.UPLOADS) return reply(request, 503, "Photo and art uploads are not switched on yet. Please try again soon, or send your writing without files.");
  const stamp = new Date().toISOString();
  const keys = [];
  try {
    const base = "sub/" + stamp.slice(0, 10) + "/" + crypto.randomUUID().slice(0, 8);
    for (let i = 0; i < files.length; i++) {
      const safe = (files[i].name || "file").replace(/[^\w.\-]+/g, "_").slice(-60);
      const key = `${base}-${i + 1}-${safe}`;
      await putFile(env, key, files[i]);
      keys.push(key);
    }
    const print = get("print", 5) === "yes" ? "yes" : "no";
    try {
      await env.STORIES.prepare("INSERT INTO stories (received_at, name, email, city, state, headline, story, consent, status, kind, print, files) VALUES (?, ?, ?, ?, ?, ?, ?, 'yes', 'new', ?, ?, ?)")
        .bind(stamp, s.name, s.email, s.city, s.state, s.headline, s.story, kind, print, keys.length ? JSON.stringify(keys) : null).run();
    } catch (e) {
      // Database made before the kind/print/files columns (see schema.sql): keep the submission, noting those details in the text.
      if (!/no column|no such column/i.test(String(e && e.message))) throw e;
      const note = `[${kind}; print: ${print}${keys.length ? "; files: " + keys.join(", ") : ""}]\n\n`;
      await env.STORIES.prepare("INSERT INTO stories (received_at, name, email, city, state, headline, story, consent, status) VALUES (?, ?, ?, ?, ?, ?, ?, 'yes', 'new')")
        .bind(stamp, s.name, s.email, s.city, s.state, s.headline, note + (s.story || "(no text)")).run();
    }
  } catch (e) {
    console.error("submission not saved:", e && e.message);
    return reply(request, 500, "That did not go through. Please try again in a minute.");
  }
  return reply(request, 200, "Got it. Thank you for trusting us with your work. If we publish it online or in print, we will email you first.");
}
