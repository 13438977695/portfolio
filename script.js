(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hoverDevice = window.matchMedia("(hover: hover)").matches;

  /* ---------- 精选作品：改作品就改这里 ---------- */
  var WORKS = [
    { num: "01", cat: "视觉", kind: "系列 · 12 张", title: "用超现实潮酷创意打开港城莞",
      href: "#visual", cover: "assets/rail/r01.jpg", note: "surreal-pop-collage · 12 张" },
    { num: "02", cat: "校园", kind: "系列 · 11 张", title: "雨后为什么总出现雷霆大蜗牛",
      href: "#campus", cover: "assets/rail/r02.jpg", note: "港城莞怪谈 · 校园观察" },
    { num: "03", cat: "小红书", kind: "账号与笔记", title: "好奇研究所的爆款选题",
      href: "#xhs", cover: "assets/rail/r03.jpg", note: "354 粉丝 · 1.3 万获赞与收藏" },
    { num: "04", cat: "视觉", kind: "系列 · 10 张", title: "复古波普版画风里的港城莞",
      href: "#visual", cover: "assets/rail/r04.jpg", note: "scene-to-art-lab · 10 张" },
    { num: "05", cat: "文章", kind: "长文 · 7700 字", title: "从「有图有真相」到「这是 AI 吗」",
      href: "article-ai.html", cover: "assets/art-ai.svg", note: "事实核查 · 9 个部分" },
    { num: "06", cat: "校园", kind: "系列 · 9 张", title: "港城莞的空调为什么开这么大",
      href: "#campus", cover: "assets/rail/r06.jpg", note: "从香港的冷气文化说起" },
    { num: "07", cat: "视觉", kind: "系列 · 13 张", title: "极简矢量插画里的 CityU(DG)",
      href: "#visual", cover: "assets/rail/r07.jpg", note: "photo-abstract-editorial" }
  ];

  /* ---------- 图集数据 ---------- */
  var SERIES = {
    creative: { title: "用超现实潮酷创意风打开港城莞", count: 12 },
    poster:   { title: "用复古波普版画风打开港城莞", count: 10 },
    minimal:  { title: "用极简矢量插画打开港城莞", count: 13 },
    snail:    { title: "港城莞为什么雨后总是出现「雷霆大蜗牛」？", count: 11 },
    cold:     { title: "为什么港城莞的空调开这么大？", count: 9 }
  };

  /* ---------- 移动端菜单 ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
    });
  }

  /* ---------- 渲染精选卡片 ---------- */
  var stage = document.getElementById("railStage");
  var rail = document.getElementById("rail");
  var cards = [];

  if (stage) {
    WORKS.forEach(function (w) {
      var link = document.createElement("a");
      link.className = "card";
      link.href = w.href;
      link.setAttribute("aria-label", w.kind + "：" + w.title);

      var imgWrap = document.createElement("div");
      imgWrap.className = "img";
      var img = document.createElement("img");
      img.src = w.cover;
      img.alt = w.title + " 封面";
      img.loading = "lazy";
      img.decoding = "async";
      imgWrap.appendChild(img);

      var body = document.createElement("div");
      body.className = "body";
      var tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = w.num + " — " + w.cat;
      var h3 = document.createElement("h3");
      h3.textContent = w.title;
      var p = document.createElement("p");
      p.textContent = w.note;

      body.appendChild(tag);
      body.appendChild(h3);
      body.appendChild(p);

      link.appendChild(imgWrap);
      link.appendChild(body);
      stage.appendChild(link);
      cards.push(link);
    });
  }

  var totalEl = document.getElementById("railTotal");
  if (totalEl) totalEl.textContent = String(WORKS.length).padStart(2, "0");

  /* ---------- 滚动进场 ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- 按钮光斑 ---------- */
  var magic = document.querySelector("[data-glow]");
  if (magic) {
    magic.addEventListener("pointermove", function (e) {
      var r = magic.getBoundingClientRect();
      magic.style.setProperty("--mx", (e.clientX - r.left) + "px");
      magic.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
    magic.addEventListener("pointerleave", function () {
      magic.style.setProperty("--mx", "50%");
      magic.style.setProperty("--my", "50%");
    });
  }

  /* ---------- 导航高亮 ---------- */
  var navLinks = document.querySelectorAll(".nav a[href^='#']");
  var sections = [];
  navLinks.forEach(function (link) {
    var target = document.querySelector(link.getAttribute("href"));
    if (target) sections.push({ link: link, el: target });
  });
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          sections.forEach(function (s) {
            s.link.toggleAttribute("aria-current", s.el === entry.target);
          });
        }
      });
    }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
    sections.forEach(function (s) { spy.observe(s.el); });
  }

  /* ================================================================
     图集查看器
     ================================================================ */
  var lb = document.getElementById("lb");
  var lbImg = document.getElementById("lbImg");
  var lbTitle = document.getElementById("lbTitle");
  var lbCount = document.getElementById("lbCount");
  var lbClose = document.getElementById("lbClose");
  var lbPrev = document.getElementById("lbPrev");
  var lbNext = document.getElementById("lbNext");

  var curSlug = null, curIdx = 1, lastFocus = null;

  function pad(n) { return String(n).padStart(2, "0"); }

  function srcOf(slug, i) {
    return "assets/series/" + slug + "/" + pad(i) + ".jpg";
  }

  function paint() {
    var s = SERIES[curSlug];
    if (!s) return;
    lbImg.src = srcOf(curSlug, curIdx);
    lbImg.alt = s.title + " 第 " + curIdx + " 张";
    lbCount.textContent = pad(curIdx) + " / " + pad(s.count);
    [curIdx - 1, curIdx + 1].forEach(function (i) {
      if (i >= 1 && i <= s.count) { var im = new Image(); im.src = srcOf(curSlug, i); }
    });
  }

  function openSeries(slug, trigger) {
    var s = SERIES[slug];
    if (!s || !lb) return;
    curSlug = slug;
    curIdx = 1;
    lastFocus = trigger || document.activeElement;
    lbTitle.textContent = s.title;
    paint();
    lb.hidden = false;
    document.body.classList.add("lb-open");
    lbClose.focus();
  }

  function closeSeries() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    lbImg.removeAttribute("src");
    document.body.classList.remove("lb-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function step(d) {
    var s = SERIES[curSlug];
    if (!s) return;
    curIdx = ((curIdx - 1 + d + s.count) % s.count) + 1;
    paint();
  }

  document.querySelectorAll("[data-series]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openSeries(btn.getAttribute("data-series"), btn);
    });
  });

  if (lb) {
    lbClose.addEventListener("click", closeSeries);
    lbPrev.addEventListener("click", function () { step(-1); });
    lbNext.addEventListener("click", function () { step(1); });

    lb.addEventListener("click", function (e) {
      if (e.target === lb) closeSeries();
    });

    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") { closeSeries(); }
      else if (e.key === "ArrowLeft") { step(-1); }
      else if (e.key === "ArrowRight") { step(1); }
      else if (e.key === "Tab") {
        var f = [lbClose, lbPrev, lbNext];
        var i = f.indexOf(document.activeElement);
        e.preventDefault();
        var next = e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : (i === f.length - 1 || i < 0 ? 0 : i + 1);
        f[next].focus();
      }
    });

    var tx = null, ty = null;
    lb.addEventListener("touchstart", function (e) {
      tx = e.touches[0].clientX; ty = e.touches[0].clientY;
    }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (tx === null) return;
      var dx = e.changedTouches[0].clientX - tx;
      var dy = e.changedTouches[0].clientY - ty;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
      tx = ty = null;
    }, { passive: true });
  }

  /* ================================================================
     3D 弧形卡片流
     ================================================================ */
  if (!stage || !rail || !cards.length) return;

  var PER = 19;
  var DUR_BASE = 520;
  var DUR_PER_STEP = 90;
  var DUR_MAX = 820;
  var INDEX = document.getElementById("railIndex");
  var N = cards.length;
  var HALF = N / 2;

  var focus = 0;
  var target = 0;
  var hoveredIdx = -1;
  var rafId = null;
  var pitch = 0;
  var animFrom = 0, animDelta = 0, animT0 = 0, animDur = 0, animating = false;
  var dragX = null, dragStartFocus = 0, dragMoved = false;

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function metric() {
    var w = stage.clientWidth;
    var cw = cards[0] ? cards[0].offsetWidth : 280;
    return { w: w, cw: cw };
  }

  function geometry(m) {
    var radius = Math.max(360, m.w * 0.92);
    var per = PER * Math.PI / 180;
    pitch = Math.sin(per) * radius;
    return { radius: radius, per: per };
  }

  function layout() {
    var m = metric();
    var g = geometry(m);
    var radius = g.radius, per = g.per;

    for (var i = 0; i < N; i++) {
      var card = cards[i];
      var theta = ((i - focus) % N + N) % N;
      if (theta > HALF) theta -= N;
      var ang = theta * per;

      var x = Math.sin(ang) * radius;
      var z = (1 - Math.cos(ang)) * radius;
      var dist = Math.abs(theta);
      var norm = dist / (HALF + 0.25);

      var scale = 1.17 - Math.min(0.42, dist * 0.12);
      var rotY = -(ang * 180 / Math.PI) * 0.42;
      var lift = -14 * (1 - norm);
      var fade = 1 - Math.pow(norm, 2.2);
      var opacity = clamp(fade, 0, 1);
      var hovered = (i === hoveredIdx);

      if (hovered) scale *= 1.09;
      var zIdx = Math.round(1000 - dist * 120) + (hovered ? 200 : 0);
      card.classList.toggle("is-hover", hovered);

      card.style.zIndex = String(zIdx);
      card.style.opacity = opacity.toFixed(3);
      card.style.transform =
        "translate(-50%,-50%) translate3d(" + x.toFixed(1) + "px," + lift.toFixed(1) + "px," +
        (-z).toFixed(1) + "px) rotateY(" + rotY.toFixed(1) + "deg) scale(" + scale.toFixed(3) + ")";
    }

    if (INDEX) {
      var cur = ((Math.round(focus) % N) + N) % N;
      INDEX.textContent = String(cur + 1).padStart(2, "0");
    }
  }

  function startFrame() {
    if (rafId === null) rafId = requestAnimationFrame(tick);
  }

  function cardAt(e) {
    var x = e.clientX, y = e.clientY;
    var best = -1, bestZ = -Infinity;
    for (var i = 0; i < cards.length; i++) {
      var r = cards[i].getBoundingClientRect();
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) {
        var z = parseInt(cards[i].style.zIndex, 10) || 0;
        if (z > bestZ) { bestZ = z; best = i; }
      }
    }
    return best;
  }

  function wrapDelta(a, b) {
    var d = ((b - a) % N + N) % N;
    if (d > HALF) d -= N;
    return d;
  }

  function easeOutCubic(p) { var q = 1 - p; return 1 - q * q * q; }

  function beginAnim() {
    animFrom = focus;
    animDelta = wrapDelta(animFrom, target);
    animT0 = performance.now();
    animDur = Math.min(DUR_MAX, DUR_BASE + Math.abs(animDelta) * DUR_PER_STEP);
    animating = true;
    startFrame();
  }

  function tick() {
    rafId = null;
    if (dragX === null && animating) {
      var p = (performance.now() - animT0) / animDur;
      if (p < 1) {
        focus = animFrom + animDelta * easeOutCubic(p);
        layout();
        startFrame();
      } else {
        focus = animFrom + animDelta;
        animating = false;
        layout();
      }
    }
  }

  function onHoverMove(e) {
    if (!hoverDevice || reduceMotion || dragX !== null) return;
    var idx = cardAt(e);
    if (idx >= 0 && idx !== target) {
      hoveredIdx = idx;
      target = idx;
      beginAnim();
    }
  }

  function onHoverLeave() {
    hoveredIdx = -1;
    target = ((Math.round(focus) % N) + N) % N;
    beginAnim();
  }

  if (hoverDevice && !reduceMotion) {
    rail.addEventListener("pointermove", onHoverMove);
    rail.addEventListener("pointerleave", onHoverLeave);
  }

  function startDrag(e) {
    dragX = e.clientX;
    dragStartFocus = focus;
    dragMoved = false;
    hoveredIdx = -1;
    rail.classList.add("is-dragging");
    if (e.pointerType === "mouse") e.preventDefault();
    animating = false;
    startFrame();
  }

  function moveDrag(e) {
    if (dragX === null) return;
    var dx = e.clientX - dragX;
    if (Math.abs(dx) > 4) dragMoved = true;
    focus = dragStartFocus - dx / Math.max(1, pitch);
    target = focus;
    animating = false;
    layout();
    startFrame();
  }

  function endDrag() {
    if (dragX === null) return;
    dragX = null;
    rail.classList.remove("is-dragging");
    target = ((Math.round(focus) % N) + N) % N;
    beginAnim();
  }

  rail.addEventListener("click", function (e) {
    if (dragMoved) { e.preventDefault(); dragMoved = false; }
  }, true);

  rail.addEventListener("pointerdown", startDrag);
  window.addEventListener("pointermove", moveDrag);
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  var rAFResize = null;
  window.addEventListener("resize", function () {
    if (rAFResize) cancelAnimationFrame(rAFResize);
    rAFResize = requestAnimationFrame(layout);
  });

  layout();
})();
