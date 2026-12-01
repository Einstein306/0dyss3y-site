(function () {
  "use strict";

  var lang = document.documentElement.getAttribute("lang") === "en" ? "en" : "fr";
  var i18n = {
    fr: { all: "Tout", offensive: "Offensif", defensive: "Défensif", infra: "Infrastructure", upcoming: "à venir", past: "passé" },
    en: { all: "All", offensive: "Offensive", defensive: "Defensive", infra: "Infrastructure", upcoming: "upcoming", past: "past" }
  };
  var t = i18n[lang];

  function safeStorage(fn, fallback) {
    try { return fn(); } catch (e) { return fallback; }
  }

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector("[data-menu-toggle]");
  var sidebar = document.querySelector(".sidebar");
  if (toggle && sidebar) {
    toggle.addEventListener("click", function () {
      var open = sidebar.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && sidebar.classList.contains("is-open")) {
        sidebar.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------- Thème clair / sombre ---------- */
  var themeBtn = document.querySelector("[data-theme-toggle]");
  var root = document.documentElement;
  var savedTheme = safeStorage(function () { return localStorage.getItem("theme"); }, null);
  if (savedTheme) root.setAttribute("data-theme", savedTheme);
  function syncThemeBtn() {
    if (!themeBtn) return;
    var isLight = root.getAttribute("data-theme") === "light";
    themeBtn.setAttribute("aria-pressed", isLight ? "true" : "false");
  }
  syncThemeBtn();
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      safeStorage(function () { localStorage.setItem("theme", next); return true; }, false);
      syncThemeBtn();
    });
  }

  /* ---------- Sélecteur de langue : mémorise le choix ---------- */
  document.querySelectorAll("[data-lang-link]").forEach(function (a) {
    a.addEventListener("click", function () {
      safeStorage(function () { localStorage.setItem("lang", a.getAttribute("data-lang-link")); return true; }, false);
    });
  });

  /* ---------- Onglets (page Writeups) ---------- */
  var tabsNav = document.querySelector(".tabs-nav");
  if (tabsNav) {
    var tabBtns = Array.prototype.slice.call(tabsNav.querySelectorAll(".tab-btn"));
    var panels = Array.prototype.slice.call(document.querySelectorAll(".tab-panel"));
    function activateTab(id) {
      tabBtns.forEach(function (b) { b.setAttribute("aria-selected", b.getAttribute("data-tab") === id ? "true" : "false"); });
      panels.forEach(function (p) { p.hidden = p.getAttribute("data-tab-panel") !== id; });
    }
    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activateTab(btn.getAttribute("data-tab"));
        safeStorage(function () { return true; }, false);
      });
    });
    var hash = window.location.hash.replace("#", "");
    var initial = panels.some(function (p) { return p.getAttribute("data-tab-panel") === hash; }) ? hash : tabBtns[0].getAttribute("data-tab");
    activateTab(initial);
  }

  /* ---------- Filtres CTF (catégorie + événement) ---------- */
  var ctfFilterGroups = document.querySelectorAll("[data-ctf-filter-group]");
  if (ctfFilterGroups.length) {
    var ctfState = { categorie: "all", evenement: "all" };
    var ctfCards = Array.prototype.slice.call(document.querySelectorAll("[data-ctf-card]"));
    function applyCtfFilters() {
      ctfCards.forEach(function (card) {
        var okCat = ctfState.categorie === "all" || card.getAttribute("data-categorie") === ctfState.categorie;
        var okEvt = ctfState.evenement === "all" || card.getAttribute("data-evenement") === ctfState.evenement;
        card.style.display = (okCat && okEvt) ? "" : "none";
      });
    }
    ctfFilterGroups.forEach(function (group) {
      var key = group.getAttribute("data-ctf-filter-group");
      group.querySelectorAll(".filter-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          group.querySelectorAll(".filter-btn").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
          btn.setAttribute("aria-pressed", "true");
          ctfState[key] = btn.getAttribute("data-filter");
          applyCtfFilters();
        });
      });
    });
  }

  /* ---------- Filtres projets (Tout / Offensif / Défensif / Infrastructure) ---------- */
  var filterBar = document.querySelector(".filter-bar");
  if (filterBar) {
    var buttons = Array.prototype.slice.call(filterBar.querySelectorAll(".filter-btn"));
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-type]"));
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        btn.setAttribute("aria-pressed", "true");
        var filter = btn.getAttribute("data-filter");
        cards.forEach(function (card) {
          var show = filter === "all" || card.getAttribute("data-type") === filter;
          card.style.display = show ? "" : "none";
        });
      });
    });
  }

  /* ---------- Badge à venir / passé sur événements datés ---------- */
  document.querySelectorAll("[data-event-date]").forEach(function (el) {
    var when = new Date(el.getAttribute("data-event-date"));
    var badge = el.querySelector(".badge");
    if (!badge || isNaN(when.getTime())) return;
    var isPast = when.getTime() < Date.now();
    badge.textContent = isPast ? t.past : t.upcoming;
    badge.setAttribute("data-status", isPast ? "passe" : "a-venir");
  });

  /* ---------- Animation terminal (une seule fois, désactivée si reduced-motion) ---------- */
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var terminal = document.querySelector("[data-terminal]");
  if (terminal && !reduceMotion) {
    var lines = Array.prototype.slice.call(terminal.querySelectorAll("[data-type-text]"));
    lines.forEach(function (line) { line.dataset.full = line.textContent; line.textContent = ""; });
    var li = 0;
    function typeLine() {
      if (li >= lines.length) return;
      var el = lines[li];
      var full = el.dataset.full;
      var ci = 0;
      (function step() {
        el.textContent = full.slice(0, ci);
        ci++;
        if (ci <= full.length) {
          setTimeout(step, 18);
        } else {
          li++;
          setTimeout(typeLine, 220);
        }
      })();
    }
    typeLine();
  }

  /* ---------- Révélation au scroll (kill-chain, cartes) + compteurs ---------- */
  if (!reduceMotion && "IntersectionObserver" in window) {
    var revealTargets = Array.prototype.slice.call(document.querySelectorAll(".kill-chain-step, .reveal"));
    if (revealTargets.length) {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry, i) {
          if (entry.isIntersecting) {
            setTimeout(function () { entry.target.classList.add("is-visible"); }, i * 60);
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      revealTargets.forEach(function (el) { revealObserver.observe(el); });
    }

    var statNums = Array.prototype.slice.call(document.querySelectorAll(".stat-num"));
    if (statNums.length) {
      var statObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var target = parseInt(el.textContent, 10);
          if (isNaN(target)) return;
          var start = null;
          var duration = 700;
          function step(ts) {
            if (!start) start = ts;
            var progress = Math.min((ts - start) / duration, 1);
            el.textContent = Math.round(progress * target);
            if (progress < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
          statObserver.unobserve(el);
        });
      }, { threshold: 0.4 });
      statNums.forEach(function (el) { statObserver.observe(el); });
    }
  } else {
    document.querySelectorAll(".kill-chain-step, .reveal").forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Visionneuse de certificats (dialog natif) ---------- */
  var lightbox = document.querySelector("[data-lightbox]");
  if (lightbox) {
    var lightboxImg = lightbox.querySelector("img");
    document.querySelectorAll("[data-lightbox-trigger]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        lightboxImg.src = btn.getAttribute("data-lightbox-trigger");
        lightboxImg.alt = btn.getAttribute("data-lightbox-alt") || "";
        lightbox.showModal();
      });
    });
    var closeBtn = lightbox.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.addEventListener("click", function () { lightbox.close(); });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) lightbox.close();
    });
  }

  /* ---------- Copier l'ID d'un certificat ---------- */
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy") || "";
      var done = function () {
        var original = btn.textContent;
        btn.textContent = lang === "en" ? "Copied" : "Copié";
        btn.setAttribute("data-copied", "true");
        setTimeout(function () { btn.textContent = original; btn.removeAttribute("data-copied"); }, 1500);
      };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, done);
        } else {
          done();
        }
      } catch (e) {
        done();
      }
    });
  });

  /* ---------- Barre de progression de lecture ---------- */
  var progress = document.querySelector(".reading-progress");
  if (progress) {
    window.addEventListener("scroll", function () {
      var h = document.documentElement;
      var scrolled = h.scrollTop;
      var max = h.scrollHeight - h.clientHeight;
      progress.style.width = max > 0 ? (scrolled / max) * 100 + "%" : "0%";
    }, { passive: true });
  }
})();
