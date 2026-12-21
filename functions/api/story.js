/*
  "Share your story" form on the Stories page.
  Saves each story to the private D1 database "queerham-stories" (binding: STORIES). Nothing here is ever public.
  No IP address, browser details or location are saved, on purpose.
*/
const STATES = ["Alabama", "Georgia", "Florida", "Tennessee", "Mississippi", "South Carolina", "North Carolina", "Louisiana", "Kentucky", "Texas", "Arkansas", "Virginia", "West Virginia", "Oklahoma", "Somewhere else"];
const MAX_BYTES = 60000;

function reply(request, status, message) {
  const wantsJson = (request.headers.get("accept") || "").includes("application/json");
  const headers = { "cache-control": "no-store" };
  if (wantsJson) return Response.json({ ok: status === 200, message }, { status, headers });
  return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Share your story | queerham</title><body style="font:18px Georgia,serif;max-width:560px;margin:60px auto;padding:0 20px"><p>${message}</p><p><a href="/blogs/news#share">Back to Stories</a></p>`, { status, headers: { ...headers, "content-type": "text/html; charset=utf-8" } });
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return reply(request, 403, "Please send your story from queerham.com.");
  if (Number(request.headers.get("content-length") || 0) > MAX_BYTES) return reply(request, 413, "That story is too long for the form. Please trim it and try again.");
  let form;
  try { form = await request.formData(); } catch { return reply(request, 400, "That did not go through. Please try again."); }
  const get = (k, max) => String(form.get(k) || "").trim().slice(0, max);
  // Only bots fill in the hidden box.
  if (get("_gotcha", 10)) return reply(request, 200, "Got it. Thank you.");
  const s = { name: get("name", 60), email: get("email", 200), city: get("city", 60), state: get("state", 40), headline: get("headline", 120), story: get("story", 40000) };
  if (!s.name || !s.story || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email) || !STATES.includes(s.state) || get("consent", 5) !== "yes") {
    return reply(request, 400, "Please fill in your name, email, state and story, and check the box.");
  }
  try {
    await env.STORIES.prepare("INSERT INTO stories (received_at, name, email, city, state, headline, story, consent, status) VALUES (?, ?, ?, ?, ?, ?, ?, 'yes', 'new')")
      .bind(new Date().toISOString(), s.name, s.email, s.city, s.state, s.headline, s.story).run();
  } catch (e) {
    console.error("story not saved:", e && e.message);
    return reply(request, 500, "That did not go through. Please try again in a minute.");
  }
  return reply(request, 200, "Got it. Thank you for trusting us with your story. If we publish it, we will email you first.");
}
