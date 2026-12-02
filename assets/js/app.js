/*!
 * mathis-bricourt.vercel.app : interactions et animations.
 * Pas de framework, pas de tracker, pas de cookie.
 */
(() => {
  "use strict";
  const d = document;
  const html = d.documentElement;
  const lang = html.lang && html.lang.startsWith("en") ? "en" : "fr";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const G = window.gsap;
  const Q = () => window.SEOQuest;
  const T = {
    fr: {
      results: (n, q) => (n ? "Environ " + n + " résultat" + (n > 1 ? "s" : "") + " pour « " + q + " » dans cette page" : "Aucun résultat pour « " + q + " ». Astuce : tape « aide »."),
      copied: "Adresse copiée",
      copy: "Copier l'adresse",
      deep: (n) => "Page " + n + " : même Googlebot ne va pas si loin.",
      density: (v) => "Densité « SEO » : " + v + " %",
      more: "Afficher plus",
      less: "Afficher moins",
      footer2010: ["consultant seo paris", "consultant seo saint-ouen", "expert seo paris", "referencement naturel paris", "agence seo pas cher", "consultant seo 93", "consultant seo 75", "freelance seo paris", "seo paris 2e", "referenceur paris", "consultant seo ile-de-france", "consultant geo paris", "netlinking pas cher", "backlinks paris", "audit seo gratuit", "consultant seo bordeaux", "consultant seo lyon", "consultant seo marseille", "consultant seo lille", "consultant seo nantes", "consultant seo toulouse", "consultant seo rennes", "consultant seo nice", "consultant seo strasbourg", "consultant seo montpellier", "consultant seo vernon", "consultant seo cayenne", "meilleur seo france", "seo 1ere page google", "consultant seo pas cher pas cher"],
      stuffing: "consultant seo paris consultant seo paris consultant seo paris meilleur consultant seo referencement naturel paris pas cher seo seo seo"
    },
    en: {
      results: (n, q) => (n ? "About " + n + " result" + (n > 1 ? "s" : "") + " for “" + q + "” on this page" : "No results for “" + q + "”. Tip: type “help”."),
      copied: "Address copied",
      copy: "Copy address",
      deep: (n) => "Page " + n + ": even Googlebot doesn't go that far.",
      density: (v) => "“SEO” density: " + v + "%",
      more: "Show more",
      less: "Show less",
      footer2010: ["seo consultant paris", "seo expert paris", "seo freelancer paris", "cheap seo agency", "best seo consultant france", "seo consultant london", "seo consultant new york", "seo consultant bangkok", "seo consultant sydney", "seo consultant auckland", "seo consultant madrid", "seo consultant barcelona", "seo consultant lisbon", "seo consultant berlin", "seo consultant amsterdam", "geo consultant paris", "cheap backlinks", "free seo audit", "seo first page google", "seo consultant cheap cheap", "link building paris", "technical seo paris", "seo consultant montreal", "seo consultant dubai", "seo consultant singapore", "seo consultant tokyo", "seo consultant buenos aires", "seo consultant cayenne", "seo consultant toronto", "seo near me"],
      stuffing: "seo consultant paris seo consultant paris seo consultant paris best seo consultant cheap seo paris seo seo seo"
    }
  }[lang];

  try { localStorage.setItem("mb.lang", lang); } catch (e) {}

  const header = d.querySelector(".bar");
  const tabs = d.querySelector(".tabs");
  const offset = () => (header ? header.offsetHeight : 0) + (tabs ? tabs.offsetHeight : 0) + 16;

  // ---------- Smooth scroll ----------
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.11, smoothWheel: true, wheelMultiplier: 1 });
    if (G && window.ScrollTrigger) {
      lenis.on("scroll", window.ScrollTrigger.update);
      G.ticker.add((t) => lenis.raf(t * 1000));
      G.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  window.__lenis = lenis;
  function goTo(el) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -offset(), duration: 1.4 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset(), behavior: reduce ? "auto" : "smooth" });
  }
  d.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = decodeURIComponent(a.getAttribute("href").slice(1));
    const el = id && d.getElementById(id);
    if (!el) return;
    e.preventDefault();
    goTo(el);
    history.replaceState(null, "", "#" + id);
  });

  // ---------- Header state ----------
  const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 6);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Stats (vrai temps de chargement) ----------
  const statT = d.querySelector("[data-stat-time]");
  const statBox = d.querySelector("[data-stats]");
  const statDefault = statBox ? statBox.innerHTML : "";
  function setStat() {
    if (!statT) return;
    let t = performance.now();
    const nav = performance.getEntriesByType ? performance.getEntriesByType("navigation")[0] : null;
    if (nav && nav.domContentLoadedEventEnd > 0) t = nav.domContentLoadedEventEnd;
    statT.textContent = (Math.max(t, 10) / 1000).toLocaleString(lang === "fr" ? "fr-FR" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  if (d.readyState === "complete") setStat(); else window.addEventListener("load", setStat);

  // ---------- Tabs scrollspy ----------
  const tabLinks = [...d.querySelectorAll(".tabs a[href^='#']")];
  const sections = tabLinks.map((a) => d.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        tabLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach((s) => io.observe(s));
  }

  // ---------- Recherche dans la page ----------
  const form = d.querySelector("[data-search]");
  const input = form && form.querySelector("input");
  const SCOPE = d.querySelector("main");
  const baseChar = (c) => c.normalize("NFD")[0].toLowerCase();
  function clearHits() {
    d.querySelectorAll("mark.hit").forEach((m) => m.replaceWith(d.createTextNode(m.textContent)));
    if (SCOPE) SCOPE.normalize();
  }
  function inPageSearch(q) {
    clearHits();
    const needle = [...q].map(baseChar).join("");
    if (!SCOPE || needle.length < 2) return 0;
    const walker = d.createTreeWalker(SCOPE, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement.closest("script,style,noscript,.stuffing,[aria-hidden='true']") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let count = 0;
    let first = null;
    for (const node of nodes) {
      const text = node.nodeValue;
      const hay = [...text].map(baseChar).join("");
      if (hay.length !== text.length) continue;
      let idx = hay.indexOf(needle);
      if (idx < 0) continue;
      const frag = d.createDocumentFragment();
      let last = 0;
      while (idx >= 0) {
        frag.appendChild(d.createTextNode(text.slice(last, idx)));
        const m = d.createElement("mark");
        m.className = "hit";
        m.textContent = text.slice(idx, idx + needle.length);
        frag.appendChild(m);
        if (!first) first = m;
        count++;
        last = idx + needle.length;
        idx = hay.indexOf(needle, last);
      }
      frag.appendChild(d.createTextNode(text.slice(last)));
      node.replaceWith(frag);
    }
    if (first) {
      const det = first.closest("details");
      if (det) det.open = true;
      const more = first.closest(".aio__more");
      if (more && more.hidden) toggleAio(true);
      goTo(first);
    }
    return count;
  }
  function showStat(text) {
    if (!statBox) return;
    statBox.textContent = text;
  }
  if (form && input) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      input.blur();
      const res = Q() ? await Q().query(q) : null;
      if (res && res.handled) return;
      const n = inPageSearch(q);
      showStat(T.results(n, q));
      if (!n && Q()) Q().toast({ icon: "🔎", title: T.results(0, q) });
    });
    const clr = form.querySelector("[data-clear]");
    if (clr) clr.addEventListener("click", () => {
      input.value = "";
      clearHits();
      if (statBox) { statBox.innerHTML = statDefault; setStat(); }
      input.focus();
    });
  }
  d.querySelectorAll("[data-q]").forEach((chip) => chip.addEventListener("click", () => {
    if (!input || !form) return;
    input.value = chip.getAttribute("data-q");
    if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event("submit", { cancelable: true }));
  }));
  // Requête arrivée par l'URL (?q=...), par exemple depuis une page œuf
  const urlQ = new URLSearchParams(location.search).get("q");
  if (urlQ && form && input) {
    html.classList.remove("intro");
    setTimeout(() => {
      input.value = urlQ.slice(0, 120);
      history.replaceState(null, "", location.pathname + location.hash);
      if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event("submit", { cancelable: true }));
    }, 300);
  }

  // ---------- Aperçu IA ----------
  const aioBtn = d.querySelector("[data-aio-toggle]");
  const aioMore = d.querySelector(".aio__more");
  function toggleAio(force) {
    if (!aioBtn || !aioMore) return;
    const open = typeof force === "boolean" ? force : aioBtn.getAttribute("aria-expanded") !== "true";
    aioBtn.setAttribute("aria-expanded", String(open));
    aioBtn.querySelector("span").textContent = open ? T.less : T.more;
    if (open) {
      aioMore.hidden = false;
      if (G && !reduce) G.fromTo(aioMore, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.6, ease: "expo.out" });
    } else if (G && !reduce) {
      G.to(aioMore, { height: 0, opacity: 0, duration: 0.4, ease: "power2.inOut", onComplete: () => { aioMore.hidden = true; aioMore.style.height = ""; } });
    } else aioMore.hidden = true;
    if (window.ScrollTrigger) setTimeout(() => window.ScrollTrigger.refresh(), 700);
  }
  if (aioBtn) aioBtn.addEventListener("click", () => toggleAio());
  let sparks = 0;
  const spark = d.querySelector("[data-spark]");
  if (spark) spark.addEventListener("click", () => { if (++sparks >= 3) { sparks = 0; Q() && Q().unlock("p-glue"); } });

  // ---------- People also ask ----------
  d.querySelectorAll(".paa details").forEach((det) => det.addEventListener("toggle", () => {
    if (det.open && det.dataset.egg && Q()) setTimeout(() => Q().unlock(det.dataset.egg), 500);
  }));

  // ---------- Contact ----------
  d.querySelectorAll("[data-phone]").forEach((btn) => btn.addEventListener("click", () => {
    const p = ["33", "89", "17", "70"].reverse();
    const local = "07 " + p.join(" ");
    const intl = "+33 7 " + p.join(" ");
    const a = d.createElement("a");
    a.className = btn.className.replace("phone-btn", "") + " phone-out";
    a.href = "tel:+337" + p.join("");
    a.textContent = lang === "fr" ? local : intl;
    btn.replaceWith(a);
    a.focus();
  }));
  d.querySelectorAll("[data-copy]").forEach((btn) => btn.addEventListener("click", async () => {
    const v = btn.getAttribute("data-copy");
    try { await navigator.clipboard.writeText(v); } catch (e) { return; }
    const label = btn.querySelector("span") || btn;
    label.textContent = T.copied;
    setTimeout(() => { label.textContent = T.copy; }, 1800);
  }));
  // Si l'adresse n'a pas été injectée au build, on masque proprement les blocs mail.
  d.querySelectorAll("[data-email-block]").forEach((el) => {
    const v = el.getAttribute("data-email-block") || "";
    if (v.indexOf("@") < 1) el.hidden = true;
  });

  // ---------- CV PDF protégé par Vercel BotID ----------
  const CVT = lang === "fr"
    ? { busy: "Vérification anti-bot…", blocked: "Téléchargement refusé : le détecteur t'a pris pour un robot.", fail: "Téléchargement impossible pour le moment.", fallback: "Réessaie, ou écris-moi : je t'envoie le CV directement." }
    : { busy: "Bot check…", blocked: "Download refused: the detector took you for a robot.", fail: "Download unavailable right now.", fallback: "Try again, or email me: I'll send the resume directly." };
  d.querySelectorAll("[data-cv]").forEach((a) => a.addEventListener("click", async (e) => {
    e.preventDefault();
    if (a.getAttribute("aria-busy") === "true") return;
    const l = a.getAttribute("data-cv") === "en" ? "en" : "fr";
    const label = a.querySelector("span") || a;
    const prev = label.textContent;
    a.setAttribute("aria-busy", "true");
    label.textContent = CVT.busy;
    try {
      const r = await fetch("/api/cv/" + l, { credentials: "same-origin" });
      if (!r.ok) throw r.status;
      const blob = await r.blob();
      const url = URL.createObjectURL(blob);
      const dl = d.createElement("a");
      dl.href = url;
      dl.download = l === "en" ? "Resume-Mathis-Bricourt-SEO-GEO-EN.pdf" : "CV-Mathis-Bricourt-SEO-GEO.pdf";
      d.body.appendChild(dl);
      dl.click();
      dl.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      Q() && setTimeout(() => Q().unlock("p-botid"), 700);
    } catch (st) {
      Q() && Q().toast({ icon: "🤖", title: st === 403 ? CVT.blocked : CVT.fail, msg: CVT.fallback });
    } finally {
      a.removeAttribute("aria-busy");
      label.textContent = prev;
    }
  }));

  // ---------- J'ai de la chance ----------
  d.querySelectorAll("[data-lucky]").forEach((b) => b.addEventListener("click", () => {
    goTo(d.getElementById("contact"));
    Q() && setTimeout(() => Q().unlock("p-lucky"), 900);
  }));

  // ---------- Photo ----------
  const photo = d.querySelector(".hero__photo img");
  if (photo) photo.addEventListener("contextmenu", () => Q() && setTimeout(() => Q().unlock("p-photo"), 300));

  // ---------- Pagination profonde ----------
  d.querySelectorAll("[data-deep]").forEach((b) => b.addEventListener("click", () => {
    Q() && Q().toast({ icon: "🕳️", title: T.deep(b.getAttribute("data-deep")) });
  }));

  // ---------- Footer : densité, footer 2010, texte caché ----------
  const dens = d.querySelector("[data-density]");
  if (dens && SCOPE) {
    const words = (SCOPE.innerText || "").toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
    const seo = words.filter((w) => w === "seo").length;
    const v = words.length ? ((seo / words.length) * 100).toLocaleString(lang === "fr" ? "fr-FR" : "en-US", { maximumFractionDigits: 1, minimumFractionDigits: 1 }) : "0";
    dens.textContent = T.density(v);
    dens.addEventListener("click", () => Q() && Q().unlock("p-density"));
  }
  const f2010btn = d.querySelector("[data-footer2010]");
  const f2010 = d.querySelector(".footer2010");
  if (f2010btn && f2010) f2010btn.addEventListener("click", () => {
    if (!f2010.childElementCount) T.footer2010.forEach((k) => { const s = d.createElement("span"); s.textContent = k; f2010.appendChild(s); });
    const open = f2010.hidden;
    f2010.hidden = !open;
    f2010btn.setAttribute("aria-expanded", String(open));
    if (open && Q()) Q().unlock("p-footer");
  });
  // Le texte "blanc sur blanc" n'existe qu'après une interaction humaine : les robots ne le voient jamais.
  const addStuffing = () => {
    ["pointerdown", "keydown", "touchstart"].forEach((ev) => window.removeEventListener(ev, addStuffing));
    const host = d.querySelector("[data-stuffing-host]");
    if (!host || d.querySelector(".stuffing")) return;
    const s = d.createElement("span");
    s.className = "stuffing";
    s.setAttribute("aria-hidden", "true");
    s.textContent = " " + T.stuffing;
    host.appendChild(s);
  };
  ["pointerdown", "keydown", "touchstart"].forEach((ev) => window.addEventListener(ev, addStuffing, { passive: true }));

  // ---------- Animations ----------
  const canAnimate = G && !reduce;
  if (canAnimate && window.ScrollTrigger) G.registerPlugin(window.ScrollTrigger);
  if (canAnimate && window.SplitText) G.registerPlugin(window.SplitText);

  function intro() {
    if (!html.classList.contains("intro")) return;
    const done = () => {
      html.classList.remove("intro");
      try { sessionStorage.setItem("mb.intro", "1"); } catch (e) {}
    };
    if (!canAnimate) return done();
    const name = d.querySelector(".hero__name");
    G.set([...d.querySelectorAll(".hero [data-intro]"), name].filter(Boolean), { opacity: 1 });
    const tl = G.timeline({ defaults: { ease: "expo.out" }, onComplete: () => { try { sessionStorage.setItem("mb.intro", "1"); } catch (e) {} } });
    // 1. la requête se tape dans la barre
    if (input) {
      const q = input.value;
      const state = { n: 0 };
      input.value = "";
      tl.to(state, {
        n: q.length, duration: Math.min(1.1, q.length * 0.032), ease: "none",
        onUpdate: () => { input.value = q.slice(0, Math.round(state.n)); }
      });
      tl.to(form.querySelector(".search__box"), { scale: 0.985, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" });
    }
    // 2. la SERP apparaît
    tl.from(d.querySelectorAll(".hero .stats, .hero .site"), { opacity: 0, y: 10, duration: 0.5, stagger: 0.06 }, "+=0.05");
    if (name) {
      let chars = [];
      if (window.SplitText) {
        name.querySelectorAll(".line").forEach((ln) => { chars = chars.concat(window.SplitText.create(ln, { type: "chars" }).chars); });
      }
      if (chars.length) tl.from(chars, { yPercent: 115, duration: 1.1, stagger: 0.028 }, "-=0.25");
      else tl.from(name, { opacity: 0, y: 30, duration: 0.8 }, "-=0.25");
    }
    const frame = d.querySelector(".hero__photo .frame");
    if (frame) tl.fromTo(frame, { clipPath: "inset(100% 0% 0% 0% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.2, ease: "expo.inOut", clearProps: "clipPath" }, "<0.1");
    tl.from(d.querySelector(".hero__photo img"), { scale: 1.25, duration: 1.6 }, "<");
    tl.from(d.querySelectorAll(".hero__role, .hero__snippet"), { opacity: 0, y: 16, duration: 0.7, stagger: 0.08 }, "-=1.2");
    tl.from(d.querySelectorAll(".sitelinks > div, .hero__actions > *"), { opacity: 0, y: 14, duration: 0.6, stagger: 0.05 }, "-=0.6");
    // les tweens "from" ont déjà masqué leurs cibles : on peut retirer la classe sans flash
    html.classList.remove("intro");
  }

  function scrollFx() {
    if (!canAnimate || !window.ScrollTrigger) return;
    // Extrait optimisé : les mots se "positionnent" au scroll
    const quote = d.querySelector(".zero__quote");
    if (quote && window.SplitText) {
      const words = window.SplitText.create(quote, { type: "words" }).words;
      G.fromTo(words, { color: "#8792AB" }, {
        color: "#1F2330", stagger: 0.12, ease: "none",
        scrollTrigger: { trigger: quote, start: "top 82%", end: "bottom 48%", scrub: 0.6 }
      });
    }
    // Aperçu IA : petite entrée unique
    const aio = d.querySelector(".aio");
    if (aio) G.from(aio, { y: 30, opacity: 0, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: aio, start: "top 88%", once: true } });
  }

  const start = () => {
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(() => { intro(); scrollFx(); });
    else { intro(); scrollFx(); }
  };
  start();
})();
