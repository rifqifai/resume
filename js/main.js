/* ==========================================================================
   Rifqi Fai — Portfolio interactions
   ========================================================================== */
(function () {
  "use strict";

  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function tr(s) {
    return window.I18N ? window.I18N.t(s) : s;
  }

  /* ---------- Theme toggle ---------- */
  var themeToggle = document.getElementById("themeToggle");
  var root = document.documentElement;

  function setTheme(theme) {
    root.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? tr("Switch to light mode") : tr("Switch to dark mode")
    );
    updateThemeMeta(theme);
  }

  function updateThemeMeta(theme) {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#08111f" : "#f4f8fd");
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      setTheme(next);
    });
    setTheme(root.dataset.theme || "dark"); // sync label + meta on load
  }

  /* ---------- Mobile navigation ---------- */
  var burger = document.getElementById("navBurger");
  var navLinks = document.getElementById("navLinks");

  function closeMenu() {
    if (!navLinks || !burger) return;
    navLinks.classList.remove("open");
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", tr("Open menu"));
  }

  if (burger && navLinks) {
    burger.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("open");
      burger.classList.toggle("open", isOpen);
      burger.setAttribute("aria-expanded", String(isOpen));
      burger.setAttribute("aria-label", isOpen ? tr("Close menu") : tr("Open menu"));
    });

    navLinks.addEventListener("click", function (e) {
      if (e.target.closest(".nav-link")) closeMenu();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- Language toggle placement ----------
     On narrow screens (<=960px) the toggle moves inside the mobile
     nav dropdown, sharing one row with the Download CV button; on
     wider screens
     it returns to .nav-actions. Same DOM node is reused so i18n
     bindings stay intact. */
  var langToggleEl = document.getElementById("langToggle");
  var langMedia =
    window.matchMedia && window.matchMedia("(max-width: 960px)");

  function placeLangToggle() {
    if (!langToggleEl || !navLinks || !langMedia) return;
    var navCtaLi = navLinks.querySelector(".nav-cta");
    if (langMedia.matches) {
      // Share one row with the Download CV button inside the mobile menu.
      if (navCtaLi && langToggleEl.parentNode !== navCtaLi) {
        navCtaLi.insertBefore(langToggleEl, navCtaLi.firstChild);
      }
    } else {
      var navActions = document.querySelector(".nav-actions");
      if (navActions && langToggleEl.parentNode !== navActions) {
        navActions.insertBefore(
          langToggleEl,
          navActions.querySelector(".btn-resume")
        );
      }
    }
  }

  if (langMedia) {
    placeLangToggle();
    if (langMedia.addEventListener) {
      langMedia.addEventListener("change", placeLangToggle);
    } else if (langMedia.addListener) {
      langMedia.addListener(placeLangToggle);
    }
  }

  /* ---------- Header scrolled state ---------- */
  var header = document.getElementById("siteHeader");
  function onScrollHeader() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);
  }
  onScrollHeader();

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" }
    );
    revealEls.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* ---------- Active nav link on scroll ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
  if ("IntersectionObserver" in window && sections.length) {
    var spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navAnchors.forEach(function (link) {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === "#" + entry.target.id
            );
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { spyObserver.observe(s); });
  }

  /* ---------- Typewriter effect ---------- */
  var typedEl = document.getElementById("typed");
  var typeRunId = 0;

  function startTypewriter() {
    if (!typedEl || prefersReducedMotion) return;
    var phrases = window.I18N
      ? window.I18N.phrases()
      : [
          "Software Engineer",
          "Full-Stack Web Developer",
          "E-Commerce Technology",
          "Lecturer"
        ];
    var phraseIndex = 0;
    var charIndex = 0;
    var deleting = false;
    var runId = ++typeRunId;
    typedEl.textContent = "";

    function type() {
      if (runId !== typeRunId) return; // superseded by a language change
      var current = phrases[phraseIndex];
      if (!deleting) {
        charIndex++;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(type, 1900);
          return;
        }
        setTimeout(type, 60 + Math.random() * 70);
      } else {
        charIndex--;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setTimeout(type, 400);
          return;
        }
        setTimeout(type, 34);
      }
    }
    setTimeout(type, 600);
  }

  startTypewriter();
  if (window.I18N) {
    window.I18N.onChange(function () {
      // Re-localize dynamic ARIA labels, then restart the typewriter.
      if (themeToggle && root.dataset.theme) {
        themeToggle.setAttribute(
          "aria-label",
          root.dataset.theme === "dark"
            ? tr("Switch to light mode")
            : tr("Switch to dark mode")
        );
      }
      if (burger && navLinks) {
        var isOpen = navLinks.classList.contains("open");
        burger.setAttribute("aria-label", isOpen ? tr("Close menu") : tr("Open menu"));
      }
      startTypewriter();
    });
  }

  /* ---------- Marquee: duplicate content for seamless loop ---------- */
  var marqueeTrack = document.getElementById("marqueeTrack");
  if (marqueeTrack) {
    var html = marqueeTrack.innerHTML;
    marqueeTrack.innerHTML = html + html;
    if (prefersReducedMotion) {
      marqueeTrack.style.animation = "none";
    }
  }

  /* ---------- Parallax blobs (hero) ---------- */
  var blobs = Array.prototype.slice.call(document.querySelectorAll(".hero .blob"));
  if (blobs.length && !prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    var ticking = false;
    window.addEventListener("pointermove", function (e) {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var x = (e.clientX / window.innerWidth - 0.5) * 2;
        var y = (e.clientY / window.innerHeight - 0.5) * 2;
        blobs.forEach(function (blob, i) {
          var depth = (i + 1) * 14;
          blob.style.setProperty(
            "--px",
            (x * depth).toFixed(1) + "px"
          );
          blob.style.setProperty(
            "--py",
            (y * depth).toFixed(1) + "px"
          );
        });
        ticking = false;
      });
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Avatar border highlight follows cursor across the screen ---------- */
  var avatar = document.querySelector(".about-image-card");
  if (avatar && !prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    var avatarTicking = false;
    window.addEventListener("pointermove", function (e) {
      if (avatarTicking) return;
      avatarTicking = true;
      requestAnimationFrame(function () {
        var r = avatar.getBoundingClientRect();
        // Project the cursor direction onto the ring so the glow always
        // rides the border circle, even when the pointer is far away.
        var cx = r.width / 2;
        var cy = r.height / 2;
        var dx = e.clientX - (r.left + cx);
        var dy = e.clientY - (r.top + cy);
        var dist = Math.sqrt(dx * dx + dy * dy) || 1;
        var px = cx + (dx / dist) * cx;  // ring radius == width/2
        var py = cy + (dy / dist) * cy;
        avatar.style.setProperty("--mx", (px / r.width * 100).toFixed(1) + "%");
        avatar.style.setProperty("--my", (py / r.height * 100).toFixed(1) + "%");
        avatarTicking = false;
      });
    });
  }

  /* ---------- Scroll handler (single passive listener) ---------- */
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  /* ---------- Experience section: node/network canvas background ----------
     Lightweight Canvas2D particle network (no video/GIF/Lottie/external
     assets). Node count adapts to the section's area, connections are only
     drawn between nearby nodes, and the whole thing pauses automatically
     when off-screen, when the tab is hidden, or when the user has asked
     for reduced motion — so it stays cheap on both desktop and mobile. */
  (function initExperienceNetwork() {
    var section = document.getElementById("experience");
    var canvas = document.getElementById("experienceCanvas");
    if (!section || !canvas) return;

    if (prefersReducedMotion) {
      // Static, non-animated placeholder — no canvas drawing, no rAF loop.
      canvas.classList.add("is-static");
      return;
    }

    var ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var width = 0;
    var height = 0;
    var nodes = [];
    var animId = null;
    var running = false;
    var isVisible = false;

    // Palette pulled from the existing gradient tokens so it matches the
    // site's theme instead of hardcoding unrelated colors.
    var styles = getComputedStyle(document.documentElement);
    function hexToRgb(hex) {
      hex = (hex || "").trim().replace("#", "");
      if (hex.length === 3) {
        hex = hex.split("").map(function (c) { return c + c; }).join("");
      }
      var num = parseInt(hex, 16);
      if (isNaN(num)) return { r: 37, g: 99, b: 235 };
      return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
    }
    var palette = [
      hexToRgb(styles.getPropertyValue("--grad-2")),
      hexToRgb(styles.getPropertyValue("--grad-3")),
      hexToRgb(styles.getPropertyValue("--grad-5"))  // ocean blue
    ];

    var MAX_LINK_DIST = 140;
    var MIN_NODES = 16;
    var MAX_NODES = 70;

    function nodeCountFor(w, h) {
      var area = w * h;
      var estimate = Math.round(area / 13000);
      return Math.max(MIN_NODES, Math.min(MAX_NODES, estimate));
    }

    function makeNode() {
      var speed = 0.18 + Math.random() * 0.28;
      var angle = Math.random() * Math.PI * 2;
      var color = palette[(Math.random() * palette.length) | 0];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 1.8 + Math.random() * 2.2, // bolder node size
        color: color
      };
    }

    function buildNodes() {
      var target = nodeCountFor(width, height);
      nodes = [];
      for (var i = 0; i < target; i++) nodes.push(makeNode());
    }

    // Resize the canvas to match the section's rendered box, scaled for
    // device pixel ratio so lines stay crisp without over-drawing.
    function resize() {
      var rect = section.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
    }

    function step() {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);

      // Update + draw nodes
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x <= 0 || n.x >= width) { n.vx *= -1; n.x = Math.max(0, Math.min(width, n.x)); }
        if (n.y <= 0 || n.y >= height) { n.vy *= -1; n.y = Math.max(0, Math.min(height, n.y)); }
      }

      // Connections between nearby nodes (O(n^2) but n is capped ~70)
      for (var a = 0; a < nodes.length; a++) {
        for (var b = a + 1; b < nodes.length; b++) {
          var na = nodes[a], nb = nodes[b];
          var dx = na.x - nb.x;
          var dy = na.y - nb.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_LINK_DIST) {
            var alpha = (1 - dist / MAX_LINK_DIST) * 0.35;
            ctx.strokeStyle = "rgba(" + na.color.r + "," + na.color.g + "," + na.color.b + "," + alpha + ")";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(na.x, na.y);
            ctx.lineTo(nb.x, nb.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes on top of their connections — emphasized with a soft
      // glow so the "network node" reads clearly against the background.
      for (var j = 0; j < nodes.length; j++) {
        var node = nodes[j];
        var glow = "rgba(" + node.color.r + "," + node.color.g + "," + node.color.b + ",0.9)";
        ctx.save();
        ctx.shadowColor = glow;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.fillStyle = "rgba(" + node.color.r + "," + node.color.g + "," + node.color.b + ",1)";
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(step);
    }

    function start() {
      if (running) return;
      running = true;
      animId = requestAnimationFrame(step);
    }

    function stop() {
      running = false;
      if (animId) cancelAnimationFrame(animId);
      animId = null;
    }

    // Only animate while the section is actually on screen.
    if ("IntersectionObserver" in window) {
      var visObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            isVisible = entry.isIntersecting;
            if (isVisible && document.visibilityState === "visible") start();
            else stop();
          });
        },
        { threshold: 0.01 }
      );
      visObserver.observe(section);
    } else {
      isVisible = true;
      start();
    }

    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible" && isVisible) start();
      else stop();
    });

    // Debounced resize so continuous window dragging doesn't thrash layout.
    var resizeTimer = null;
    function scheduleResize() {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    }
    window.addEventListener("resize", scheduleResize);

    resize();
  })();

  /* ---------- Projects section: square dot-matrix background with twinkling dots ---------- */
  (function initProjectsDotGrid() {
    var section = document.getElementById("projects");
    var canvas = document.getElementById("projectsDotsCanvas");
    if (!section || !canvas) return;

    var ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    var width = 0;
    var height = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var animId = null;
    var isVisible = false;
    var isRunning = false;

    var step = 32;
    var dotSize = 2.5;
    var twinklers = [];

    function layout() {
      var cols = Math.max(1, Math.floor(width / step));
      var rows = Math.max(1, Math.floor(height / step));
      var startX = (width - (cols - 1) * step) / 2;
      var startY = (height - (rows - 1) * step) / 2;
      return { cols: cols, rows: rows, startX: startX, startY: startY };
    }

    function resize() {
      var r = section.getBoundingClientRect();
      width = Math.max(1, Math.floor(r.width));
      height = Math.max(1, Math.floor(r.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var L = layout();
      var totalGridDots = L.cols * L.rows;
      var count = Math.max(12, Math.min(60, Math.floor(totalGridDots * 0.045)));
      twinklers = [];
      var used = {};

      for (var i = 0; i < count; i++) {
        var col = Math.floor(Math.random() * L.cols);
        var row = Math.floor(Math.random() * L.rows);
        var key = col + "_" + row;
        if (used[key]) continue;
        used[key] = true;
        twinklers.push({
          x: L.startX + col * step,
          y: L.startY + row * step,
          phase: Math.random() * Math.PI * 2,
          speed: 0.02 + Math.random() * 0.035,
          minAlpha: 0.08,
          maxAlpha: 0.85 + Math.random() * 0.15,
          color: Math.random() > 0.4 ? "blue" : "cyan"
        });
      }

      if (prefersReducedMotion) drawStatic();
    }


    function drawStatic() {
      ctx.clearRect(0, 0, width, height);
      var isDark = document.documentElement.dataset.theme !== "light";
      var baseAlpha = isDark ? 0.22 : 0.18;
      var L = layout();

      ctx.fillStyle = isDark
        ? "rgba(219, 234, 254, " + baseAlpha + ")"
        : "rgba(30, 58, 95, " + baseAlpha + ")";

      for (var c = 0; c < L.cols; c++) {
        for (var r = 0; r < L.rows; r++) {
          var x = L.startX + c * step - dotSize / 2;
          var y = L.startY + r * step - dotSize / 2;
          ctx.fillRect(x, y, dotSize, dotSize);
        }
      }
    }

    function render() {
      ctx.clearRect(0, 0, width, height);
      var isDark = document.documentElement.dataset.theme !== "light";
      var baseAlpha = isDark ? 0.22 : 0.18;
      var L = layout();

      // Static uniform square dots
      ctx.fillStyle = isDark
        ? "rgba(219, 234, 254, " + baseAlpha + ")"
        : "rgba(30, 58, 95, " + baseAlpha + ")";

      for (var c = 0; c < L.cols; c++) {
        for (var r = 0; r < L.rows; r++) {
          var x = L.startX + c * step - dotSize / 2;
          var y = L.startY + r * step - dotSize / 2;
          ctx.fillRect(x, y, dotSize, dotSize);
        }
      }

      // Animated breathing/twinkling dots
      for (var i = 0; i < twinklers.length; i++) {
        var t = twinklers[i];
        t.phase += t.speed;
        var wave = (Math.cos(t.phase) + 1) / 2; // 0..1
        var alpha = t.minAlpha + wave * (t.maxAlpha - t.minAlpha);

        if (alpha > 0.42) {
          var glowSize = dotSize + wave * 1.5;
          var glowColor = isDark
            ? (t.color === "cyan" ? "rgba(34, 211, 238, " : "rgba(59, 130, 246, ")
            : (t.color === "cyan" ? "rgba(14, 165, 233, " : "rgba(37, 99, 235, ");

          ctx.fillStyle = glowColor + (alpha * 0.35) + ")";
          ctx.fillRect(t.x - glowSize, t.y - glowSize, glowSize * 2, glowSize * 2);

          ctx.fillStyle = glowColor + alpha + ")";
          ctx.fillRect(t.x - glowSize / 2, t.y - glowSize / 2, glowSize, glowSize);
        } else {
          ctx.fillStyle = isDark
            ? "rgba(219, 234, 254, " + (baseAlpha * (0.6 + wave * 0.4)) + ")"
            : "rgba(30, 58, 95, " + (baseAlpha * (0.6 + wave * 0.4)) + ")";
          ctx.fillRect(t.x - dotSize / 2, t.y - dotSize / 2, dotSize, dotSize);
        }
      }

      animId = requestAnimationFrame(render);
    }

    function start() {
      if (isRunning || prefersReducedMotion) return;
      isRunning = true;
      animId = requestAnimationFrame(render);
    }

    function stop() {
      isRunning = false;
      if (animId) cancelAnimationFrame(animId);
      animId = null;
    }

    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            isVisible = entry.isIntersecting;
            if (isVisible && document.visibilityState === "visible") start();
            else stop();
          });
        },
        { threshold: 0.05 }
      );
      obs.observe(section);
    } else {
      isVisible = true;
      start();
    }

    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible" && isVisible) start();
      else stop();
    });

    var resizeTimer = null;
    window.addEventListener("resize", function () {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        resize();
        if (prefersReducedMotion) drawStatic();
      }, 150);
    });

    resize();
  })();

  /* ---------- Project image lightbox ----------
     Clicking a project screenshot opens it in a full-screen popup.
     A src ending with "/" is treated as a folder gallery: images are read
     from <folder>/images.json, falling back to a server directory listing. */
  (function initImageLightbox() {
    var images = Array.prototype.slice.call(
      document.querySelectorAll(".project-media-img")
    );
    if (!images.length) return;

    var IMAGE_RE = /\.(jpe?g|png|webp|gif|avif|svg)$/i;

    var box = document.createElement("div");
    box.className = "image-lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-hidden", "true");
    box.innerHTML =
      '<button class="image-lightbox-close" type="button" aria-label="Close image preview" data-i18n-aria="Close image preview">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>' +
      '<button class="image-lightbox-nav image-lightbox-prev" type="button" aria-label="Previous image" data-i18n-aria="Previous image" hidden>' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="m15 18-6-6 6-6"/></svg></button>' +
      '<img class="image-lightbox-img" alt="" />' +
      '<button class="image-lightbox-nav image-lightbox-next" type="button" aria-label="Next image" data-i18n-aria="Next image" hidden>' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="m9 18 6-6-6-6"/></svg></button>' +
      '<div class="image-lightbox-thumbs" role="group" aria-label="Image thumbnails" data-i18n-aria="Image thumbnails" hidden></div>';
    document.body.appendChild(box);

    var boxImg = box.querySelector(".image-lightbox-img");
    var closeBtn = box.querySelector(".image-lightbox-close");
    var prevBtn = box.querySelector(".image-lightbox-prev");
    var nextBtn = box.querySelector(".image-lightbox-next");
    var thumbs = box.querySelector(".image-lightbox-thumbs");
    var thumbButtons = [];
    var lastFocus = null;
    var galleryItems = [];
    var currentIndex = 0;
    var openToken = 0;
    var folderCache = {};

    function toAbsolute(src) {
      try {
        return new URL(src, document.baseURI).href;
      } catch (e) {
        return src;
      }
    }

    function isFolderSrc(src) {
      return typeof src === "string" && /\/$/.test(src.split(/[?#]/)[0]);
    }

    function fallbackSrc(folder) {
      return folder.replace(/\/+$/, "") + ".jpg";
    }

    function parseManifest(data, folderUrl) {
      var list = Array.isArray(data)
        ? data
        : data && (data.images || data.files || data.gallery);
      if (!Array.isArray(list)) return [];
      var items = [];
      list.forEach(function (entry) {
        var name =
          typeof entry === "string"
            ? entry
            : entry && (entry.src || entry.file || entry.name);
        if (!name) return;
        var pathPart = String(name).split(/[?#]/)[0];
        if (!IMAGE_RE.test(pathPart)) return;
        try {
          items.push({
            src: new URL(String(name), folderUrl).href,
            alt:
              typeof entry === "object" && entry.alt ? String(entry.alt) : ""
          });
        } catch (e) {}
      });
      return items;
    }

    function parseListing(html, folderUrl) {
      var doc = new DOMParser().parseFromString(html, "text/html");
      var anchors = doc.querySelectorAll("a[href]");
      var names = [];
      var seen = {};
      Array.prototype.forEach.call(anchors, function (a) {
        var href = a.getAttribute("href") || "";
        if (!href || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\?)/i.test(href)) return;
        var clean = href.split(/[?#]/)[0];
        try {
          clean = decodeURIComponent(clean);
        } catch (e) {}
        if (!clean || clean.charAt(0) === "/" || clean.indexOf("/") !== -1)
          return;
        if (clean === "." || clean === ".." || !IMAGE_RE.test(clean)) return;
        if (seen[clean]) return;
        seen[clean] = true;
        names.push(clean);
      });
      names.sort(function (a, b) {
        return a.localeCompare(b, undefined, {
          numeric: true,
          sensitivity: "base"
        });
      });
      return names.map(function (name) {
        try {
          return { src: new URL(name, folderUrl).href, alt: "" };
        } catch (e) {
          return null;
        }
      }).filter(Boolean);
    }

    function fetchManifest(folderUrl) {
      return fetch(new URL("images.json", folderUrl).href, {
        cache: "no-cache"
      })
        .then(function (res) {
          if (!res.ok) throw new Error("No manifest");
          return res.json();
        })
        .then(function (data) {
          var items = parseManifest(data, folderUrl);
          if (!items.length) throw new Error("Empty manifest");
          return items;
        });
    }

    function fetchListing(folderUrl) {
      return fetch(folderUrl, { cache: "no-cache" })
        .then(function (res) {
          if (!res.ok) throw new Error("No listing");
          return res.text();
        })
        .then(function (html) {
          var items = parseListing(html, folderUrl);
          if (!items.length) throw new Error("Empty listing");
          return items;
        });
    }

    function findScriptManifest(folderKey, folderUrl) {
      var map = window.PROJECT_GALLERIES;
      if (!map) return null;
      if (map[folderKey]) return map[folderKey];
      for (var key in map) {
        if (!Object.prototype.hasOwnProperty.call(map, key)) continue;
        var keyUrl = toAbsolute(key);
        if (keyUrl.charAt(keyUrl.length - 1) !== "/") keyUrl += "/";
        if (keyUrl === folderUrl) return map[key];
      }
      return null;
    }

    function loadScriptManifest(folderUrl, folderKey) {
      return new Promise(function (resolve, reject) {
        function resolveFromMap() {
          var data = findScriptManifest(folderKey, folderUrl);
          if (!data) return null;
          var items = parseManifest(data, folderUrl);
          return items.length ? items : null;
        }

        var existing = resolveFromMap();
        if (existing) {
          resolve(existing);
          return;
        }

        var script = document.createElement("script");
        script.async = true;
        try {
          script.src = new URL("images.js", folderUrl).href;
        } catch (e) {
          reject(e);
          return;
        }
        script.onload = function () {
          var items = resolveFromMap();
          if (items) resolve(items);
          else reject(new Error("Empty script manifest"));
        };
        script.onerror = function () {
          if (script.parentNode) script.parentNode.removeChild(script);
          reject(new Error("No script manifest"));
        };
        document.head.appendChild(script);
      });
    }

    function galleryForFolder(folder) {
      if (!folderCache[folder]) {
        var folderUrl = toAbsolute(folder);
        if (folderUrl.charAt(folderUrl.length - 1) !== "/") folderUrl += "/";
        if (window.location.protocol === "file:") {
          folderCache[folder] = loadScriptManifest(folderUrl, folder);
        } else {
          folderCache[folder] = fetchManifest(folderUrl)
            .catch(function () {
              return fetchListing(folderUrl);
            })
            .catch(function () {
              return loadScriptManifest(folderUrl, folder);
            });
        }
      }
      return folderCache[folder];
    }

    function thumbLabel(index) {
      return tr("Image {current} of {total}")
        .replace("{current}", index + 1)
        .replace("{total}", galleryItems.length);
    }

    function buildThumbs() {
      thumbs.innerHTML = "";
      thumbButtons = [];
      if (galleryItems.length <= 1) return;
      galleryItems.forEach(function (item, index) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "image-lightbox-thumb";
        btn.setAttribute("aria-label", thumbLabel(index));
        var img = document.createElement("img");
        img.src = item.src;
        img.alt = "";
        img.decoding = "async";
        img.draggable = false;
        btn.appendChild(img);
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          goTo(index);
        });
        thumbs.appendChild(btn);
        thumbButtons.push(btn);
      });
    }

    function centerActiveThumb() {
      var btn = thumbButtons[currentIndex];
      if (!btn || thumbs.scrollWidth <= thumbs.clientWidth) return;
      var btnRect = btn.getBoundingClientRect();
      var wrapRect = thumbs.getBoundingClientRect();
      var target =
        thumbs.scrollLeft +
        (btnRect.left - wrapRect.left) -
        (thumbs.clientWidth - btnRect.width) / 2;
      if (typeof thumbs.scrollTo === "function") {
        thumbs.scrollTo({
          left: Math.max(0, target),
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });
      } else {
        thumbs.scrollLeft = Math.max(0, target);
      }
    }

    function updateThumbs() {
      thumbButtons.forEach(function (btn, index) {
        var active = index === currentIndex;
        btn.classList.toggle("is-active", active);
        if (active) btn.setAttribute("aria-current", "true");
        else btn.removeAttribute("aria-current");
        btn.setAttribute("aria-label", thumbLabel(index));
      });
      centerActiveThumb();
    }

    function render() {
      var item = galleryItems[currentIndex];
      if (!item) return;
      boxImg.src = item.src;
      boxImg.alt = item.alt || "";
      var isGallery = galleryItems.length > 1;
      box.classList.toggle("is-gallery", isGallery);
      prevBtn.hidden = !isGallery;
      nextBtn.hidden = !isGallery;
      thumbs.hidden = !isGallery;
      if (isGallery) {
        updateThumbs();
        preloadNeighbors();
      }
    }

    function preloadNeighbors() {
      if (galleryItems.length <= 1) return;
      [currentIndex - 1, currentIndex + 1].forEach(function (near) {
        var item =
          galleryItems[(near + galleryItems.length) % galleryItems.length];
        if (!item || item.preloaded) return;
        item.preloaded = true;
        var pre = new Image();
        pre.src = item.src;
      });
    }

    function goTo(index) {
      if (!galleryItems.length) return;
      currentIndex =
        ((index % galleryItems.length) + galleryItems.length) %
        galleryItems.length;
      render();
    }

    function step(delta) {
      if (galleryItems.length <= 1) return;
      goTo(currentIndex + delta);
    }

    function openGallery(items, index) {
      galleryItems = items;
      currentIndex = index || 0;
      buildThumbs();
      render();
      box.classList.add("open");
      box.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
      closeBtn.focus();
    }

    function openEntry(entry) {
      var token = ++openToken;
      lastFocus = document.activeElement;
      var img = entry.el;
      var fallbackAlt = img.alt || "";

      if (!entry.folder) {
        openGallery(
          [{ src: img.currentSrc || img.src, alt: fallbackAlt }],
          0
        );
        return;
      }

      var ready = entry.items
        ? Promise.resolve(entry.items)
        : galleryForFolder(entry.folder);
      ready
        .then(function (items) {
          if (token !== openToken) return;
          entry.items = items;
          if (!items.length) throw new Error("Empty gallery");
          openGallery(
            items.map(function (item) {
              return { src: item.src, alt: item.alt || fallbackAlt };
            }),
            0
          );
        })
        .catch(function () {
          if (token !== openToken) return;
          openGallery(
            [
              {
                src: toAbsolute(fallbackSrc(entry.folder)),
                alt: fallbackAlt
              }
            ],
            0
          );
        });
    }

    function close() {
      openToken++;
      if (!box.classList.contains("open")) return;
      box.classList.remove("open");
      box.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
      lastFocus = null;
    }

    var entries = images.map(function (img) {
      var raw = img.getAttribute("src") || "";
      var folder = isFolderSrc(raw) ? raw : null;
      var entry = { el: img, folder: folder, items: null };

      if (folder) {
        galleryForFolder(folder)
          .then(function (items) {
            entry.items = items;
            img.src = items.length ? items[0].src : fallbackSrc(folder);
          })
          .catch(function () {
            img.src = fallbackSrc(folder);
          });
      }
      return entry;
    });

    entries.forEach(function (entry) {
      var img = entry.el;
      img.setAttribute("role", "button");
      img.setAttribute("tabindex", "0");
      img.style.cursor = "zoom-in";
      img.addEventListener("click", function () {
        openEntry(entry);
      });
      img.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
          e.preventDefault();
          openEntry(entry);
        }
      });
    });

    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      step(-1);
    });
    nextBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      step(1);
    });
    box.addEventListener("click", function (e) {
      if (e.target === box) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (!box.classList.contains("open")) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
      }
    });

    if (window.I18N) {
      window.I18N.onChange(function () {
        if (box.classList.contains("open") && galleryItems.length > 1) {
          thumbButtons.forEach(function (btn, index) {
            btn.setAttribute("aria-label", thumbLabel(index));
          });
        }
      });
    }
  })();

  /* ---------- CV preview modal ----------
     Renders the CV PDF inline instead of sending visitors to Google Drive.
     The language switch swaps the preview and the download target without
     closing the modal. */
  (function initCvModal() {
    var modal = document.getElementById("cvModal");
    if (!modal) return;

    var panel = modal.querySelector(".cv-modal-panel");
    var frame = modal.querySelector(".cv-modal-frame");
    var downloadLink = modal.querySelector(".cv-modal-download");
    var openLink = modal.querySelector(".cv-modal-open-tab");
    var closeBtn = modal.querySelector(".cv-modal-close");
    var langButtons = Array.prototype.slice.call(
      modal.querySelectorAll("[data-cv-lang]")
    );

    var FILES = {
      en: {
        path: "file/CV_Rifqi_Fauzi_R-%5BEN%5D.pdf",
        name: "CV_Rifqi_Fauzi_R-[EN].pdf"
      },
      id: {
        path: "file/CV_Rifqi_Fauzi_R-%5BID%5D.pdf",
        name: "CV_Rifqi_Fauzi_R-[ID].pdf"
      }
    };

    var currentLang = "en";
    var userPickedLang = false;
    var lastFocus = null;

    function setCvLang(next, loadPreview) {
      var code = FILES[next] ? next : "en";
      var file = FILES[code];
      currentLang = code;

      // Re-assigning src re-renders the PDF in place, no close/reopen needed.
      if (frame && loadPreview !== false) {
        frame.setAttribute(
          "src",
          file.path + "#view=FitH&toolbar=0&navpanes=0"
        );
        frame.setAttribute(
          "title",
          tr("CV preview") + " — " + code.toUpperCase()
        );
      }

      if (downloadLink) {
        downloadLink.setAttribute("href", file.path);
        downloadLink.setAttribute("download", file.name);
      }
      if (openLink) openLink.setAttribute("href", file.path);

      langButtons.forEach(function (btn) {
        var on = btn.getAttribute("data-cv-lang") === code;
        btn.classList.toggle("active", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }

    function focusableEls() {
      return Array.prototype.slice
        .call(
          panel.querySelectorAll(
            'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
          )
        )
        .filter(function (el) {
          return el === frame || el.offsetWidth > 0 || el.offsetHeight > 0;
        });
    }

    function openModal(trigger) {
      lastFocus = trigger || document.activeElement;
      closeMenu();
      setCvLang(
        userPickedLang ? currentLang : (window.I18N ? window.I18N.lang : "en")
      );
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("cv-modal-open");
      window.requestAnimationFrame(function () {
        if (closeBtn) closeBtn.focus();
      });
    }

    function closeModal() {
      if (!modal.classList.contains("open")) return;
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("cv-modal-open");
      // Release the embedded viewer once the dialog is dismissed.
      if (frame) frame.setAttribute("src", "about:blank");
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
      lastFocus = null;
    }

    document.addEventListener("click", function (e) {
      var trigger = e.target.closest ? e.target.closest(".btn-cv-open") : null;
      if (!trigger) return;
      e.preventDefault();
      openModal(trigger);
    });

    langButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        userPickedLang = true;
        setCvLang(btn.getAttribute("data-cv-lang"));
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", function (e) {
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") {
        closeModal();
        return;
      }
      if (e.key !== "Tab") return;

      var els = focusableEls();
      if (!els.length) return;
      var first = els[0];
      var last = els[els.length - 1];

      if (e.shiftKey && (document.activeElement === first || document.activeElement === frame)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    if (window.I18N) {
      window.I18N.onChange(function (lang) {
        if (frame) {
          frame.setAttribute(
            "title",
            tr("CV preview") + " — " + currentLang.toUpperCase()
          );
        }
        // Follow the site language until the visitor picks one in the modal.
        if (!userPickedLang) {
          setCvLang(lang, modal.classList.contains("open"));
        }
      });
    }
  })();
})();