/* 《城市，是一个个摊位》— 交互 */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var bgm = document.getElementById("bgm");
  var ctrl = document.getElementById("bgmCtrl");
  var vine = document.getElementById("vine");

  /* ---------- 背景音乐 ---------- */
  function setPlaying(on) {
    if (!ctrl) return;
    ctrl.classList.toggle("is-playing", on);
    ctrl.setAttribute("aria-pressed", on ? "true" : "false");
  }
  function tryPlay() {
    if (!bgm) return;
    bgm.volume = 0.55;
    var p = bgm.play();
    if (p && p.then) p.then(function () { setPlaying(true); }).catch(function () { setPlaying(false); });
  }
  if (ctrl && bgm) {
    ctrl.addEventListener("click", function () {
      if (bgm.paused) { tryPlay(); } else { bgm.pause(); setPlaying(false); }
    });
    bgm.addEventListener("play", function () { setPlaying(true); });
    bgm.addEventListener("pause", function () { setPlaying(false); });
  }

  /* ---------- 拆信开场（分步编排） ---------- */
  var intro = document.getElementById("intro");
  var env = document.getElementById("env");
  var skip = document.getElementById("introSkip");
  var opened = false;
  var timers = [];

  function showChrome() {
    if (ctrl) ctrl.classList.add("is-ready");
    if (vine) vine.classList.add("is-ready");
  }
  function finishIntro() {
    if (!intro) return;
    intro.classList.add("is-gone");
    document.body.style.overflow = "";
    timers.push(setTimeout(function () { if (intro && intro.parentNode) intro.parentNode.removeChild(intro); }, 1100));
    showChrome();
  }
  function openSequence() {
    if (opened) return;
    opened = true;
    tryPlay(); // 借这次点击手势开始音乐
    if (reduce) { finishIntro(); return; }
    intro.classList.add("is-active");
    env.classList.add("is-busy", "is-unsealing");           // 顶盖翻开
    timers.push(setTimeout(function () { env.classList.add("is-pulling"); }, 900));   // 信纸抽出
    timers.push(setTimeout(function () { env.classList.add("is-opening"); }, 1750));  // 放大
    timers.push(setTimeout(finishIntro, 2550));
  }

  if (intro && env) {
    document.body.style.overflow = "hidden";
    env.addEventListener("click", openSequence);
    env.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openSequence(); }
    });
    if (skip) skip.addEventListener("click", function () { timers.forEach(clearTimeout); finishIntro(); });
    timers.push(setTimeout(openSequence, 14000)); // 兜底：14s 后自动开
  } else {
    showChrome();
  }

  /* ---------- 多样化滚动揭示 ---------- */
  var io = null;
  if ("IntersectionObserver" in window && !reduce) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  }
  function observe(el) { if (io) io.observe(el); else el.classList.add("is-visible"); }

  // 图片：拉幕揭开
  document.querySelectorAll(".fullbleed, .duo, .mosaic").forEach(function (el) {
    el.classList.add("reveal--clip");
  });
  // 正文段落等：保留淡入上移（已有 .reveal）
  document.querySelectorAll(".reveal").forEach(observe);
  // 引文：模糊聚焦
  document.querySelectorAll(".quote").forEach(function (q) {
    q.classList.add("reveal", "reveal--quote"); observe(q);
  });
  // 章节序号：盖章感
  document.querySelectorAll(".chapter__no").forEach(function (n) {
    n.classList.add("reveal", "reveal--stamp"); observe(n);
  });

  // 章节之间插入会"自己画出来"的植物线描分隔
  var SEP = '<svg viewBox="0 0 120 34" aria-hidden="true">' +
    '<line x1="16" y1="17" x2="104" y2="17"/>' +
    '<path d="M60 5 C67 11 67 23 60 29 C53 23 53 11 60 5 Z"/>' +
    '<path d="M42 17 C48 11 54 12 57 15"/>' +
    '<path d="M78 17 C72 11 66 12 63 15"/>' +
    '<path d="M34 17 C40 22 46 22 49 20"/>' +
    '<path d="M86 17 C80 22 74 22 71 20"/></svg>';
  document.querySelectorAll(".chapter").forEach(function (ch) {
    if (!ch.querySelector(".chapter__no")) return;
    var sep = document.createElement("div");
    sep.className = "chapter-sep";
    sep.innerHTML = SEP;
    ch.parentNode.insertBefore(sep, ch);
    observe(sep);
  });

  /* ---------- 封面视差 ---------- */
  var bg = document.querySelector(".hero__bg");

  /* ---------- 滚动进度 ---------- */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, window.pageYOffset / max)) : 0;
      document.documentElement.style.setProperty("--progress", p.toFixed(4));
      if (bg && !reduce && window.pageYOffset < window.innerHeight * 1.2) {
        bg.style.transform = "scale(1.06) translateY(" + (window.pageYOffset * 0.18).toFixed(1) + "px)";
      }
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 画廊 ---------- */
  var nums = [7278,7282,7318,7319,7320,7321,7322,7323,7324,7325,7326,7327,7328,7329,
              7330,7331,7332,7334,7335,7336,7337,7338,7339,7340,7343,7344,7345,7346,
              7347,7348,7349,7350,7351];
  var grid = document.getElementById("galleryGrid");
  if (grid) {
    nums.forEach(function (n, i) {
      var fig = document.createElement("figure");
      fig.className = "reveal reveal--clip";
      fig.style.transitionDelay = (i % 4) * 0.07 + "s";
      var img = document.createElement("img");
      img.src = "images/img-" + n + ".jpg";
      img.alt = "过森日市集 · 思琦摄";
      img.loading = "lazy";
      fig.appendChild(img);
      grid.appendChild(fig);
      observe(fig);
    });
  }

  /* ---------- 灯箱 ---------- */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightboxImg");
  var lbClose = lb ? lb.querySelector(".lightbox__close") : null;
  function openLB(src, alt) { if (!lb) return; lbImg.src = src; lbImg.alt = alt || ""; lb.classList.add("is-on"); lb.setAttribute("aria-hidden", "false"); }
  function closeLB() { if (!lb) return; lb.classList.remove("is-on"); lb.setAttribute("aria-hidden", "true"); lbImg.removeAttribute("src"); }
  document.addEventListener("click", function (e) {
    var img = e.target.closest ? e.target.closest("#galleryGrid img") : null;
    if (img) openLB(img.src, img.alt);
  });
  if (lb) {
    lb.addEventListener("click", function (e) { if (e.target !== lbImg) closeLB(); });
    if (lbClose) lbClose.addEventListener("click", closeLB);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLB(); });
  }
})();
