/* queerham site engine: chrome, motion, cursor, feed rendering, posts, checklists */
(function () {
  var body = document.body;
  var page = body.getAttribute("data-page") || "";
  // Whole calendar days until a given Alabama date (Central time). Month is 1-based.
  function daysTo(y, m, d) {
    var p = {};
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", year: "numeric", month: "numeric", day: "numeric" })
        .formatToParts(new Date()).forEach(function (x) { p[x.type] = +x.value; });
    } catch (e) { var n = new Date(); p = { year: n.getFullYear(), month: n.getMonth() + 1, day: n.getDate() }; }
    return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(p.year, p.month - 1, p.day)) / 86400000);
  }
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function store(key, val) {
    try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; }
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ago(d) {
    var s = Math.max(1, Math.round((Date.now() - new Date(d)) / 1000));
    if (s < 60) return "just now";
    var m = Math.round(s / 60); if (m < 60) return m + "m ago";
    var h = Math.round(m / 60); if (h < 24) return h + "h ago";
    var dd = Math.round(h / 24); if (dd < 7) return dd + "d ago";
    return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }
  function clock(d) { return new Date(d).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }); }

  /* Theme */
  var saved = store("qh-theme");
  if (saved) document.documentElement.setAttribute("data-theme", saved);
  function isDark() {
    var t = document.documentElement.getAttribute("data-theme");
    if (t) return t === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  /* Masthead and dateline */
  var links = [
    ["/pages/newsroom", "News", "newsroom"], ["/pages/session-watch", "Session Watch", "session-watch"], ["/pages/zine", "The Zine", "zine"], ["/#help", "Local help", "help"],
    ["/pages/protect", "Protect", "protect"], ["/pages/joy", "LGBTQ+ Joy", "joy"], ["/blogs/news", "Stories", "news"], ["/pages/about", "About", "about"]
  ];
  var newsPages = ["live", "states", "federal", "world"];
  var header = document.getElementById("site-header");
  var tb = null, nt = null;
  if (header) {
    var today = new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
    header.className = "site-header" + (page === "home" ? "" : " compact");
    header.innerHTML =
      '<div class="wrap top"><span>Birmingham, Alabama</span><span class="hide-sm">Independent / Reader supported / No ads</span><span>' + today + "</span></div>" +
      '<div class="wrap mast"><a class="logo" href="/" data-cursor="Home">queerham</a>' +
      '<div class="tagline">The South, read.</div></div>';
    header.insertAdjacentHTML("afterend",
      '<div class="dateline-wrap" id="dateline"><div class="wrap dateline">' +
      '<a class="mini-logo" href="/" aria-label="queerham home"><span class="mono-mark">queerham</span><img class="color-mark" src="/assets/img/queerham-color.svg" alt="" width="148" height="40"></a>' +
      '<nav class="nav" id="nav" aria-label="Main">' + links.map(function (l) {
        return '<a href="' + l[0] + '"' + (page === l[2] || (l[2] === "newsroom" && newsPages.indexOf(page) > -1) ? ' aria-current="page"' : "") + ">" + l[1] + "</a>";
      }).join("") + '<button class="nav-theme" type="button" id="nav-theme"></button></nav>' +
      '<div class="tools"><span class="upd" data-feed-updated></span><span class="read-pct" id="read-pct" aria-label="How far down the page you have read">0%</span>' +
      (function () { var d = daysTo(2027, 2, 2); return d > 0 ? '<a class="hud-badge" href="/pages/session-watch"><b>' + d + '</b> ' + (d === 1 ? "day" : "days") + ' to session</a>' : d === 0 ? '<a class="hud-badge" href="/pages/session-watch">Session opens today</a>' : '<a class="hud-badge live" href="/pages/session-watch">Session is live</a>'; })() +
      '<button class="theme-btn" id="theme-btn" type="button" aria-label="Toggle dark mode"></button>' +
      '<a class="support-pill" href="/pages/support">Support $3/mo</a>' +
      '<button class="menu-btn" id="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button>' +
      "</div></div></div>");
    tb = document.getElementById("theme-btn"); nt = document.getElementById("nav-theme");
    var setLabel = function () { tb.textContent = isDark() ? "Light" : "Dark"; nt.textContent = "Switch to " + (isDark() ? "light" : "dark") + " mode"; };
    setLabel();
    var toggle = function () {
      var next = isDark() ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      store("qh-theme", next); setLabel();
    };
    tb.addEventListener("click", toggle);
    nt.addEventListener("click", toggle);
    var mb = document.getElementById("menu-btn"), nav = document.getElementById("nav");
    var dlWrap = document.querySelector(".dateline-wrap");
    function setMenu(open) {
      nav.classList.toggle("open", open);
      mb.setAttribute("aria-expanded", open ? "true" : "false");
      mb.textContent = open ? "Close" : "Menu";
      // Pin the menu bar to the top of the screen while the menu is open, wherever the page is scrolled,
      // and hold its place in the page so nothing jumps.
      if (open) { dlWrap.previousElementSibling.style.marginBottom = dlWrap.offsetHeight + "px"; }
      else { dlWrap.previousElementSibling.style.marginBottom = ""; }
      document.documentElement.classList.toggle("menu-open", open);
    }
    mb.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) setMenu(false); });
    // Show the small logo in the dateline once the big masthead scrolls away
    var dl = document.getElementById("dateline");
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { dl.classList.toggle("stuck", !es[0].isIntersecting); }).observe(header.querySelector(".mast"));
    }
  }

  /* Progress bar, header hide on scroll */
  var pb = document.createElement("div"); pb.className = "progress-bar"; body.appendChild(pb);
  var lastY = window.scrollY, ticking = false, velocity = 0;
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    var f = h > 0 ? Math.min(1, Math.max(0, y / h)) : 0;
    pb.style.transform = "scaleX(" + f + ")";
    var rpct = document.getElementById("read-pct"); if (rpct) rpct.textContent = Math.round(f * 100) + "%";
    velocity = y - lastY; lastY = y; ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });

  /* Ticker (live headlines) */
  var ticker = document.getElementById("ticker");
  if (ticker) {
    ticker.className = "ticker";
    ticker.innerHTML = '<div class="ticker-inner"><a class="ticker-label" href="/pages/live">Latest</a><div class="marquee" aria-label="Latest headlines"><div class="marquee-track" id="ticker-track"></div></div></div>';
  }
  function fillTicker(items) {
    var track = document.getElementById("ticker-track");
    if (!track || !items.length) return;
    var days = daysTo(2027, 2, 2);
    var html = "";
    if (days > 0) html += '<a href="/pages/session-watch"><span class="src">Session</span>' + days + (days === 1 ? " day" : " days") + " until the Alabama Legislature convenes</a><span class=\"sep\"></span>";
    html += items.slice(0, 14).map(function (i) {
      return '<a href="' + esc(i.link) + '" target="_blank" rel="noopener"><span class="src">' + esc(i.source) + "</span>" + esc(i.title) + '</a><span class="sep"></span>';
    }).join("");
    track.innerHTML = html + '<span aria-hidden="true" style="display:contents">' + html + "</span>";
    track.style.setProperty("--dur", Math.max(40, items.length * 4) + "s");
  }

  /* Footer */
  var footer = document.getElementById("site-footer");
  if (footer) {
    var band = page === "support" || page === "thanks" ? "" :
      '<section class="support-band"><div class="wrap"><div><div class="kicker">Reader supported</div>' +
      '<h2>Keep queerham free for everyone.</h2>' +
      '<p>No ads, no paywall, no national outlets. Just independent news for LGBTQ+ Southerners. $3 a month keeps it that way.</p></div>' +
      '<a class="btn" href="/pages/support">Support for $3/month</a></div></section>';
    footer.innerHTML = band +
      '<section class="help"><div class="wrap">' +
      "<h3>In crisis right now?</h3>" +
      '<span>Trevor Project <a href="tel:18664887386">1-866-488-7386</a></span>' +
      '<span>988 Lifeline <a href="tel:988">988</a>, press 3 for LGBTQ+ youth</span>' +
      '<span>Trans Lifeline <a href="tel:8775658860">877-565-8860</a></span>' +
      '<span>LGBT National Hotline <a href="tel:18888434564">888-843-4564</a></span>' +
      "</div></section>" +
      '<div class="site-footer"><div class="wrap"><div class="cols">' +
      "<div><p style=\"font:italic 400 1.3rem var(--serif);color:var(--ink);max-width:440px\">News, advocacy and plain-language guides for LGBTQ+ people across the South.</p>" +
      '<p class="updated">Based in Birmingham, Alabama. Nothing here is legal or medical advice. Headlines in The Latest link to outside outlets that queerham does not control.</p></div>' +
      '<div><strong>Read</strong><ul><li><a href="/pages/newsroom">The Newsroom</a></li><li><a href="/pages/live">The Latest</a></li><li><a href="/pages/session-watch">Session Watch</a></li><li><a href="/pages/joy">LGBTQ+ Joy</a></li><li><a href="/pages/world">Wider world</a></li><li><a href="/blogs/news">Stories</a></li>' +
      '<li><a href="/pages/states">State tracker</a></li><li><a href="/pages/federal">Federal tracker</a></li><li><a href="/pages/vote">2026 election results</a></li></ul></div>' +
      '<div><strong>About</strong><ul><li><a href="/pages/support">Support queerham</a></li><li><a href="/pages/about">About</a></li><li><a href="/pages/zine">The Zine</a></li><li><a href="/blogs/news#share">Share your story</a></li><li><a href="/pages/about#standards">Editorial standards</a></li>' +
      '<li><a href="/pages/about#corrections">Corrections</a></li><li><a href="https://www.instagram.com/queer.ham/" target="_blank" rel="noopener">Instagram</a></li></ul></div>' +
      '</div><div class="footer-word" aria-hidden="true"><img src="/assets/img/queerham-color.svg" alt="" width="1200" height="325" loading="lazy"></div></div></div>';
  }

  /* Posts (original stories) */
  var TYPE_NAMES = { news: "News", take: "Perspective", explainer: "Explainer", voices: "Your Voices" };
  function fmt(d) { return new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); }
  function card(p, big) {
    return '<article class="card' + (big ? " big" : "") + '" data-type="' + p.type + '" data-scope="' + p.scope.join("|") + '" data-cursor="Read">' +
      '<span class="label ' + p.type + '">' + TYPE_NAMES[p.type] + "</span>" +
      '<h3><a href="' + p.url + '">' + p.title + "</a></h3>" +
      "<p>" + p.dek + "</p>" +
      '<div class="meta">' + (p.byline ? "By " + p.byline + " / " : "") + fmt(p.date) + " / " + p.scope.join(", ") + "</div></article>";
  }
  var posts = window.QH_POSTS || [];
  var feat = document.getElementById("featured");
  var front = posts.filter(function (p) { return !p.archived; });
  if (feat && front.length) feat.innerHTML = card(front[0], true) + '<div class="stack">' + front.slice(1, 3).map(function (p) { return card(p); }).join("") + "</div>";
  var list = document.getElementById("post-list");
  if (list) {
    var limit = parseInt(list.getAttribute("data-limit") || "0", 10);
    var items = limit ? posts.slice(0, limit) : posts;
    list.innerHTML = items.length ? items.map(function (p) { return card(p); }).join("") : '<p class="meta">Nothing published in this section yet.</p>';
  }
  var filters = document.getElementById("filters");
  if (filters && list) {
    var active = { type: "all", scope: "all" };
    filters.addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      var group = b.getAttribute("data-group");
      active[group] = b.getAttribute("data-value");
      filters.querySelectorAll('.chip[data-group="' + group + '"]').forEach(function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
      var shown = 0;
      list.querySelectorAll(".card").forEach(function (c) {
        var ok = (active.type === "all" || c.getAttribute("data-type") === active.type) &&
          (active.scope === "all" || c.getAttribute("data-scope").split("|").indexOf(active.scope) > -1);
        c.style.display = ok ? "" : "none"; if (ok) shown++;
      });
      var empty = document.getElementById("empty"); if (empty) empty.style.display = shown ? "none" : "block";
    });
  }

  /* Your Voices submission form (Stories page) */
  var sf = document.getElementById("story-form");
  if (sf) {
    var endpoint = (window.QH_SUPPORT || {}).storyForm || "";
    var msg = document.getElementById("story-msg");
    if (!endpoint) {
      sf.classList.add("closed");
      msg.textContent = "Submissions open soon.";
      sf.querySelectorAll("input, textarea, select, button").forEach(function (el) { el.disabled = true; });
    }
    var ta = sf.querySelector("textarea[name=story]"), count = document.getElementById("story-count");
    var kindSel = document.getElementById("story-kind"), filesField = document.getElementById("files-field"), filesIn = document.getElementById("story-files"), storyLabel = document.getElementById("story-label");
    function syncKind() {
      if (!kindSel) return;
      var visual = kindSel.value === "photo" || kindSel.value === "art";
      filesField.hidden = !visual; filesIn.required = visual; ta.required = !visual;
      storyLabel.textContent = visual ? "About this work (optional)" : "Your piece";
      ta.placeholder = visual ? "Where, when, who, and anything you want people to know about it." : kindSel.value === "poem" ? "Paste your poem. Line breaks will be kept." : "Start anywhere. 300 to 1,200 words is a good length.";
      count.hidden = visual;
    }
    if (kindSel) { kindSel.addEventListener("change", syncKind); var qk = null; try { qk = new URLSearchParams(location.search).get("kind"); } catch (e) {} if (qk && kindSel.querySelector('option[value="' + qk + '"]')) kindSel.value = qk; syncKind(); }
    if (filesIn) filesIn.addEventListener("change", function () {
      var bad = Array.prototype.filter.call(filesIn.files, function (f) { return f.size > 20 * 1024 * 1024; });
      if (filesIn.files.length > 3) { filesIn.setCustomValidity("Please choose up to 3 files."); }
      else if (bad.length) { filesIn.setCustomValidity('"' + bad[0].name + '" is over 20 MB. Please choose a smaller copy.'); }
      else filesIn.setCustomValidity("");
    });
    if (ta && count) ta.addEventListener("input", function () { var n = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0; count.textContent = n + " words"; });
    sf.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!endpoint) return;
      if (sf.querySelector("[name=_gotcha]").value) return;
      var btn = sf.querySelector("button[type=submit]");
      btn.disabled = true; msg.textContent = "Sending...";
      fetch(endpoint, { method: "POST", body: new FormData(sf), headers: { Accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) return r.json().catch(function () { return {}; }).then(function (j) { throw new Error(j.message || r.status); });
          sf.reset(); if (count) count.textContent = "0 words"; syncKind();
          sf.classList.add("sent");
          msg.textContent = "Got it. Thank you for trusting us with your work. If we publish it online or in print, we will email you first.";
        })
        .catch(function (err) { msg.textContent = err && err.message && err.message !== "0" && isNaN(err.message) ? err.message : "That did not go through. Please try again in a minute."; })
        .then(function () { btn.disabled = false; });
    });
  }

  document.querySelectorAll("[data-countdown-to]").forEach(function (el) {
    var t = el.getAttribute("data-countdown-to").split("-");
    var d = daysTo(+t[0], +t[1], +t[2]); el.textContent = d > 0 ? d : d === 0 ? "Today" : "0";
  });
  /* Timelines, checklists */
  document.querySelectorAll(".timeline").forEach(function (tl) {
    var now = new Date(), nextSet = false;
    tl.querySelectorAll("li[data-date]").forEach(function (li) {
      var d = new Date(li.getAttribute("data-date"));
      if (d < now) li.classList.add("past"); else if (!nextSet) { li.classList.add("next"); nextSet = true; }
      var bd = li.querySelector(".badge:not([data-keep])");
      if (bd && li.classList.contains("past")) { bd.textContent = "Done"; bd.className = "badge done"; }
      else if (bd && li.classList.contains("next")) { bd.textContent = "Next"; bd.className = "badge next"; }
    });
  });
  document.querySelectorAll(".checklist[data-key]").forEach(function (cl) {
    var key = "qh-" + cl.getAttribute("data-key"), st = {};
    try { st = JSON.parse(store(key) || "{}"); } catch (e) { st = {}; }
    var boxes = cl.querySelectorAll("input[type=checkbox]");
    var out = document.querySelector('[data-progress="' + cl.getAttribute("data-key") + '"]');
    function upd() { var n = 0; boxes.forEach(function (b) { if (b.checked) n++; }); if (out) out.textContent = n + " of " + boxes.length + " done"; }
    boxes.forEach(function (b, i) { b.checked = !!st[i]; b.addEventListener("change", function () { st[i] = b.checked; store(key, JSON.stringify(st)); upd(); }); });
    upd();
  });

  /* Support note at the end of every story */
  var srcBox = document.querySelector(".article .sources") || document.querySelector(".article .wrap > :last-child");
  if (srcBox && body.hasAttribute("data-article")) {
    srcBox.insertAdjacentHTML("afterend",
      '<aside class="support-note"><p><strong>This story is free, and it always will be.</strong> queerham is independent and reader supported. If it helped you, chip in $3 a month so the next one can happen.</p>' +
      '<a class="btn" href="/pages/support">Support queerham</a></aside>');
  }

  /* Reading progress on articles */
  var art = document.querySelector(".article");
  if (art) {
    var rp = document.createElement("div"); rp.className = "read-progress"; body.appendChild(rp);
    window.addEventListener("scroll", function () {
      var r = art.getBoundingClientRect(), tot = r.height - innerHeight;
      rp.style.transform = "scaleX(" + Math.min(1, Math.max(0, -r.top / (tot > 0 ? tot : 1))) + ")";
    }, { passive: true });
  }

  /* Reveal on scroll */
  var io = ("IntersectionObserver" in window && !reduce) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function reveal(scope) {
    (scope || document).querySelectorAll(".card:not(.race), .section-head, .timeline li, details, .stat, .legend > div, .checklist li, .table-scroll, .callout, .feed-note, .story").forEach(function (el, i) {
      if (el.classList.contains("reveal")) return;
      if (!io) return;
      el.classList.add("reveal");
      el.style.setProperty("--d", (i % 6) * 0.06 + "s");
      io.observe(el);
    });
  }

  window.QHReveal = reveal;

  /* Count up */
  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    if (reduce) { el.textContent = target; return; }
    var t0 = performance.now(), dur = 1400;
    (function step(t) {
      var p = Math.min(1, (t - t0) / dur); p = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * p); if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  var cio = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); } });
  }) : null;
  function observeCounts() { document.querySelectorAll("[data-count]").forEach(function (el) { if (cio) cio.observe(el); else countUp(el); }); }

  /* Big kinetic marquee: drifts on its own, speeds up with scroll */
  document.querySelectorAll(".mega-track").forEach(function (track) {
    track.innerHTML += track.innerHTML;
    if (reduce) return;
    var x = 0, dir = track.getAttribute("data-dir") === "right" ? 1 : -1;
    (function loop() {
      var half = track.scrollWidth / 2;
      x += dir * (0.6 + Math.min(Math.abs(velocity) * 0.25, 14));
      if (x <= -half) x += half; if (x > 0) x -= half;
      track.style.transform = "translate3d(" + x + "px,0,0)";
      velocity *= 0.92;
      requestAnimationFrame(loop);
    })();
  });

  /* Custom cursor */
  function initCursor() {
    if (!fine || reduce) return;
    var dot = document.createElement("div"), ring = document.createElement("div");
    dot.className = "cursor-dot"; ring.className = "cursor-ring"; ring.innerHTML = "<span></span>";
    body.appendChild(dot); body.appendChild(ring);
    document.documentElement.classList.add("has-cursor");
    var mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, scale = 1;
    window.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = "translate3d(" + mx + "px," + my + "px,0)";
      document.documentElement.classList.remove("cursor-hidden");
    });
    document.addEventListener("mouseleave", function () { document.documentElement.classList.add("cursor-hidden"); });
    window.addEventListener("mousedown", function () { scale = .75; });
    window.addEventListener("mouseup", function () { scale = 1; });
    document.addEventListener("mouseover", function (e) {
      var t = e.target.closest("a, button, summary, label, input, [data-cursor]");
      var lbl = t && t.closest("[data-cursor]");
      ring.classList.toggle("is-label", !!lbl);
      ring.classList.toggle("is-link", !!t && !lbl);
      ring.querySelector("span").textContent = lbl ? lbl.getAttribute("data-cursor") : "";
    });
    (function loop() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0) scale(" + scale + ")";
      requestAnimationFrame(loop);
    })();
  }

  /* Magnetic buttons */
  function magnet() {
    if (!fine || reduce) return;
    document.querySelectorAll(".btn, .magnetic").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * 0.25 + "px," + (e.clientY - r.top - r.height / 2) * 0.35 + "px)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  }

  /* Live feed rendering */
  // Outlets that openly practice advocacy journalism get a small "Advocacy" mark next to their name.
  var ADVOCACY = { "Erin in the Morning": 1 };
  function storyHTML(i, lead) {
    var tags = i.regions.concat(i.topics).slice(0, 4).map(function (t) { return '<span class="tag' + (t === "LGBTQ+ Joy" ? " good" : "") + '">' + esc(t) + "</span>"; }).join("");
    var fav = "";
    return '<a class="story' + (lead ? " lead" : "") + '" href="' + esc(i.link) + '" target="_blank" rel="noopener" data-cursor="Read" data-link="' + esc(i.link) + '">' +
      '<div class="time"><b>' + ago(i.date) + "</b>" + clock(i.date) + "</div>" +
      "<div><div class=\"src\">" + fav + esc(i.source) + (ADVOCACY[i.source] ? ' <span class="adv" title="An advocacy outlet. See our sources page.">Advocacy</span>' : "") + (lead ? " / " + ago(i.date) : "") + "</div><h3>" + esc(i.title) + "</h3><div>" + tags + "</div></div>" +
      '<span class="go" aria-hidden="true"></span></a>';
  }
  function tileHTML(i) {
    return '<a class="card tile" href="' + esc(i.link) + '" target="_blank" rel="noopener" data-cursor="Read">' +
      '<div class="kicker" style="margin:0">' + esc(i.topics[0] || "") + " / " + ago(i.date) + "</div>" +
      "<h3>" + esc(i.title) + '</h3><div class="meta">' + esc(i.source) + "</div></a>";
  }

  function initFeed() {
    if (!window.QHFeed) return;
    var boxes = Array.prototype.slice.call(document.querySelectorAll("[data-feed]"));
    var channels = {};
    boxes.forEach(function (box) { channels[box.getAttribute("data-feed")] = 1; });
    if (document.getElementById("ticker-track")) channels.queer = 1;
    var toast = null, pending = null;

    boxes.forEach(function (box) {
      var ch = box.getAttribute("data-feed"), full = box.hasAttribute("data-full"), layout = box.getAttribute("data-layout") || "list";
      var limit = parseInt(box.getAttribute("data-limit") || "0", 10);
      var filt = { region: box.getAttribute("data-region") || "All", topic: box.getAttribute("data-topic") || "All", q: "" };
      var chipsEl = box.getAttribute("data-chips") ? document.getElementById(box.getAttribute("data-chips")) : null;
      var prevLinks = {}, first = true;
      var topicList = ch === "world" ? QHFeed.worldTopics : QHFeed.topics;
      box.innerHTML = '<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>';

      if (full) {
        var side = document.getElementById(box.getAttribute("data-side"));
        side.innerHTML =
          '<div><h4>Search</h4><input class="search" type="search" placeholder="Search headlines" aria-label="Search headlines"></div>' +
          (ch === "queer" ? '<div><h4>Where</h4><div class="filters" data-group-box="region"></div></div>' : "") +
          '<div><h4>Topic</h4><div class="filters" data-group-box="topic"></div></div>' +
          '<div class="feed-note">Headlines come straight from independent and community newsrooms, never national mainstream outlets. Newest first, refreshed every few minutes. queerham does not write or endorse them.</div>';
        side.querySelector(".search").addEventListener("input", function () { filt.q = this.value.toLowerCase(); draw(QHFeed[ch].state); });
        side.addEventListener("click", function (e) {
          var b = e.target.closest(".chip"); if (!b) return;
          filt[b.getAttribute("data-group")] = b.getAttribute("data-value"); draw(QHFeed[ch].state);
        });
        if (!toast) {
          toast = document.createElement("button"); toast.className = "toast"; toast.type = "button";
          toast.addEventListener("click", function () { toast.classList.remove("show"); if (pending) { pending(); pending = null; } window.scrollTo({ top: box.offsetTop - 120, behavior: "smooth" }); });
          body.appendChild(toast);
        }
      }
      if (chipsEl) chipsEl.addEventListener("click", function (e) {
        var b = e.target.closest(".chip"); if (!b) return;
        filt.topic = b.getAttribute("data-value"); draw(QHFeed[ch].state);
      });

      function chips(group, values, items, key) {
        var counts = {};
        items.forEach(function (i) { i[key].forEach(function (v) { counts[v] = (counts[v] || 0) + 1; }); });
        return ["All"].concat(values.filter(function (v) { return counts[v]; })).map(function (v) {
          return '<button class="chip' + (v === "LGBTQ+ Joy" ? " good" : "") + '" type="button" data-group="' + group + '" data-value="' + v + '" aria-pressed="' + (filt[group] === v) + '">' + v +
            (v === "All" ? "" : '<span class="n">' + counts[v] + "</span>") + "</button>";
        }).join("");
      }
      function draw(st, markNew) {
        if (full) {
          var side = document.getElementById(box.getAttribute("data-side"));
          var rb = side.querySelector('[data-group-box="region"]'), tb = side.querySelector('[data-group-box="topic"]');
          if (rb) rb.innerHTML = chips("region", QHFeed.regions, st.items, "regions");
          if (tb) tb.innerHTML = chips("topic", topicList, st.items, "topics");
        }
        if (chipsEl) chipsEl.innerHTML = chips("topic", topicList, st.items, "topics");
        var shown = st.items.filter(function (i) {
          return (filt.region === "All" || i.regions.indexOf(filt.region) > -1) &&
            (!box.getAttribute("data-skip-region") || i.regions.indexOf(box.getAttribute("data-skip-region")) < 0) &&
            (filt.topic === "All" || i.topics.indexOf(filt.topic) > -1) &&
            (!filt.q || (i.title + " " + i.source).toLowerCase().indexOf(filt.q) > -1);
        });
        // Front page: lead with the newest Southern story from the last day when there is one.
        if (box.hasAttribute("data-lead-south") && shown.length) {
          var dayAgo = Date.now() - 864e5, k = -1;
          for (var n2 = 0; n2 < shown.length; n2++) {
            var it = shown[n2];
            if (new Date(it.date).getTime() < dayAgo) break;
            if (it.regions.some(function (r) { return r !== "Federal"; })) { k = n2; break; }
          }
          if (k > 0) shown = [shown[k]].concat(shown.slice(0, k), shown.slice(k + 1));
        }
        if (limit) shown = shown.slice(0, limit);
        box.innerHTML = shown.length ? shown.map(function (i, n) { return layout === "tiles" ? tileHTML(i) : storyHTML(i, (full || box.hasAttribute("data-lead")) && n === 0 && !filt.q); }).join("") :
          '<p class="meta" style="padding:24px 0">' + (st.loading ? "Loading headlines" : (box.getAttribute("data-empty") || "Nothing here right now. Check back soon.")) + "</p>";
        if (markNew) box.querySelectorAll(".story").forEach(function (s) { if (!prevLinks[s.getAttribute("data-link")]) s.classList.add("is-new"); });
        prevLinks = {}; st.items.forEach(function (i) { prevLinks[i.link] = 1; });
        reveal(box);
      }
      QHFeed[ch].on(function (st, extra) {
        if (st.loading && !first) return;
        if (extra.fresh && full && !first) {
          pending = function () { draw(st, true); };
          toast.innerHTML = '<span class="dot"></span>' + extra.fresh + " new " + (extra.fresh === 1 ? "story" : "stories");
          toast.classList.add("show"); return;
        }
        draw(st, !!extra.fresh);
        if (st.items.length) first = false;
      });
    });

    var statusEls = document.querySelectorAll("[data-feed-status]");
    function status(st, extra) {
      var txt = st.loading ? "Checking for new stories" :
        st.live ? "Updated " + (st.updated ? ago(st.updated) : "just now") :
        extra && extra.failed ? "Sources unreachable, showing saved headlines" : "Showing saved headlines";
      statusEls.forEach(function (el) { el.textContent = txt; });
      document.querySelectorAll("[data-feed-updated]").forEach(function (el) { el.textContent = st.live && st.updated ? "Updated " + ago(st.updated) : ""; });
    }
    if (channels.queer) QHFeed.queer.on(function (st, extra) { status(st, extra); if (!st.loading) fillTicker(st.items); });
    Object.keys(channels).forEach(function (ch) { QHFeed[ch].load(); });
    setInterval(function () { Object.keys(channels).forEach(function (ch) { QHFeed[ch].load(true); }); }, 5 * 60 * 1000);
    setInterval(function () { if (channels.queer) status(QHFeed.queer.state, {}); }, 60 * 1000);
  }

  /* Preloader (home page, once per session) */
  function ready() { document.documentElement.classList.add("is-ready"); body.classList.add("is-ready"); }
  var pre = document.getElementById("preloader");
  var seen = null; try { seen = sessionStorage.getItem("qh-pre"); } catch (e) {}
  if (pre && !seen && !reduce) {
    try { sessionStorage.setItem("qh-pre", "1"); } catch (e) {}
    var c = pre.querySelector(".count"), b = pre.querySelector(".bar"), n = 0;
    var iv = setInterval(function () {
      n = Math.min(100, n + Math.ceil(Math.random() * 14));
      c.textContent = n + "%"; b.style.transform = "scaleX(" + n / 100 + ")";
      if (n >= 100) { clearInterval(iv); setTimeout(function () { pre.classList.add("done"); ready(); setTimeout(function () { pre.remove(); }, 1100); }, 250); }
    }, 70);
  } else {
    if (pre) pre.remove();
    requestAnimationFrame(ready);
  }

  /* Local help directory: filter by place or audience */
  var dir = document.getElementById("help-dir");
  if (dir) {
    var dbtns = Array.prototype.slice.call(document.querySelectorAll("[data-dir-filter]"));
    var dcount = document.getElementById("help-count");
    dbtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.getAttribute("data-dir-filter"), shown = 0;
        dbtns.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        dir.querySelectorAll("[data-tags]").forEach(function (c) {
          var on = f === "all" || c.getAttribute("data-tags").split(" ").indexOf(f) > -1;
          c.hidden = !on; if (on) shown++;
        });
        if (dcount) dcount.textContent = shown + (shown === 1 ? " place" : " places");
      });
    });
  }
  /* Session Watch: ?status= filters the bills table (linked from the home page radar card) */
  var swq = null; try { swq = new URLSearchParams(location.search).get("status"); } catch (e) {}
  if (swq && page === "session-watch") {
    var map = { watching: "amber", moving: "red", stopped: "green", law: "gray" }, cls = map[swq], kept = 0;
    var tb = document.querySelector("#bills table");
    if (cls && tb) {
      tb.querySelectorAll("tbody tr").forEach(function (tr) { var on = !!tr.querySelector(".status." + cls); tr.hidden = !on; if (on) kept++; });
      var note = document.createElement("p"); note.className = "filter-note"; note.setAttribute("role", "status");
      note.innerHTML = "Showing <b>" + swq + "</b>: " + kept + (kept === 1 ? " item" : " items") + '. <a href="/pages/session-watch#bills">Show all</a>';
      tb.parentNode.parentNode.insertBefore(note, tb.parentNode);
      document.getElementById("bills").scrollIntoView();
    }
  }

  /* Issue 01: numbered "On this page" contents, built from each page's sections */
  document.querySelectorAll("nav.on-page").forEach(function (nav) {
    var heads = [];
    var slug = function (t) { return t.toLowerCase().replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40); };
    var used = {};
    var add = function (el, label, target) {
      if (!label) return;
      var id = target.id || ("sec-" + slug(label)); if (used[id]) id += "-" + heads.length; used[id] = 1;
      if (!target.id) target.id = id;
      heads.push({ id: target.id, label: label, el: el });
    };
    var main = document.getElementById("main") || document;
    if (nav.classList.contains("about-toc")) {
      main.querySelectorAll(".about-article h2").forEach(function (h) { add(h, h.textContent.trim(), h); });
    } else {
      main.querySelectorAll(".block .section-head h2, .block details[id] > summary, .share h2").forEach(function (h) {
        var tgt = h.tagName === "SUMMARY" ? h.parentNode : (h.closest(".block") || h.closest("section") || h);
        add(h, h.textContent.trim(), tgt);
      });
    }
    if (heads.length < 2) return;
    nav.innerHTML = '<p class="cl-head">On this page</p>' + heads.map(function (x, i) {
      var n = (i + 1 < 10 ? "0" : "") + (i + 1);
      x.el.setAttribute("data-n", n);
      return '<a href="#' + x.id + '"><span class="cl-p">' + n + '</span><span class="cl-t">' + x.label.replace(/</g, "&lt;") + "</span></a>";
    }).join("");
    nav.hidden = false;
    // A summary link opens that state
    nav.addEventListener("click", function (e) { var a = e.target.closest("a"); if (!a) return; var t = document.getElementById(a.getAttribute("href").slice(1)); if (t && t.tagName === "DETAILS") t.open = true; });
  });

  /* Radar motion details */
  var calm = false; try { calm = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  // Community marquees: duplicate each track once so it loops without a seam
  document.querySelectorAll(".mq-track").forEach(function (t) {
    var clone = t.innerHTML; t.insertAdjacentHTML("beforeend", '<span class="mq-copy" aria-hidden="true">' + clone + "</span>");
  });
  // Countdown numbers roll up from zero the first time they are seen
  if (!calm && "IntersectionObserver" in window) {
    var rolled = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; rolled.unobserve(e.target);
        var el = e.target, end = parseInt(el.textContent, 10); if (!(end > 0)) return;
        var t0 = performance.now(), dur = 700;
        (function tick(t) { var k = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3))); el.textContent = v; if (k < 1) requestAnimationFrame(tick); })(t0);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll(".radar-count .big-num, .watch-num .big-num").forEach(function (el) { rolled.observe(el); });
    // Section rules draw in as they enter the screen
    var seen = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("seen"); seen.unobserve(e.target); } }); }, { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll(".band-head, .guide-rows, .door-links").forEach(function (el) { el.classList.add("draw"); seen.observe(el); });
  }
  // The local help count bumps when a filter changes it
  var hc = document.getElementById("help-count");
  if (hc && "MutationObserver" in window) new MutationObserver(function () { hc.classList.remove("bump"); void hc.offsetWidth; hc.classList.add("bump"); }).observe(hc, { childList: true, characterData: true, subtree: true });

  /* Boot */
  function boot() { reveal(); observeCounts(); initFeed(); onScroll(); }
  if (window.QHFeed) boot();
  else {
    var s = document.createElement("script");
    s.src = "/assets/feed.js";
    s.onload = boot; s.onerror = boot;
    document.head.appendChild(s);
  }
})();
