/* Sheikh Marq site behaviour. Vanilla JS; GSAP enhances when available.
   Animations ported from the original site: scroll progress, reveal on
   scroll, card spotlight, hero scrub. Everything works without GSAP. */
(function () {
  "use strict";
  var root = document.body.getAttribute("data-root") || "";
  var reduce = !!(window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  function lang() { return window.SM_LANG || "en"; }
  function ar(key, en) {
    return (lang() === "ar" && window.SM_AR && window.SM_AR[key]) || en;
  }

  /* Mobile navigation */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Scroll progress bar + hero scroll hint fade (old site behaviour) */
  var bar = document.getElementById("progress");
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || 0;
    document.documentElement.classList.toggle("is-scrolled", y > 60);
    if (bar) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, y / h) : 0) + ")";
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll(
    "main section .section-head, main .card, main .article-card, main .faq-item, " +
    "main .split > div, main .cta-band, main .article-body > h2, main .contact-form, main .social-list");
  revealEls.forEach(function (el, i) {
    el.classList.add("reveal");
    if (i % 3 === 1) { el.style.transitionDelay = ".08s"; }
    if (i % 3 === 2) { el.style.transitionDelay = ".16s"; }
  });
  if (reduce || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in"); io.unobserve(e.target);
          setTimeout(function () { e.target.style.transitionDelay = ""; }, 1000);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
    /* Safety: never leave content hidden */
    setTimeout(function () {
      revealEls.forEach(function (el) { el.classList.add("in"); });
    }, 4000);
  }

  /* Card spotlight follows the mouse (old service-tile effect) */
  var hoverMQ = window.matchMedia ?
    window.matchMedia("(hover: hover) and (pointer: fine)") : { matches: true };
  if (!reduce && hoverMQ.matches) {
    document.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") { return; }
      var card = e.target.closest ?
        e.target.closest(".card,.project-card,.article-card,.faq-item") : null;
      if (!card) { return; }
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    }, { passive: true });
  }

  /* GSAP hero scrub, graceful fallback when the CDN is unavailable */
  if (!reduce && window.gsap && window.ScrollTrigger) {
    try {
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.ScrollTrigger.config({ ignoreMobileResize: true });
      var hero = document.querySelector(".hero, .page-hero");
      if (hero) {
        var tl = window.gsap.timeline({
          scrollTrigger: {
            trigger: hero, start: "top top", end: "bottom top",
            scrub: 0.6, invalidateOnRefresh: true
          }
        });
        tl.to(hero.querySelectorAll(".orb"), { y: 90, ease: "none" }, 0)
          .to(hero.querySelector(".hero-bg, .hero-grid"), { y: 50, ease: "none" }, 0)
          .to(hero.querySelector(".wrap"), { y: 36, opacity: 0.35, ease: "none" }, 0);
      }
      window.addEventListener("sm-langchange", function () {
        setTimeout(function () { window.ScrollTrigger.refresh(); }, 250);
      });
    } catch (err) { /* animations are an enhancement only */ }
  }

  /* One folder. Every category */
  var folder = document.querySelector(".folder-wrap");
  var folderToggle = document.querySelector(".folder-toggle");
  function folderHint(open) {
    var hint = folder ? folder.querySelector(".folder-hint") : null;
    if (!hint) { return; }
    hint.textContent = open ?
      ar("folder.hint.open", "Tap again to close the folder") :
      ar("folder.hint.closed", "Hover, tap or press Enter to spread it open");
  }
  if (folder && folderToggle) {
    folderToggle.addEventListener("click", function () {
      var open = folder.classList.toggle("open");
      folderToggle.setAttribute("aria-expanded", open ? "true" : "false");
      folderHint(open);
    });
    document.addEventListener("sm-langchange", function () {
      folderHint(folder.classList.contains("open"));
    });
  }

  /* Projects from projects-data.js; category names translate */
  function esc(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function projectCard(p) {
    var names = window.CATEGORY_NAMES || {};
    var catName = lang() === "ar" ?
      ar("cat." + p.category, names[p.category] || p.category) :
      (names[p.category] || p.category);
    var tools = (p.tools || []).map(function (t) {
      return "<span>" + esc(t) + "</span>";
    }).join("");
    var year = p.year ? "<span>" + esc(p.year) + "</span>" : "";
    return '<article class="project-card reveal in">' +
      '<img src="' + esc(root + p.image) + '" alt="' + esc(p.alt || p.title) +
      '" loading="lazy" width="800" height="600">' +
      '<div class="project-body">' +
      '<p class="project-cat">' + esc(catName) + "</p>" +
      "<h3>" + esc(p.title) + "</h3>" +
      "<p>" + esc(p.description) + "</p>" +
      '<div class="project-meta">' + year + tools + "</div>" +
      "</div></article>";
  }
  function renderProjects() {
    var containers = document.querySelectorAll("[data-projects]");
    if (!containers.length || !window.PROJECTS) { return; }
    containers.forEach(function (box) {
      var mode = box.getAttribute("data-projects");
      var limit = parseInt(box.getAttribute("data-limit") || "0", 10);
      var list = window.PROJECTS.slice();
      if (mode === "recent") {
        /* One aligned slide per category, in category order:
           Logos, Brand identity, Social media, Posters, Print work,
           Website design, AI-assisted visuals. Newest recent piece
           in each category wins; falls back to first piece. */
        var order = ["logo-design", "brand-identity", "social-media-design",
          "posters", "print-work", "website-design", "ai-assisted-visuals"];
        list = order.map(function (slug) {
          return list.filter(function (p) { return p.category === slug && p.recent; })[0] ||
            list.filter(function (p) { return p.category === slug; })[0];
        }).filter(Boolean);
      } else if (mode === "featured") {
        list = list.filter(function (p) { return p.featured; });
      } else if (mode.indexOf("category:") === 0) {
        var slug = mode.slice("category:".length);
        list = list.filter(function (p) { return p.category === slug; });
      }
      if (limit > 0) { list = list.slice(0, limit); }
      if (!list.length) {
        box.innerHTML = '<div class="empty-note">' + ar("empty.note",
          'New work for this category is being prepared. See the latest pieces on ' +
          '<a href="https://www.behance.net/sheikh-marq" rel="noopener">Behance</a> or ' +
          '<a href="https://www.instagram.com/sheikh.marq_" rel="noopener">Instagram</a>.') +
          "</div>";
        return;
      }
      box.innerHTML = list.map(projectCard).join("");
    });
  }
  renderProjects();
  initRecentTracks();
  document.addEventListener("sm-langchange", function () {
    renderProjects(); initRecentTracks();
  });


  /* ---------- Recent projects track: centre reveal, drag, RTL-safe ----------
     A slide is dark while away from the centre of the screen and
     reveals clear and bright when centred, in both scroll directions,
     on mobile and desktop. Native horizontal scrolling keeps RTL
     correct: in Arabic the track starts from the right. */
  function initRecentTracks() {
    document.querySelectorAll(".recent-track").forEach(function (track) {
      var cards = Array.prototype.slice.call(track.querySelectorAll(".project-card"));
      if (!cards.length) { return; }
      if (reduce) {
        cards.forEach(function (c) { c.classList.add("is-centered"); });
        return;
      }
      var raf = null;
      function update() {
        raf = null;
        var cx = window.innerWidth / 2, cy = window.innerHeight / 2, best = null, bestScore = 1e9;
        cards.forEach(function (card) {
          var r = card.getBoundingClientRect();
          var dx = Math.abs(r.left + r.width / 2 - cx) / window.innerWidth;
          var dy = Math.abs(r.top + r.height / 2 - cy) / window.innerHeight;
          var score = dx * 1.6 + dy;
          if (dx < 0.42 && dy < 0.55 && score < bestScore) { bestScore = score; best = card; }
        });
        cards.forEach(function (card) {
          card.classList.toggle("is-centered", card === best);
        });
      }
      function queue() { if (!raf) { raf = window.requestAnimationFrame(update); } }
      track.addEventListener("scroll", queue, { passive: true });
      window.addEventListener("scroll", queue, { passive: true });
      window.addEventListener("resize", queue);
      document.addEventListener("sm-langchange", function () { setTimeout(queue, 60); });
      /* Drag to scroll (mouse and touch via pointer events).
         scrollLeft arithmetic works in both LTR and RTL browsers. */
      var down = false, startX = 0, startScroll = 0, moved = false;
      track.addEventListener("pointerdown", function (e) {
        down = true; moved = false; startX = e.clientX; startScroll = track.scrollLeft;
      });
      track.addEventListener("pointermove", function (e) {
        if (!down) { return; }
        var dx = e.clientX - startX;
        if (Math.abs(dx) > 4) { moved = true; track.classList.add("dragging"); }
        if (moved) { track.scrollLeft = startScroll - dx; }
      });
      ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) {
        track.addEventListener(ev, function () {
          down = false; track.classList.remove("dragging"); queue();
        });
      });
      track.addEventListener("click", function (e) {
        if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
      }, true);
      queue();
    });
  }

  /* ---------- From my feed: blurred flip cards, flip then redirect ---------- */
  function renderFeed() {
    var box = document.querySelector("[data-feed]");
    if (!box || !window.FEED_ITEMS) { return; }
    box.innerHTML = window.FEED_ITEMS.map(function (item) {
      var label = ar("feed.tap", "Tap to open");
      return '<button class="feed-card" type="button" data-link="' + esc(item.link) + '" ' +
        'aria-label="' + esc(item.platform + " " + item.title) + '">' +
        '<span class="feed-inner">' +
        '<span class="feed-face feed-front"><img src="' + esc(root + item.thumbnail) +
          '" alt="" loading="lazy" width="600" height="600">' +
          '<span class="feed-platform">' + esc(item.platform) + "</span>" +
          '<span class="feed-title">' + esc(item.title) + "</span>" +
          '<span class="feed-tap">' + esc(label) + "</span></span>" +
        '<span class="feed-face feed-back"><img src="' + esc(root + item.thumbnail) +
          '" alt="" loading="lazy" width="600" height="600">' +
          '<span class="feed-platform">' + esc(item.platform) + "</span>" +
          '<span class="feed-title">' + esc(item.title) + "</span>" +
          '<span class="feed-tap">' + esc(ar("feed.opening", "Opening on")) + " " +
          esc(item.platform) + "</span></span>" +
        "</span></button>";
    }).join("");
    box.querySelectorAll(".feed-card").forEach(function (card) {
      card.addEventListener("click", function () {
        var link = card.getAttribute("data-link");
        if (card.classList.contains("flipped")) { return; }
        card.classList.add("flipped");
        window.setTimeout(function () {
          window.open(link, "_blank", "noopener");
          window.setTimeout(function () { card.classList.remove("flipped"); }, 600);
        }, reduce ? 0 : 650);
      });
    });
  }
  renderFeed();
  document.addEventListener("sm-langchange", renderFeed);

  /* ---------- Design work I do: scroll lighting, one by one ----------
     Cards light up with colour as they reach the centre while
     scrolling down, and turn off step by step scrolling back up.
     Desktop keeps the mouse spotlight as well. */
  function initServiceLighting() {
    var cards = document.querySelectorAll(".service-card");
    if (!cards.length) { return; }
    if (reduce || !("IntersectionObserver" in window)) {
      cards.forEach(function (c) { c.classList.add("is-lit"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        e.target.classList.toggle("is-lit", e.isIntersecting);
      });
    }, { rootMargin: "-42% 0px -42% 0px", threshold: 0 });
    cards.forEach(function (c) { io.observe(c); });
  }
  initServiceLighting();

  /* Contact form: composes an email, stores nothing */
  var form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = form.querySelector("#cf-name").value.trim();
      var type = form.querySelector("#cf-type").value;
      var message = form.querySelector("#cf-message").value.trim();
      var subject = "Project enquiry: " + type;
      var body = "Name: " + name + "\nProject type: " + type + "\n\n" + message;
      window.location.href = "mailto:sheikh.marq@gmail.com?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }

  /* Footer year (also after language swaps the footer note) */
  function setYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }
  setYear();
  document.addEventListener("sm-langchange", setYear);

  /* Claude design: hero line reveal, mouse glow, nav shrink on scroll */
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { document.documentElement.classList.add("ready"); });
  });
  var header = document.querySelector(".site-header");
  function navState() { if (header) header.classList.toggle("scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", navState, { passive: true }); navState();
  var hero = document.querySelector(".hero"), glow = document.querySelector(".hero .glow");
  if (hero && glow && !reduce) {
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      glow.style.transform = "translate(" + (e.clientX - r.left) + "px," + (e.clientY - r.top) + "px)";
    });
  }
})();
