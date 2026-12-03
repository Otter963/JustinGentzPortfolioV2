/* =========================================================================
   JUSTIN GENTZ — PORTFOLIO ENGINE
   Renders everything from js/data.js. You rarely need to touch this file —
   edit js/data.js instead. It handles: content rendering, smooth scrolling,
   scroll reveals, XP bar animation, lightbox, CRT toggle, mobile menu,
   copy-email toast and light parallax.
   ========================================================================= */

(function () {
  "use strict";
  document.documentElement.classList.add("js");
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Smooth scrolling (Lenis with graceful fallback) ---------- */
  let lenis = null;
  function initLenis() {
    if (reduced || typeof window.Lenis !== "function") return;
    lenis = new window.Lenis({ duration: 1.1, smoothWheel: true });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
  }
  function scrollToTarget(el) {
    if (lenis) lenis.scrollTo(el, { offset: -60 });
    else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }
  // Route all in-page anchor clicks through the smooth scroller
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const el = $(a.getAttribute("href"));
    if (!el) return;
    e.preventDefault();
    closeMenu();
    scrollToTarget(el);
  });

  /* ---------- Render: hero stats + marquee + about ---------- */
  function renderCore() {
    const stats = $("#hero-stats");
    stats.innerHTML = SITE.stats
      .map((s) => `<div class="stat" data-testid="hero-stat"><div class="stat-num">${s.value}</div><div class="stat-label">${s.label}</div></div>`)
      .join("");

    const items = SITE.marquee.map((m) => `<span>${m}<i>&nbsp;//</i></span>`).join("");
    $("#marquee-track").innerHTML = items + items; // two copies = seamless loop

    $("#about-lede").textContent = SITE.tagline;
    $("#about-body").textContent = SITE.bio;

    $("#edu-list").innerHTML = [
      { years: "2024 — 2026", school: "SAE Institute Johannesburg, Rosebank", program: "Bachelor of Arts — Game Design & Production" },
      { years: "2021 — 2023", school: "Benoni High School", program: "High School Diploma (Matric)" },
    ]
      .map(
        (e) => `<div class="edu-item"><span class="edu-years">${e.years}</span><div><h4>${e.school}</h4><p>${e.program}</p></div></div>`
      )
      .join("");

    const c = SITE.character;
    $("#sheet-name").textContent = SITE.name;
    $("#sheet-class").textContent = SITE.role;
    $("#sheet-level").textContent = c.level;
    $("#sheet-guild").textContent = c.guild;
    $("#sheet-spec").textContent = c.spec;
    $("#sheet-base").textContent = c.base;

    $("#xp-list").innerHTML = SITE.skills
      .map(
        (s) => `<div class="xp-row" data-testid="skill-bar">
          <span class="xp-name">${s.name}</span><span class="xp-rank">${s.rank}</span>
          <div class="xp-bar"><div class="xp-fill" data-pct="${s.pct}"></div></div>
        </div>`
      )
      .join("");

    $("#games-itch-link").href = SITE.itchProfileUrl;
    $("#contact-email-link").textContent = SITE.email;
    $("#contact-email-link").href = "mailto:" + SITE.email;
    $("#contact-cv-link").href = SITE.cvLink;
    $("#footer-year").textContent = new Date().getFullYear();
    $("#footer-name").textContent = SITE.name;
    $$(".js-avatar").forEach((img) => (img.src = SITE.avatar));

    $("#socials").innerHTML = SOCIALS.map(
      (s) => `<a class="social-card" href="${s.url}" target="_blank" rel="noopener" data-testid="social-link-${s.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}">
        <span class="s-name">${s.name}</span><span class="s-handle">${s.handle}</span><span class="s-arrow">↗ VISIT</span></a>`
    ).join("");
  }

  /* ---------- Render: games ---------- */
  function renderGames() {
    $("#games-grid").innerHTML = PROJECTS.map(
      (g, i) => `<a class="game-card reveal tilt" href="${g.link}" target="_blank" rel="noopener" data-testid="itch-project-card-${g.id}" style="--d:${i * 0.08}s">
        <div class="game-thumb">
          <span class="game-num ${g.latest ? "latest" : ""}">${g.latest ? "★ LATEST" : "GAME 0" + (i + 1)}</span>
          <img src="${g.thumb}" alt="${g.title} screenshot — replace assets/img/${g.id}.jpg with your own" loading="lazy" />
        </div>
        <div class="game-body">
          <p class="game-tagline">${g.tagline}</p>
          <h3>${g.title}</h3>
          <p class="game-desc">${g.description}</p>
          <div class="game-tags">${g.tags.map((t) => `<span>${t}</span>`).join("")}</div>
          <span class="game-cta">▶&nbsp;&nbsp;PLAY ON ITCH.IO</span>
        </div>
      </a>`
    ).join("");
  }

  /* ---------- Render: art + lightbox ---------- */
  let lbIndex = 0;
  function renderArt() {
    $("#art-grid").innerHTML = ARTWORK.map(
      (a, i) => `<figure class="art-item reveal ${a.tall ? "tall" : ""}" data-index="${i}" data-testid="art-gallery-item-${i}" tabindex="0" role="button" aria-label="Open ${a.title} in viewer">
        <img src="${a.src}" alt="${a.title}" loading="lazy" />
        <span class="art-zoom">+</span>
        <figcaption class="art-overlay"><h4>${a.title}</h4><p>${a.medium}</p></figcaption>
      </figure>`
    ).join("");
  }
  function openLightbox(i) {
    const a = ARTWORK[i];
    lbIndex = i;
    $("#lb-img").src = a.src;
    $("#lb-img").alt = a.title;
    $("#lb-title").textContent = a.title;
    $("#lb-meta").textContent = a.medium;
    $("#lb-desc").textContent = a.desc;
    $("#lb-count").textContent = `${i + 1} / ${ARTWORK.length}`;
    $("#lightbox").classList.add("open");
    document.body.style.overflow = "hidden";
    if (lenis) lenis.stop();
  }
  function closeLightbox() {
    $("#lightbox").classList.remove("open");
    document.body.style.overflow = "";
    if (lenis) lenis.start();
  }
  function moveLightbox(dir) {
    openLightbox((lbIndex + dir + ARTWORK.length) % ARTWORK.length);
  }
  function initLightbox() {
    const grid = $("#art-grid");
    grid.addEventListener("click", (e) => {
      const item = e.target.closest(".art-item");
      if (item) openLightbox(+item.dataset.index);
    });
    grid.addEventListener("keydown", (e) => {
      const item = e.target.closest(".art-item");
      if (item && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openLightbox(+item.dataset.index); }
    });
    $("#lb-close").addEventListener("click", closeLightbox);
    $("#lb-prev").addEventListener("click", (e) => { e.stopPropagation(); moveLightbox(-1); });
    $("#lb-next").addEventListener("click", (e) => { e.stopPropagation(); moveLightbox(1); });
    $("#lightbox").addEventListener("click", (e) => { if (e.target === $("#lightbox")) closeLightbox(); });
    document.addEventListener("keydown", (e) => {
      if (!$("#lightbox").classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") moveLightbox(-1);
      if (e.key === "ArrowRight") moveLightbox(1);
    });
  }

  /* ---------- Render: quest log + achievements ---------- */
  function renderQuest() {
    $("#timeline").innerHTML = TIMELINE.map(
      (t) => `<div class="tl-item reveal ${t.done ? "done" : ""}">
        <span class="tl-year">◆ ${t.year}</span>
        <h3>${t.title}</h3><p>${t.desc}</p>
        <span class="tl-badge">${t.badge}</span>
      </div>`
    ).join("");
    $("#ach-grid").innerHTML = ACHIEVEMENTS.map(
      (a) => `<div class="ach-badge reveal" data-testid="achievement-badge">
        <span class="ach-code">★ ${a.code}</span><h4>${a.name}</h4><p>${a.sub}</p></div>`
    ).join("");
  }

  /* ---------- Render: devlog / patch notes ---------- */
  function renderDevlog() {
    const note = (t) => {
      const m = t.match(/^([+~\-])\s*/);
      const cls = m ? (m[1] === "+" ? "add" : m[1] === "~" ? "mod" : "rem") : "";
      return `<li class="${cls}">${t.replace(/^([+~\-])\s*/, "")}</li>`;
    };
    $("#devlog-list").innerHTML = DEVLOG.map(
      (d, i) => `<article class="devlog-entry reveal" data-testid="devlog-entry-${i}">
        <div class="devlog-head">
          <span class="devlog-version">${d.version}</span>
          <h3>${d.title}</h3>
          <span class="devlog-date">${d.date}</span>
        </div>
        <ul class="devlog-notes">${d.notes.map(note).join("")}</ul>
        ${d.link ? `<a class="devlog-link" href="${d.link}" target="_blank" rel="noopener" data-testid="devlog-link-${i}">▶ VIEW RELEASE</a>` : ""}
      </article>`
    ).join("");
  }

  /* ---------- Scroll reveals ---------- */
  function initReveals() {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    $$(".reveal").forEach((el) => io.observe(el));
  }

  /* ---------- XP bars fill when in view ---------- */
  function initXP() {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (!en.isIntersecting) return;
        $$(".xp-fill", en.target).forEach((f) => (f.style.width = f.dataset.pct + "%"));
        io.unobserve(en.target);
      }),
      { threshold: 0.3 }
    );
    io.observe($("#about"));
  }

  /* ---------- Nav: scrolled state, scrollspy, mobile ---------- */
  function initNav() {
    const nav = $("#nav");
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const links = $$(".nav-links a");
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
      }),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ["about", "games", "art", "quest", "devlog", "contact"].forEach((id) => { const s = $("#" + id); if (s) spy.observe(s); });
  }
  function closeMenu() {
    $("#mobile-menu").classList.remove("open");
    $("#nav-burger").classList.remove("open");
    $("#nav-burger").setAttribute("aria-expanded", "false");
  }
  function initMenu() {
    const burger = $("#nav-burger");
    burger.addEventListener("click", () => {
      const open = $("#mobile-menu").classList.toggle("open");
      burger.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---------- CRT toggle (persisted) ---------- */
  function initCRT() {
    const btn = $("#crt-toggle");
    const saved = localStorage.getItem("crt");
    if (saved === "off") document.documentElement.classList.remove("crt-on");
    btn.setAttribute("aria-pressed", String(document.documentElement.classList.contains("crt-on")));
    btn.addEventListener("click", () => {
      const on = document.documentElement.classList.toggle("crt-on");
      btn.setAttribute("aria-pressed", String(on));
      localStorage.setItem("crt", on ? "on" : "off");
      showToast(on ? "CRT MODE ON" : "CRT MODE OFF");
    });
  }

  /* ---------- Copy email + toast ---------- */
  function showToast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove("show"), 2200);
  }
  function initCopy() {
    $("#copy-email").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(SITE.email);
        showToast("EMAIL COPIED — TALK SOON");
      } catch {
        showToast(SITE.email);
      }
    });
  }

  /* ---------- Light parallax: avatar tilt + floating pixels ---------- */
  function initParallax() {
    if (reduced || window.matchMedia("(pointer: coarse)").matches) return;
    const hero = $("#hero"), frame = $("#avatar-tilt");
    const decos = $$(".px-deco");
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      frame.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
      decos.forEach((d, i) => { d.style.translate = `${x * (14 + i * 10)}px ${y * (14 + i * 10)}px`; });
    });
    hero.addEventListener("mouseleave", () => { frame.style.transform = ""; decos.forEach((d) => (d.style.translate = "")); });
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderCore();
    renderGames();
    renderArt();
    renderQuest();
    renderDevlog();
    initLightbox();
    initReveals();
    initXP();
    initNav();
    initMenu();
    initCRT();
    initCopy();
    initLenis();
    initParallax();
  });
})();
