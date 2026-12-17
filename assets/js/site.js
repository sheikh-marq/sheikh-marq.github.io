/* Sheikh Marq site behaviour. Small vanilla JS, no libraries. */
(function () {
  "use strict";
  var root = document.body.getAttribute("data-root") || "";

  /* Mobile navigation */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* One folder. Every category: tap or click to spread it open.
     Hover and keyboard focus also open it through CSS. */
  var folder = document.querySelector(".folder-wrap");
  var folderToggle = document.querySelector(".folder-toggle");
  if (folder && folderToggle) {
    folderToggle.addEventListener("click", function () {
      var open = folder.classList.toggle("open");
      folderToggle.setAttribute("aria-expanded", open ? "true" : "false");
      var hint = folder.querySelector(".folder-hint");
      if (hint) {
        hint.textContent = open
          ? "Tap again to close the folder"
          : "Hover, tap or press Enter to spread it open";
      }
    });
  }

  /* Render projects from projects-data.js.
     Containers use data-projects="recent", "all", "featured"
     or "category:<slug>", plus optional data-limit="6". */
  function esc(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function projectCard(p) {
    var names = window.CATEGORY_NAMES || {};
    var tools = (p.tools || []).map(function (t) {
      return "<span>" + esc(t) + "</span>";
    }).join("");
    var year = p.year ? "<span>" + esc(p.year) + "</span>" : "";
    return '<article class="project-card">' +
      '<img src="' + esc(root + p.image) + '" alt="' + esc(p.alt || p.title) + '" loading="lazy" width="800" height="600">' +
      '<div class="project-body">' +
      '<p class="project-cat">' + esc(names[p.category] || p.category) + "</p>" +
      "<h3>" + esc(p.title) + "</h3>" +
      "<p>" + esc(p.description) + "</p>" +
      '<div class="project-meta">' + year + tools + "</div>" +
      "</div></article>";
  }

  var containers = document.querySelectorAll("[data-projects]");
  if (containers.length && window.PROJECTS) {
    containers.forEach(function (box) {
      var mode = box.getAttribute("data-projects");
      var limit = parseInt(box.getAttribute("data-limit") || "0", 10);
      var list = window.PROJECTS.slice();
      if (mode === "recent") {
        list = list.filter(function (p) { return p.recent; });
      } else if (mode === "featured") {
        list = list.filter(function (p) { return p.featured; });
      } else if (mode.indexOf("category:") === 0) {
        var slug = mode.slice("category:".length);
        list = list.filter(function (p) { return p.category === slug; });
      }
      if (limit > 0) { list = list.slice(0, limit); }
      if (!list.length) {
        box.innerHTML = '<div class="empty-note">New work for this category is being prepared. ' +
          'See the latest pieces on <a href="https://www.behance.net/sheikh-marq" rel="noopener">Behance</a> ' +
          'or <a href="https://www.instagram.com/sheikh.marq_" rel="noopener">Instagram</a>.</div>';
        return;
      }
      box.innerHTML = list.map(projectCard).join("");
    });
  }

  /* Contact form: composes an email in the visitor's mail app.
     Nothing is stored or sent by this website. */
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

  /* Footer year */
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }
})();
