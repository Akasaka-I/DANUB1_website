/* 網站程式：讀取 data.js 的內容並畫出每一頁。一般更新內容不需要改這個檔案。 */
(function () {
  "use strict";

  var S = window.SITE;
  var page = document.body.dataset.page || "home";
  var app = document.getElementById("app");

  /* ---------- 小工具 ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // 有圖就放圖，沒圖就放佔位框（標示這裡該放什麼）
  function media(src, alt, label) {
    if (src) return '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy">';
    return '<div class="ph" role="img" aria-label="' + esc(alt) + '"><span>' + esc(label) + "</span></div>";
  }

  function frame(src, alt, label, ratio) {
    return '<div class="frame" style="--ar:' + ratio + '">' + media(src, alt, label) + "</div>";
  }

  function ext(url, text, cls) {
    return '<a ' + (cls ? 'class="' + cls + '" ' : "") + 'href="' + esc(url) + '" target="_blank" rel="noopener">' + text + "</a>";
  }

  var spotifyId = (function () {
    var v = S.spotifyArtist || "";
    var m = v.match(/artist\/([A-Za-z0-9]+)/);
    if (m) return m[1];
    return /^[A-Za-z0-9]{22}$/.test(v) ? v : "";
  })();
  var spotifyUrl = spotifyId ? "https://open.spotify.com/artist/" + spotifyId : "";

  var SOCIALS = [
    ["instagram", S.instagram && S.instagram.url],
    ["spotify", spotifyUrl],
    ["apple music", S.socials.apple],
    ["youtube", S.socials.youtube],
    ["tiktok", S.socials.tiktok],
    ["facebook", S.socials.facebook],
    ["streetvoice", S.socials.streetvoice],
  ].filter(function (s) { return s[1]; });

  var ROT = [-3, 2.2, -1.4, 3, -2.4, 1.2, -0.8, 2.6];
  function rot(i) { return ROT[i % ROT.length]; }

  /* ---------- 頁首與頁尾 ---------- */
  var NAV = [
    ["music", "music.html"],
    ["video", "video.html"],
    ["diary", "diary.html"],
    ["wardrobe", "wardrobe.html"],
    ["about", "about.html"],
  ];

  function renderHeader() {
    var el = document.getElementById("site-header");
    el.innerHTML =
      '<a class="skip" href="#app">跳到主要內容</a>' +
      '<header class="header' + (page === "home" ? " header--overlay" : "") + '">' +
      '<a class="brand" href="index.html">' + esc(S.nameEn || S.name) + "</a>" +
      '<button class="nav-toggle" aria-expanded="false" aria-controls="nav" aria-label="選單"><span></span><span></span></button>' +
      '<nav id="nav" class="nav">' +
      NAV.map(function (n) {
        return '<a href="' + n[1] + '"' + (n[0] === page ? ' aria-current="page"' : "") + ">" + n[0] + "</a>";
      }).join("") +
      "</nav></header>";

    var header = el.querySelector(".header");
    var toggle = el.querySelector(".nav-toggle");
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open);
      document.body.style.overflow = open ? "hidden" : "";
    });

    if (page === "home") {
      var onScroll = function () {
        var hero = document.querySelector(".hero");
        var limit = hero ? hero.offsetHeight - 80 : 0;
        header.classList.toggle("is-solid", window.scrollY > limit);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  function renderFooter() {
    document.getElementById("site-footer").innerHTML =
      '<footer class="footer">' +
      '<div class="footer__social">' + SOCIALS.map(function (s) { return ext(s[1], s[0]); }).join("") + "</div>" +
      (S.email ? '<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>" : "") +
      '<p class="footer__copy">© ' + new Date().getFullYear() + " " + esc(S.nameEn || S.name) + "</p>" +
      "</footer>";
  }

  /* ---------- 共用區塊 ---------- */
  function releaseLinks(r) {
    var L = [["spotify", r.spotify], ["apple music", r.apple], ["youtube", r.youtube]].filter(function (x) { return x[1]; });
    if (!L.length) return '<p class="muted small">即將推出</p>';
    return '<div class="links">' + L.map(function (x) { return ext(x[1], x[0] + " ↗"); }).join("") + "</div>";
  }

  function pageHead(eyebrow, title, lead) {
    return '<section class="page-head wrap"><p class="eyebrow">' + eyebrow + "</p><h1>" + esc(title) + "</h1>" +
      (lead ? '<p class="lead">' + esc(lead) + "</p>" : "") + "</section>";
  }

  function polaroid(d, i, inner) {
    return '<figure class="polaroid reveal" style="--r:' + rot(i) + 'deg">' + inner +
      '<figcaption><span class="hand">' + esc(d.caption) + "</span><time>" + esc(d.date) + "</time></figcaption></figure>";
  }

  function igBlock() {
    if (!S.instagram || !S.instagram.url) return "";
    return '<section class="ig"><div class="wrap">' +
      '<p class="eyebrow">follow along on instagram</p>' +
      ext(S.instagram.url, "@" + esc(S.instagram.handle), "ig__handle") +
      "<p>日常、新歌預告和衣服的消息，都會先在這裡。</p></div></section>";
  }

  /* ---------- 燈箱（點照片放大）---------- */
  var Lightbox = (function () {
    var el, items = [], idx = 0, lastFocus;

    function build() {
      el = document.createElement("div");
      el.className = "lightbox";
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-modal", "true");
      el.innerHTML =
        '<button class="lightbox__close" aria-label="關閉">×</button>' +
        '<button class="lightbox__prev" aria-label="上一張">‹</button>' +
        '<figure class="lightbox__fig"></figure>' +
        '<button class="lightbox__next" aria-label="下一張">›</button>';
      document.body.appendChild(el);
      el.querySelector(".lightbox__close").addEventListener("click", close);
      el.querySelector(".lightbox__prev").addEventListener("click", function () { go(-1); });
      el.querySelector(".lightbox__next").addEventListener("click", function () { go(1); });
      el.addEventListener("click", function (e) { if (e.target === el) close(); });
      document.addEventListener("keydown", function (e) {
        if (!el.classList.contains("is-open")) return;
        if (e.key === "Escape") close();
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      });
    }

    function show() {
      var it = items[idx];
      el.querySelector(".lightbox__fig").innerHTML =
        media(it.image, it.title, it.label) +
        '<figcaption><span class="hand">' + esc(it.title) + '</span><span class="lightbox__sub">' + esc(it.sub || "") + "</span></figcaption>";
      var multi = items.length > 1;
      el.querySelector(".lightbox__prev").hidden = !multi;
      el.querySelector(".lightbox__next").hidden = !multi;
    }

    function go(d) { idx = (idx + d + items.length) % items.length; show(); }

    function open(list, i) {
      if (!el) build();
      items = list; idx = i; lastFocus = document.activeElement;
      show();
      el.classList.add("is-open");
      document.body.style.overflow = "hidden";
      el.querySelector(".lightbox__close").focus();
    }

    function close() {
      el.classList.remove("is-open");
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    }

    return { open: open };
  })();

  function bindLightbox(list) {
    app.querySelectorAll("[data-lb]").forEach(function (btn) {
      btn.addEventListener("click", function () { Lightbox.open(list, Number(btn.dataset.lb)); });
    });
  }

  /* ---------- 各頁內容 ---------- */
  var pages = {};

  pages.home = function () {
    var h = S.hero || {};
    var heroMedia = h.video
      ? '<video src="' + esc(h.video) + '"' + (h.image ? ' poster="' + esc(h.image) + '"' : "") + " autoplay muted loop playsinline></video>"
      : h.image
        ? '<img src="' + esc(h.image) + '" alt="' + esc(S.name) + '">'
        : '<div class="ph ph--dark"><span>主視覺照片／影片（橫向，寬 2000px 以上）</span></div>';

    var latest = S.releases[0];
    var preview = S.diary.slice(0, 3);

    app.innerHTML =
      '<section class="hero">' +
      '<div class="hero__media">' + heroMedia + "</div>" +
      '<div class="hero__content">' +
      '<h1 class="hero__name">' + esc(S.nameEn || S.name) + "</h1>" +
      '<p class="hero__sub">' + esc(S.name) + (S.tagline ? "　—　" + esc(S.tagline) : "") + "</p>" +
      '<div class="hero__cta">' +
      (spotifyUrl ? ext(spotifyUrl, "listen on spotify ↗", "btn btn--light") : "") +
      '<a class="btn btn--ghost" href="music.html">music</a>' +
      "</div></div>" +
      '<a class="hero__scroll" href="#latest">scroll</a>' +
      "</section>" +

      (latest
        ? '<section id="latest" class="section wrap"><div class="latest reveal">' +
          frame(latest.cover, latest.title + " 封面", "最新作品封面（正方形）", "1") +
          '<div><p class="eyebrow">latest release · ' + esc(latest.date) + "</p>" +
          "<h2>" + esc(latest.title) + "</h2>" + releaseLinks(latest) + "</div></div></section>"
        : "") +

      igBlock() +

      (preview.length
        ? '<section class="section wrap"><h2 class="section__title">photo diary</h2>' +
          '<div class="polaroids polaroids--preview">' +
          preview.map(function (d, i) {
            return polaroid(d, i, '<a class="polaroid__btn" href="diary.html">' + frame(d.image, d.caption, "照片 " + (i + 1), "1") + "</a>");
          }).join("") +
          '</div><p class="more"><a href="diary.html">see all →</a></p></section>'
        : "");
  };

  pages.music = function () {
    var player = spotifyId
      ? '<iframe class="spotify" title="Spotify" src="https://open.spotify.com/embed/artist/' + spotifyId +
        '?utm_source=generator" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>'
      : '<div class="ph ph--embed"><span>Spotify 播放器（在 data.js 填入 Spotify 藝人頁網址後自動出現）</span></div>';

    app.innerHTML =
      pageHead("music", "音樂作品") +
      '<section class="wrap reveal">' + player + "</section>" +
      '<section class="section wrap"><h2 class="section__title">discography</h2><div class="grid grid--releases">' +
      S.releases.map(function (r) {
        return '<article class="release reveal">' + frame(r.cover, r.title + " 封面", "封面（正方形）", "1") +
          "<h3>" + esc(r.title) + '</h3><p class="muted small">' + esc(r.type) + " · " + esc(r.date) + "</p>" +
          releaseLinks(r) + "</article>";
      }).join("") +
      "</div></section>";
  };

  pages.video = function () {
    app.innerHTML =
      pageHead("video", "影片") +
      '<section class="section section--top0 wrap"><div class="grid grid--videos">' +
      S.videos.map(function (v) {
        var box = v.youtubeId
          ? '<button class="video__frame" data-yt="' + esc(v.youtubeId) + '" aria-label="播放：' + esc(v.title) + '">' +
            '<img src="https://i.ytimg.com/vi/' + esc(v.youtubeId) + '/hqdefault.jpg" alt="" loading="lazy">' +
            '<span class="video__play" aria-hidden="true">▶</span></button>'
          : '<div class="video__frame">' + media("", v.title, "YouTube 影片（填入 youtubeId）") + "</div>";
        return '<article class="video reveal">' + box + "<h3>" + esc(v.title) + '</h3><p class="muted small">' + esc(v.date) + "</p></article>";
      }).join("") +
      "</div></section>";

    // 點了才載入 YouTube，讓頁面更快
    app.querySelectorAll("[data-yt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var box = document.createElement("div");
        box.className = "video__frame";
        box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(btn.dataset.yt) +
          '?autoplay=1&rel=0" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
        btn.replaceWith(box);
      });
    });
  };

  pages.diary = function () {
    app.innerHTML =
      pageHead("photo diary", "日記", S.diaryIntro) +
      '<section class="wrap"><div class="polaroids">' +
      S.diary.map(function (d, i) {
        return polaroid(d, i, '<button class="polaroid__btn" data-lb="' + i + '" aria-label="放大照片：' + esc(d.caption) + '">' +
          frame(d.image, d.caption, "照片 " + (i + 1), "1") + "</button>");
      }).join("") +
      "</div></section>";

    bindLightbox(S.diary.map(function (d, i) {
      return { image: d.image, title: d.caption, sub: d.date, label: "照片 " + (i + 1) };
    }));
  };

  pages.wardrobe = function () {
    var W = S.wardrobe;
    app.innerHTML =
      '<section class="page-head wrap"><p class="eyebrow">wardrobe</p><h1>衣櫃</h1>' +
      '<p class="lead">' + esc(W.intro) + '</p><p class="badge">not for sale · 只送不賣</p></section>' +
      '<section class="section section--top0 wrap"><div class="grid grid--looks">' +
      W.items.map(function (it, i) {
        return '<figure class="look reveal"><button class="look__btn" data-lb="' + i + '" aria-label="放大：' + esc(it.name) + '">' +
          frame(it.image, it.name, "衣服照片（直式 3:4）", "3/4") + "</button>" +
          "<figcaption><h3>" + esc(it.name) + "</h3><p>" + esc(it.note) + "</p></figcaption></figure>";
      }).join("") +
      "</div>" +
      '<div class="howto reveal"><div><p class="eyebrow">how to get one</p><p>' + esc(W.howTo) + "</p></div>" +
      (S.instagram && S.instagram.url ? ext(S.instagram.url, "@" + esc(S.instagram.handle) + " ↗", "btn btn--ghost") : "") +
      "</div></section>";

    bindLightbox(W.items.map(function (it) {
      return { image: it.image, title: it.name, sub: it.note, label: "衣服照片" };
    }));
  };

  pages.about = function () {
    var A = S.about;
    var contact = [];
    if (S.email) contact.push('<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>");
    if (S.instagram && S.instagram.url) contact.push(ext(S.instagram.url, "@" + esc(S.instagram.handle)));

    app.innerHTML =
      '<section class="about wrap">' +
      '<div class="about__photo reveal">' + frame(A.photo, S.name, "個人照（直式 3:4）", "3/4") + "</div>" +
      '<div class="about__text"><p class="eyebrow">about</p><h1>' + esc(S.name) + " <small>" + esc(S.nameEn) + "</small></h1>" +
      '<p class="lead">' + esc(A.short) + "</p>" +
      A.long.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      (contact.length ? '<div class="contact"><p class="eyebrow">contact · 合作邀約</p>' + contact.join("") + "</div>" : "") +
      "</div></section>" +

      (S.shows.length
        ? '<section class="section section--top0 wrap"><h2 class="section__title">upcoming shows</h2>' +
          S.shows.map(function (s) {
            return '<div class="show"><time>' + esc(s.date) + "</time><span>" + esc(s.venue) + '<span class="muted"> · ' + esc(s.city) + "</span></span>" +
              (s.link ? ext(s.link, "tickets ↗") : "<span></span>") + "</div>";
          }).join("") + "</section>"
        : "");
  };

  /* ---------- 進場動畫 ---------- */
  function reveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 啟動 ---------- */
  var TITLES = { home: "", music: "music", video: "video", diary: "diary", wardrobe: "wardrobe", about: "about" };
  document.title = (TITLES[page] ? TITLES[page] + " — " : "") + (S.nameEn || S.name) + " " + S.name;

  renderHeader();
  (pages[page] || pages.home)();
  renderFooter();
  reveal();
})();
