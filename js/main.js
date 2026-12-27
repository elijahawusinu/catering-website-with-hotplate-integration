/* ==========================================================================
   Site behaviour. You normally don't need to edit this file.
   Business details come from config.js, dishes from menu-data.js and
   photos from gallery-data.js.
   ========================================================================== */
(function () {
  "use strict";

  var C = window.SITE_CONFIG || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- Icons (inline SVG, no external icon library) ---------- */
  var ICONS = {
    logo: '<path d="M3 13h18M5 13a7 7 0 0 1 14 0M12 6V4M10 4h4M2 17h20"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    bag: '<path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7V6a3 3 0 0 1 6 0v1"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    pin: '<path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19c3-4 6-7 10-9"/>',
    truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    ring: '<circle cx="12" cy="14" r="6"/><path d="M9 5l3-2 3 2-3 3z"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',
    party: '<path d="M4 20l5-14 9 9-14 5z"/><path d="M14 4l1 2M19 9l2-1M17 5l2-2"/>',
    tray: '<path d="M3 16h18M5 16a7 7 0 0 1 14 0M12 9V7"/><path d="M2 19h20"/>',
    chef: '<path d="M7 14a4 4 0 1 1 1.5-7.7A4 4 0 0 1 16 6a4 4 0 1 1 1 8"/><path d="M7 14v6h10v-6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a5 5 0 0 1 5.5 5"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    left: '<path d="M15 6l-6 6 6 6"/>',
    right: '<path d="M9 6l6 6-6 6"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8z"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 3 2.5 5 5.5 5"/>',
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      (ICONS[name] || "") + "</svg>";
  }
  function renderIcons(root) {
    $$("[data-icon]", root).forEach(function (el) {
      el.innerHTML = icon(el.getAttribute("data-icon"));
      el.removeAttribute("data-icon");
    });
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Fill in business details from config.js ---------- */
  function applyConfig() {
    var ig = C.instagram || {};
    var igHandle = (ig.handle || "").replace(/^@/, "");
    var igUrl = igHandle ? "https://www.instagram.com/" + encodeURIComponent(igHandle) + "/" : "";
    var telDigits = (C.phone || "").replace(/[^\d+]/g, "");
    if (/^\d{10}$/.test(telDigits)) telDigits = "+1" + telDigits;   // US number without country code
    var telHref = telDigits ? "tel:" + telDigits : "";

    // Text values: <span data-config="businessName"></span>
    $$("[data-config]").forEach(function (el) {
      var key = el.getAttribute("data-config");
      var val = key === "instagramHandle" ? (igHandle ? "@" + igHandle : "") : C[key];
      if (val) el.textContent = val;
    });

    // Page title: replace the default business name with the configured one
    if (C.businessName) {
      document.title = document.title.replace("eatwithkorede", C.businessName);
    }

    // Order Now buttons → Hotplate storefront
    $$("[data-order]").forEach(function (a) {
      // Dish buttons skip the storefront and open the order page with all the dishes
      var url = (a.getAttribute("data-order") === "dish" && C.hotplateMenuUrl) || C.hotplateUrl;
      if (!url) return;
      a.href = url;
      if (C.openOrderLinksInNewTab !== false) {
        a.target = "_blank";
        a.rel = "noopener";
      }
    });
    if (C.hotplateUrl && /YOUR-STOREFRONT/i.test(C.hotplateUrl)) {
      console.warn("[site] Set your Hotplate storefront link in js/config.js (hotplateUrl).");
    }

    // Contact links
    $$('[data-link="phone"]').forEach(function (a) { if (telHref) a.href = telHref; });
    $$('[data-link="email"]').forEach(function (a) { if (C.email) a.href = "mailto:" + C.email; });
    $$('[data-link="instagram"]').forEach(function (a) {
      if (igUrl) { a.href = igUrl; a.target = "_blank"; a.rel = "noopener"; }
      else a.hidden = true;
    });
    $$('[data-link="facebook"]').forEach(function (a) {
      if (C.facebookUrl) { a.href = C.facebookUrl; a.target = "_blank"; a.rel = "noopener"; }
      else a.hidden = true;
    });
    $$('[data-link="tiktok"]').forEach(function (a) {
      if (C.tiktokUrl) { a.href = C.tiktokUrl; a.target = "_blank"; a.rel = "noopener"; }
      else a.hidden = true;
    });

    // Opening hours table
    $$("[data-hours]").forEach(function (tbody) {
      tbody.innerHTML = (C.hours || []).map(function (row) {
        return "<tr><td>" + esc(row[0]) + "</td><td>" + esc(row[1]) + "</td></tr>";
      }).join("");
    });

    $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* ---------- Header & mobile navigation ---------- */
  function initNav() {
    var header = $(".site-header");
    var toggle = $(".nav__toggle");
    var menu = $(".nav__menu");
    if (header) {
      var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    if (!toggle || !menu) return;
    function setOpen(open) {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.innerHTML = icon(open ? "close" : "menu");
    }
    toggle.addEventListener("click", function () { setOpen(!menu.classList.contains("is-open")); });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setOpen(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 900) setOpen(false); });
  }

  /* ---------- Menu ---------- */
  function tagClass(t) {
    var k = t.toLowerCase();
    if (k === "spicy") return "tag tag--hot";
    if (k === "popular" || k === "chef's pick") return "tag tag--pop";
    return "tag";
  }
  function dishCard(item) {
    var tags = (item.tags || []).map(function (t) { return '<span class="' + tagClass(t) + '">' + esc(t) + "</span>"; }).join("");
    var media = item.image
      ? '<div class="card__media"><img src="' + esc(item.image) + '" alt="' + esc(item.name) + '" loading="lazy" width="800" height="600"></div>'
      : "";
    var prices = (item.prices || []).map(function (p) {
      return '<li><span class="price-list__size">' + esc(p[0]) + '</span><span class="price">' + esc(p[1]) + "</span></li>";
    }).join("");
    return (
      '<article class="card reveal">' +
        media +
        '<div class="card__body">' +
          (tags ? '<div class="tags">' + tags + "</div>" : "") +
          '<div class="menu-item__head"><h3>' + esc(item.name) + "</h3></div>" +
          "<p>" + esc(item.description) + "</p>" +
          '<div class="card__footer">' +
            '<ul class="price-list">' + prices + "</ul>" +
            '<a class="btn btn--primary btn--sm" href="#" data-order="dish" aria-label="Order ' + esc(item.name) + ' on our online store">Order Now</a>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderFeatured() {
    var host = $("[data-featured-dishes]");
    if (!host || !window.MENU_ITEMS) return;
    var items = window.MENU_ITEMS.filter(function (i) { return i.featured; }).slice(0, 6);
    host.innerHTML = items.map(dishCard).join("");
  }

  function renderMenu() {
    var host = $("[data-menu]");
    var bar = $("[data-menu-filters]");
    if (!host || !window.MENU_ITEMS) return;
    var cats = (window.MENU_CATEGORIES || []).filter(function (c) {
      return window.MENU_ITEMS.some(function (i) { return i.category === c.id; });
    });

    host.innerHTML = cats.map(function (c) {
      var items = window.MENU_ITEMS.filter(function (i) { return i.category === c.id; });
      return (
        '<section class="menu-category" id="cat-' + esc(c.id) + '" data-cat="' + esc(c.id) + '">' +
          '<div class="menu-category__title"><h2>' + esc(c.name) + "</h2></div>" +
          '<div class="grid grid--3">' + items.map(dishCard).join("") + "</div>" +
        "</section>"
      );
    }).join("");

    if (bar) {
      bar.innerHTML = ['<button class="filter-btn is-active" type="button" data-filter="all" aria-pressed="true">All</button>']
        .concat(cats.map(function (c) {
          return '<button class="filter-btn" type="button" data-filter="' + esc(c.id) + '" aria-pressed="false">' + esc(c.name) + "</button>";
        })).join("");
      bar.addEventListener("click", function (e) {
        var btn = e.target.closest(".filter-btn");
        if (!btn) return;
        var f = btn.getAttribute("data-filter");
        $$(".filter-btn", bar).forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        $$(".menu-category", host).forEach(function (sec) {
          sec.hidden = f !== "all" && sec.getAttribute("data-cat") !== f;
        });
        btn.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
      });
    }
  }

  /* ---------- Gallery + lightbox ---------- */
  function renderGallery() {
    var host = $("[data-gallery]");
    var bar = $("[data-gallery-filters]");
    var items = window.GALLERY_ITEMS || [];
    if (!host) return;
    var limit = parseInt(host.getAttribute("data-limit") || "0", 10);
    var list = limit ? items.slice(0, limit) : items;

    host.innerHTML = list.map(function (g, idx) {
      return (
        '<button type="button" class="gallery__item reveal" data-index="' + idx + '" data-cat="' + esc(g.category) + '" aria-label="View larger: ' + esc(g.caption) + '">' +
          '<img src="' + esc(g.src) + '" alt="' + esc(g.caption) + '" loading="lazy">' +
          '<span class="gallery__caption">' + esc(g.caption) + "</span>" +
        "</button>"
      );
    }).join("");

    if (bar) {
      bar.addEventListener("click", function (e) {
        var btn = e.target.closest(".filter-btn");
        if (!btn) return;
        var f = btn.getAttribute("data-filter");
        $$(".filter-btn", bar).forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        $$(".gallery__item", host).forEach(function (it) {
          it.hidden = f !== "all" && it.getAttribute("data-cat") !== f;
        });
      });
    }

    // Lightbox
    var lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Photo viewer");
    lb.innerHTML =
      '<button class="lightbox__btn lightbox__close" type="button" aria-label="Close">' + icon("close") + "</button>" +
      '<button class="lightbox__btn lightbox__prev" type="button" aria-label="Previous photo">' + icon("left") + "</button>" +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button class="lightbox__btn lightbox__next" type="button" aria-label="Next photo">' + icon("right") + "</button>";
    document.body.appendChild(lb);
    var img = $("img", lb), cap = $("figcaption", lb), current = 0, lastFocus = null;

    function visibleIdx() {
      return $$(".gallery__item", host).filter(function (b) { return !b.hidden; })
        .map(function (b) { return parseInt(b.getAttribute("data-index"), 10); });
    }
    function show(i) {
      current = i;
      img.src = list[i].src;
      img.alt = list[i].caption;
      cap.textContent = list[i].caption;
    }
    function open(i) {
      lastFocus = document.activeElement;
      show(i);
      lb.classList.add("is-open");
      document.body.style.overflow = "hidden";
      $(".lightbox__close", lb).focus();
    }
    function close() {
      lb.classList.remove("is-open");
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    }
    function step(d) {
      var v = visibleIdx();
      var pos = v.indexOf(current);
      show(v[(pos + d + v.length) % v.length]);
    }
    host.addEventListener("click", function (e) {
      var b = e.target.closest(".gallery__item");
      if (b) open(parseInt(b.getAttribute("data-index"), 10));
    });
    $(".lightbox__close", lb).addEventListener("click", close);
    $(".lightbox__prev", lb).addEventListener("click", function () { step(-1); });
    $(".lightbox__next", lb).addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
    // Swipe on phones
    var x0 = null;
    lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      x0 = null;
    });
  }

  /* ---------- Instagram ---------- */
  function renderInstagram() {
    var host = $("[data-instagram]");
    if (!host) return;
    var ig = C.instagram || {};
    var handle = (ig.handle || "").replace(/^@/, "");
    var profile = handle ? "https://www.instagram.com/" + encodeURIComponent(handle) + "/" : "#";
    var posts = (ig.posts || []).filter(Boolean);

    // 1) A feed widget (LightWidget, SnapWidget, …): always up to date
    if (ig.widgetEmbedUrl) {
      host.innerHTML = '<iframe class="ig-widget" src="' + esc(ig.widgetEmbedUrl) +
        '" title="Latest Instagram posts" loading="lazy" scrolling="no" allowtransparency="true"></iframe>';
      return;
    }

    // 2) Chosen posts: Instagram's own embed, cropped to just the picture (see .ig-post
    //    in styles.css) so every post is the same size and matches the site colours
    if (posts.length) {
      host.innerHTML = '<div class="ig-posts">' + posts.slice(0, 6).map(function (url) {
        var base = url.split(/[?#]/)[0].replace(/\/*$/, "/");
        return '<a class="ig-post" href="' + esc(base) + '" target="_blank" rel="noopener">' +
          '<span class="ig-post__frame"><iframe src="' + esc(base) + 'embed/" title="Instagram post" loading="lazy" ' +
            'scrolling="no" tabindex="-1" aria-hidden="true"></iframe></span>' +
          '<span class="ig-post__label">' + icon("instagram") + "View on Instagram</span></a>";
      }).join("") + "</div>";
      return;
    }

    // 3) Fallback: photo grid that links to the profile
    var pics = (window.GALLERY_ITEMS || []).slice(0, 6);
    host.innerHTML = '<div class="ig-grid">' + pics.map(function (p) {
      return '<a class="ig-tile" href="' + profile + '" target="_blank" rel="noopener" aria-label="See more on Instagram">' +
        '<img src="' + esc(p.src) + '" alt="' + esc(p.caption) + '" loading="lazy">' + icon("instagram") + "</a>";
    }).join("") + "</div>";
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Contact form: pre-fill the event type from ?type= ---------- */
  function initForm() {
    var sel = $("#event-type");
    if (!sel) return;
    var t = new URLSearchParams(window.location.search).get("type");
    if (t) {
      $$("option", sel).forEach(function (o) { if (o.value.toLowerCase() === t.toLowerCase()) sel.value = o.value; });
    }
    var date = $("#event-date");
    if (date) date.min = new Date().toISOString().slice(0, 10);

    // Send the quote request to Netlify Forms in the background, so a problem
    // shows a friendly message instead of an error page.
    var form = sel.form;
    var status = $(".form-status", form);
    var button = $('button[type="submit"]', form);
    if (!form || !window.fetch) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var label = button.textContent;
      button.disabled = true;
      button.textContent = "Sending…";
      if (status) status.hidden = true;
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      }).then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        window.location.href = form.getAttribute("action") || "thank-you.html";
      }).catch(function () {
        button.disabled = false;
        button.textContent = label;
        if (!status) return;
        var contact = [C.phone ? "call or text " + C.phone : "", C.email ? "email " + C.email : ""]
          .filter(Boolean).join(" or ");
        status.textContent = "Sorry, your request couldn't be sent right now. Please try again" +
          (contact ? ", or " + contact : "") + ".";
        // Offer to send the same details by email, so the request isn't lost
        if (C.email) {
          var fd = new FormData(form), lines = [];
          [["name", "Name"], ["email", "Email"], ["phone", "Phone"], ["event_type", "Event type"],
           ["event_date", "Event date"], ["guests", "Guests"], ["location", "Location"], ["message", "Details"]]
            .forEach(function (f) { if (fd.get(f[0])) lines.push(f[1] + ": " + fd.get(f[0])); });
          var a = document.createElement("a");
          a.className = "btn btn--outline btn--block mt-2";
          a.href = "mailto:" + C.email + "?subject=" + encodeURIComponent("Catering quote request") +
            "&body=" + encodeURIComponent(lines.join("\n"));
          a.textContent = "Send this request by email instead";
          status.appendChild(a);
        }
        status.hidden = false;
      });
    });
  }

  /* ---------- Boot ---------- */
  function boot() {
    renderFeatured();
    renderMenu();
    renderGallery();
    renderInstagram();
    renderIcons(document);
    applyConfig();
    initNav();
    initForm();
    initReveal();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
