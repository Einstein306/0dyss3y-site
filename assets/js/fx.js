/* fx.js — couche visuelle additive. Chargé AVANT main.js : se contente d'ajouter
   des classes/attributs/éléments, ne modifie jamais le comportement déjà géré par
   main.js (thème, langue, onglets, filtres, lightbox, compteurs, terminal). */
(function () {
  "use strict";

  var lang = document.documentElement.getAttribute("lang") === "en" ? "en" : "fr";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var pointerFine = window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  function safeStorage(fn, fallback) {
    try { return fn(); } catch (e) { return fallback; }
  }

  /* ---------- 1. Boot séquence (première visite seulement) ---------- */
  function initBoot() {
    if (reduceMotion) return;
    var seen = safeStorage(function () { return localStorage.getItem("fx-boot-seen"); }, "1");
    if (seen) return;

    var copy = lang === "en"
      ? {
          lines: [
            "[ OK ] loading modules AD · PENTEST · SIEM · NETWORK",
            "[ OK ] mounting writeups and case studies",
            "[ OK ] starting terminal session"
          ],
          granted: "ACCESS GRANTED",
          skip: "click or press any key to skip"
        }
      : {
          lines: [
            "[ OK ] chargement des modules AD · PENTEST · SIEM · NETWORK",
            "[ OK ] montage des writeups et études de cas",
            "[ OK ] démarrage de la session terminal"
          ],
          granted: "ACCESS GRANTED",
          skip: "clic ou touche pour passer"
        };

    var el = document.createElement("div");
    el.id = "fx-boot";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    var linesHtml = copy.lines.map(function (l) {
      var idx = l.indexOf("]");
      return "<p><span class=\"fx-ok\">" + l.slice(0, idx + 1) + "</span>" + l.slice(idx + 1) + "</p>";
    }).join("");
    el.innerHTML =
      "<div class=\"fx-boot-inner\">" +
        linesHtml +
        "<div class=\"fx-bar\"><div class=\"fx-bar-fill\"></div></div>" +
        "<p class=\"fx-granted\">" + copy.granted + "</p>" +
        "<p class=\"fx-skip\">" + copy.skip + "</p>" +
      "</div>";
    document.body.insertBefore(el, document.body.firstChild);

    var fill = el.querySelector(".fx-bar-fill");
    requestAnimationFrame(function () { fill.style.width = "100%"; });

    var done = false;
    function finish() {
      if (done) return;
      done = true;
      safeStorage(function () { localStorage.setItem("fx-boot-seen", "1"); return true; }, false);
      el.classList.add("is-leaving");
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 320);
      document.removeEventListener("keydown", finish);
      el.removeEventListener("click", finish);
    }

    setTimeout(function () { el.classList.add("is-granted"); }, 1700);
    setTimeout(finish, 2200);
    el.addEventListener("click", finish);
    document.addEventListener("keydown", finish);
  }

  /* ---------- 2. Fond canvas : graphe réseau discret ---------- */
  function initBgCanvas() {
    if (reduceMotion || !document.createElement("canvas").getContext) return;

    var canvas = document.createElement("canvas");
    canvas.id = "fx-bg";
    canvas.setAttribute("aria-hidden", "true");
    document.body.insertBefore(canvas, document.body.firstChild);
    var ctx = canvas.getContext("2d");

    var w = 0, h = 0, nodes = [];
    var mouse = { x: -9999, y: -9999 };
    var rgb = "78, 168, 255";

    function refreshColor() {
      var cs = getComputedStyle(document.documentElement);
      rgb = (cs.getPropertyValue("--blue-rgb") || "").trim() || "78, 168, 255";
    }
    refreshColor();
    if ("MutationObserver" in window) {
      new MutationObserver(refreshColor).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      var isMobile = w < 700;
      var density = isMobile ? 0.00006 : 0.00012;
      var count = Math.min(isMobile ? 35 : 80, Math.max(16, Math.round(w * h * density)));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15
        });
      }
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    window.addEventListener("mouseleave", function () { mouse.x = -9999; mouse.y = -9999; });

    var running = !document.hidden;
    var rafId = null;
    document.addEventListener("visibilitychange", function () {
      running = !document.hidden;
      if (running) rafId = requestAnimationFrame(tick);
    });

    function tick() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      var n, i, j, a, b, dx, dy, d2;
      for (i = 0; i < nodes.length; i++) {
        n = nodes[i];
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        dx = mouse.x - n.x; dy = mouse.y - n.y;
        d2 = dx * dx + dy * dy;
        if (d2 < 18000) {
          var f = (18000 - d2) / 18000 * 0.0025;
          n.vx -= dx * f; n.vy -= dy * f;
        }
        var sp = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
        if (sp > 0.6) { n.vx = (n.vx / sp) * 0.6; n.vy = (n.vy / sp) * 0.6; }
      }
      ctx.lineWidth = 1;
      for (i = 0; i < nodes.length; i++) {
        for (j = i + 1; j < nodes.length; j++) {
          a = nodes[i]; b = nodes[j];
          dx = a.x - b.x; dy = a.y - b.y;
          d2 = dx * dx + dy * dy;
          if (d2 < 16000) {
            ctx.strokeStyle = "rgba(" + rgb + ", " + ((1 - d2 / 16000) * 0.22) + ")";
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      ctx.fillStyle = "rgba(" + rgb + ", 0.5)";
      for (i = 0; i < nodes.length; i++) {
        ctx.beginPath(); ctx.arc(nodes[i].x, nodes[i].y, 1.5, 0, Math.PI * 2); ctx.fill();
      }
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
  }

  /* ---------- 3. Décryptage des h1/h2 (texte pur) à l'apparition ---------- */
  function initDecrypt() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!<>-_/\\[]{}=+*^?#$";
    var heads = Array.prototype.slice.call(document.querySelectorAll("h1, h2")).filter(function (h) {
      return h.children.length === 0 && h.textContent.trim().length > 0;
    });
    if (!heads.length) return;

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        obs.unobserve(entry.target);
        scramble(entry.target);
      });
    }, { threshold: 0.4 });
    heads.forEach(function (h) { obs.observe(h); });

    function scramble(el) {
      var final = el.textContent;
      var len = final.length;
      if (!len) return;
      var totalFrames = Math.min(26, Math.max(10, len));
      var revealEvery = Math.max(1, Math.ceil(totalFrames / len));
      var frame = 0;
      function step() {
        frame++;
        var revealed = Math.min(len, Math.floor(frame / revealEvery));
        var out = "";
        for (var i = 0; i < len; i++) {
          if (i < revealed || final.charAt(i) === " ") out += final.charAt(i);
          else out += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        el.textContent = out;
        if (revealed < len) requestAnimationFrame(step);
        else el.textContent = final;
      }
      requestAnimationFrame(step);
    }
  }

  /* ---------- 4. Halo + tilt 3D sur les cartes ---------- */
  function initTilt() {
    if (reduceMotion || !pointerFine) return;
    var els = document.querySelectorAll(".card, .cert-card, .stat, .kill-chain-step");
    Array.prototype.forEach.call(els, function (el) {
      el.classList.add("fx-tilt");
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        var rx = (0.5 - py) * 6;
        var ry = (px - 0.5) * 6;
        el.style.setProperty("--mx", (px * 100) + "%");
        el.style.setProperty("--my", (py * 100) + "%");
        el.style.transform = "perspective(600px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateY(-2px)";
        el.classList.add("fx-active");
      }, { passive: true });
      el.addEventListener("mouseleave", function () {
        el.style.transform = "";
        el.style.removeProperty("--mx");
        el.style.removeProperty("--my");
        el.classList.remove("fx-active");
      });
    });
  }

  /* ---------- 5. Reveal étendu (sections "plates", timeline, callout, cert-card) ---------- */
  function extendReveal() {
    var sections = document.querySelectorAll("main .container > section, main .container > article");
    Array.prototype.forEach.call(sections, function (s) {
      if (s.classList.contains("hero") || s.classList.contains("stat-bar")) return;
      if (s.querySelector(".reveal, .card, .cert-card, .kill-chain-step, .stat-num")) return;
      s.classList.add("reveal");
    });
    var others = document.querySelectorAll(".timeline-item, .callout, .cert-card");
    Array.prototype.forEach.call(others, function (el) { el.classList.add("reveal"); });
  }

  /* ---------- 6. Sidebar vivante : data-text pour le glitch du handle ---------- */
  function initSidebarFx() {
    var handles = document.querySelectorAll(".identity-handle");
    Array.prototype.forEach.call(handles, function (el) {
      if (!el.getAttribute("data-text")) el.setAttribute("data-text", el.textContent);
    });
  }

  /* ---------- 7. Transitions douces entre pages (liens internes) ---------- */
  function initPageTransitions() {
    if (reduceMotion) return;
    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest ? e.target.closest("a[href]") : null;
      if (!a) return;
      var href = a.getAttribute("href") || "";
      if (!href || href.charAt(0) === "#" || href.indexOf("mailto:") === 0 || href.indexOf("tel:") === 0) return;
      if (a.target && a.target !== "" && a.target !== "_self") return;
      if (a.hasAttribute("download")) return;
      var url;
      try { url = new URL(a.href, window.location.href); } catch (err) { return; }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.hash) return;

      e.preventDefault();
      document.body.classList.add("fx-leaving");
      setTimeout(function () { window.location.href = a.href; }, 160);
    });
  }

  /* ---------- 8. Boutons magnétiques ---------- */
  function initMagnetic() {
    if (reduceMotion || !pointerFine) return;
    var btns = document.querySelectorAll(".btn, .filter-btn");
    Array.prototype.forEach.call(btns, function (btn) {
      if (btn.getAttribute("aria-disabled") === "true") return;
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var mx = (e.clientX - r.left - r.width / 2) * 0.18;
        var my = (e.clientY - r.top - r.height / 2) * 0.35;
        btn.style.transform = "translate(" + mx.toFixed(1) + "px, " + my.toFixed(1) + "px)";
      }, { passive: true });
      btn.addEventListener("mouseleave", function () { btn.style.transform = ""; });
    });
  }

  /* ---------- 9. Easter egg console ---------- */
  function consoleEgg() {
    try {
      console.log(
        "%c0dyss3y%c — pentester AD & réseau · analyste SOC\nhttps://github.com/Einstein306/0dyss3y-site",
        "font-family:monospace;font-size:14px;color:#4EA8FF;font-weight:bold;",
        "font-family:monospace;color:#9AA7B5;"
      );
    } catch (e) { /* no-op */ }
  }

  initBoot();
  initBgCanvas();
  extendReveal();
  initSidebarFx();
  initTilt();
  initPageTransitions();
  initMagnetic();
  consoleEgg();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDecrypt);
  } else {
    initDecrypt();
  }
})();
