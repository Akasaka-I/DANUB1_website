/* 原生靜態網站。站內換頁只更新主內容，讓同一個 audio 可以一路播放。 */
(() => {
  "use strict";
  const S = window.SITE;
  const artist = S.nameEn || S.name;
  const $ = selector => document.querySelector(selector);
  const app = $("#app"), header = $("#site-header"), player = $("#player");
  const menu = $("#menu"), viewer = $("#viewer");
  const mobile = matchMedia("(max-width: 760px)");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const homeFile = document.body.dataset.page;
  const local = location.protocol === "file:";
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
  const url = value => /^https?:\/\//i.test(value || "") ? value : "";
  const num = value => String(value).padStart(2, "0");
  const time = s => Number.isFinite(s) ? `${Math.floor(s / 60)}:${num(Math.floor(s % 60))}` : "0:00";
  const external = (href, label) => url(href)
    ? `<a class="external" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)} ${icon("external")}</a>` : "";
  const paths = {
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>',
    play: '<path fill="currentColor" stroke="none" d="M5 3.7Q5 2 6.6 2.9l14 8.2q1.5.9 0 1.8l-14 8.2Q5 22 5 20.3Z"/>',
    pause: '<path stroke-width="4.5" stroke-linecap="butt" d="M8 3v18M16 3v18"/>',
    film: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 5v14M18 5v14M2 9h4m-4 6h4m12-6h4m-4 6h4"/>',
    close: '<path d="M5 5l14 14M5 19L19 5"/>',
    menu: '<path d="M1 8h22M1 16h22"/>',
    down: '<path d="M12 1v21M5 15l7 7 7-7"/>',
    right: '<path d="M2 12h20m-8-8 8 8-8 8"/>',
    left: '<path d="M22 12H2m8-8-8 8 8 8"/>',
    external: '<path d="M4 20 20 4M5 4h15v15"/>',
    next: '<path fill="currentColor" stroke="none" d="M4 4v16l13-8zM17 4h2.5v16H17z"/>',
    prev: '<path fill="currentColor" stroke="none" d="M20 4v16L7 12zM7 4H4.5v16H7z"/>',
    flip: '<path d="M4 10a8.2 8.2 0 0 1 14-4l2 3m0-6v6h-6M20 14a8.2 8.2 0 0 1-14 4l-2-3m0 6v-6h6"/>',
    sound: '<path stroke-width="2" d="M2 10v4m5-9v14M12 2v20m5-15v10m5-8v6"/>',
  };
  function icon(id) {
    return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${paths[id]}</svg>`;
  }
  function img(src, alt = "", eager = false) {
    return src ? `<img src="${esc(src)}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">` : "";
  }
  const pages = {
    home: ["首頁", "Home", "index.html"], music: ["音樂", "Music", "music.html"],
    video: ["影像", "Video", "video.html"], diary: ["幕後", "Behind the Scenes", "diary.html"],
    wardrobe: ["衣櫃", "Wardrobe", "wardrobe.html"], about: ["關於", "About", "about.html"],
  };
  const keys = Object.keys(pages);
  const releases = S.releases;
  const queue = releases.flatMap((r, i) => r.audio ? [i] : []);
  const isYoutube = v => /^[\w-]{11}$/.test(v.youtubeId || "");
  const visualTrack = v => releases.findIndex(r => r.audio && r.title === v.track);
  const youtubeUrl = r => isYoutube(r) ? "https://youtu.be/" + r.youtubeId : r.youtube;
  const videos = [...releases.filter(isYoutube), ...S.videos].filter(v => isYoutube(v) ||
    (v.visualizer && visualTrack(v) >= 0));
  const diary = S.diary.filter(d => d.image);
  const looks = S.wardrobe.items.filter(it => it.image);
  const spotify = String(S.spotifyArtist || "").match(/(?:^|artist\/)([a-zA-Z0-9]{22})(?:$|[/?#])/);
  const socials = [
    [S.instagram?.url, S.instagram?.handle ? "@" + S.instagram.handle : "Instagram"],
    [spotify && "https://open.spotify.com/artist/" + spotify[1], "Spotify"],
    [S.socials.youtube, "YouTube"], [S.socials.apple, "Apple Music"], [S.socials.streetvoice, "StreetVoice"],
    [S.socials.facebook, "Facebook"], [S.socials.tiktok, "TikTok"],
  ].map(([href,label]) => external(href,label)).join("");
  const email = S.email ? `<a href="mailto:${esc(S.email)}">${esc(S.email)} ${icon("external")}</a>` : "";
  const enabled = { home: true, music: releases.length || spotify, video: videos.length,
    diary: diary.length, wardrobe: looks.length, about: true };
  const nav = keys.filter(k => k !== "home" && enabled[k]);
  let page;

  function link(key, label, cls = "") {
    return `<a class="${cls}" data-page-link="${key}" href="${pages[key][2]}">${label}</a>`;
  }
  function brand() {
    return link("home", S.logo ? img(S.logo, artist, true) : esc(artist), "brand");
  }
  function siteChrome() {
    const items = nav.map(key => link(key, pages[key][1])).join("");
    const ig = url(S.instagram?.url);
    const follow = ig ? `<a href="${esc(ig)}" class="follow" target="_blank" rel="noopener noreferrer" aria-label="Instagram @${esc(S.instagram.handle)}">${icon("instagram")}<span>@${esc(S.instagram.handle)}</span></a>` : "";
    // 用原圖明暗決定筆跡透明度，白底簽名便能套用在兩種頁首上。
    if (S.logo) document.body.insertAdjacentHTML("beforeend", `<svg width="0" height="0" aria-hidden="true" style="position:absolute">
      <filter id="signature-ink" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -4 0 0 4 -0.06"/>
      </filter></svg>`);
    header.innerHTML = `${brand()}<nav aria-label="主要選單">${items}</nav>
      <div class="tools">${queue.length ? `<button class="sound" data-toggle aria-label="播放音樂">${icon("sound")}<span>Listen</span></button>` : follow}
      <button class="open-menu" aria-label="開啟選單" aria-controls="menu" aria-expanded="false" data-action="menu">${icon("menu")}</button></div>`;
    menu.innerHTML = `<div class="menu-top">${brand()}<button aria-label="關閉選單" data-action="close-menu">${icon("close")}</button></div>
      <nav aria-label="手機選單">${items}</nav>`;
    $("#site-footer").innerHTML = `<div class="wrap">
      <div class="footer-top">${brand()}<div class="socials">${socials}${email}</div>
      <a href="#app" class="to-top" aria-label="回到頁首">Back to top ${icon("down")}</a></div>
      <div class="fine"><span>© ${new Date().getFullYear()} ${esc(artist)}</span>${S.demo ? "<span>幕後與衣櫃為示範內容</span>" : ""}</div>
    </div>`;
  }
  function closeMenu() {
    if (menu.open) menu.close();
    $(".open-menu").setAttribute("aria-expanded", "false");
  }
  menu.addEventListener("close", closeMenu);
  mobile.addEventListener("change", closeMenu);

  function title(key, intro = "") {
    const [zh, en] = pages[key];
    return `<div class="page-title"><h1>${en}<small>${zh}</small></h1>${intro ? `<p>${esc(intro)}</p>` : ""}</div>`;
  }
  function bar(key, label) {
    return `<div class="section-head"><h2>${label}<small>${pages[key][0]}</small></h2>${link(key, `查看全部 ${icon("right")}`, "more")}</div>`;
  }
  function songLinks(r) {
    return external(r.spotify, "Spotify") + external(r.apple, "Apple Music") + external(youtubeUrl(r), "YouTube");
  }
  function playButton(i, label, cls = "btn ink") {
    const r = releases[i];
    if (!r?.audio) return "";
    return `<button class="${cls}" data-play="${i}" data-label="${esc(label)}" aria-label="播放${esc(r.title)}">${icon("play")}<span>${esc(label)}</span></button>`;
  }
  function hero() {
    const r = releases[0];
    const h = S.hero;
    const photo = h.video && !motion.matches
      ? `<video autoplay muted loop playsinline poster="${esc(h.image)}" src="${esc(h.video)}"></video>`
      : img(h.image, "", true);
    const main = r?.audio ? playButton(0, "試聽〈" + r.title + "〉", "btn light")
      : url(r?.spotify) ? `<a class="btn light" href="${esc(r.spotify)}" target="_blank" rel="noopener noreferrer" aria-label="在 Spotify 聆聽${esc(r.title)}">${icon("play")}Spotify 聆聽</a>`
      : enabled.music ? link("music", icon("sound") + "音樂作品", "btn light") : "";
    return `<section class="hero">
      <div class="hero-photo" style="--focus:${esc(h.position || "center")}">${photo}</div>
      <div class="hero-body wrap">
        ${r ? `<div class="kicker"><i></i>Featured ${esc(r.type)}<b></b>${esc(r.title)} ${esc(r.en)}</div>` : ""}
        <h1>${esc(artist)}<svg class="pencil" viewBox="0 0 210 29" fill="none" aria-hidden="true"><path d="M4 25Q65 7 194 3Q208 3 202 5Q100 11 52 24Q106 14 175 13" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.2"/></svg></h1>
        ${S.tagline ? `<p>${esc(S.tagline)}</p>` : ""}
        <div class="actions">${main}${videos.length ? `<button data-video="0" class="btn glass">${icon("film")}觀看影像</button>` : ""}</div>
      </div>
      <div class="hero-bottom wrap">
        ${r || videos.length || diary.length || looks.length || S.shows.length ? `<a href="#latest">${icon("down")}Scroll</a>` : ""}
        ${h.video && !motion.matches ? `<button data-action="motion" aria-label="暫停背景影片">${icon("pause")}</button>` : ""}
      </div>
    </section>`;
  }
  function record(i) {
    const r = releases[i];
    const art = img(r.cover, r.title + " 封面") ||
      `<div class="type-cover"><span>${esc(r.credit)}</span><strong>${esc(r.title)}</strong></div>`;
    return `<article class="release">
      <div class="sleeve" data-record="${i}">
        <div class="disc"><div>${img(r.cover)}</div></div>
        <div class="cover">${art}</div>
      </div>
      <div class="record-info">
        <p class="label">${esc([r.type,r.date].filter(Boolean).join(" / "))}</p>
        <h3>${esc(r.title)} <em>${esc(r.en)}</em></h3>
        ${r.credit ? `<p class="credit">${esc(r.credit)}</p>` : ""}
        ${r.note ? `<p class="story">${esc(r.note)}</p>` : ""}
        <div class="actions">${playButton(i, "播放試聽")}${songLinks(r)}</div>
      </div>
    </article>`;
  }
  /* 首頁精選：滑動換歌，點封面播放。聲音與背景畫面都來自同一支 YouTube MV。 */
  function featured() {
    const many = releases.length > 1;
    return `<section class="featured" aria-label="精選作品">
      <div class="mv" aria-hidden="true"><div class="mv-frame"></div></div>
      <div class="wrap section">${bar("music","Featured release")}
        <div class="track">${releases.map((r,i) => {
          const art = (img(r.cover) || `<span class="type-cover"><span>${esc(r.credit)}</span><strong>${esc(r.title)}</strong></span>`);
          const badge = `<span class="cover-play">${icon("play")}</span>`;
          const cover = isYoutube(r) ? `<button class="cover" data-feature="${i}" aria-label="播放${esc(r.title)}">${art}${badge}</button>`
            : url(r.spotify) ? `<a class="cover" href="${esc(r.spotify)}" target="_blank" rel="noopener noreferrer" aria-label="在 Spotify 聆聽${esc(r.title)}">${art}${badge}</a>`
            : `<div class="cover">${art}</div>`;
          return `<article class="slide">
            <div class="sleeve"><div class="disc"><div>${img(r.cover)}</div></div>${cover}</div>
            <div class="record-info"><p class="label">${esc([r.type,r.date].filter(Boolean).join(" / "))}</p>
              <h3>${esc(r.title)}</h3>${r.credit ? `<p class="credit">${esc(r.credit)}</p>` : ""}
              <div class="actions">${songLinks(r)}</div></div></article>`;
        }).join("")}</div>
        <div class="slide-bar">
          ${many ? `<div class="dots">${releases.map((r,i) => `<button data-dot="${i}" aria-label="切換到${esc(r.title)}"></button>`).join("")}</div>` : ""}
          <span class="mv-status" role="status"></span>
          ${many ? `<button class="round" data-action="slide-prev" aria-label="上一首">${icon("left")}</button>
          <button class="round" data-action="slide-next" aria-label="下一首">${icon("right")}</button>` : ""}
        </div>
      </div></section>`;
  }
  let feat = null, youtubeApi;
  function loadYoutube() {
    return youtubeApi ||= new Promise((resolve, reject) => {
      window.onYouTubeIframeAPIReady = () => resolve(window.YT);
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.onerror = () => { youtubeApi = null; script.remove(); reject(new Error("YouTube")); };
      document.head.append(script);
    });
  }
  function mountFeatured() {
    const root = $(".featured");
    if (!root) return;
    const track = root.querySelector(".track");
    const f = feat = { root, track, slides: [...track.children], index: 0, loaded: -1,
      want: false, playing: false, player: null, ready: false };
    let settle, drag = null, dragged = false;
    track.addEventListener("scroll", () => {
      clearTimeout(settle);
      settle = setTimeout(() => { if (f === feat && !drag) selectSlide(nearest()); }, 140);
    }, {passive:true});
    const nearest = () => f.slides.reduce((best, el, i) =>
      Math.abs(offset(el) - track.scrollLeft) < Math.abs(offset(f.slides[best]) - track.scrollLeft) ? i : best, 0);
    // 觸控使用瀏覽器原生滑動，這裡只補上滑鼠拖曳。
    track.addEventListener("dragstart", e => e.preventDefault());
    track.addEventListener("pointerdown", e => {
      dragged = false;
      if (e.pointerType === "mouse" && !e.button) drag = {x: e.clientX, left: track.scrollLeft, from: f.index};
    });
    track.addEventListener("pointermove", e => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!dragged && Math.abs(dx) > 6) {
        dragged = true;
        track.setPointerCapture(e.pointerId);
        track.classList.add("dragging");
      }
      if (dragged) track.scrollLeft = drag.left - dx;
    });
    const drop = e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, from = drag.from;
      drag = null;
      if (!dragged) return;
      goSlide(Math.abs(dx) > 60 ? from - Math.sign(dx) : from);
      setTimeout(() => track.classList.remove("dragging"), 450);
    };
    track.addEventListener("pointerup", drop);
    track.addEventListener("pointercancel", drop);
    track.addEventListener("pointerleave", e => { if (!dragged) drop(e); });
    track.addEventListener("click", e => {
      if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; }
    }, true);
    // 接近畫面時先備妥播放元件，點擊後才會載入影片。
    if (!local) new IntersectionObserver((entries, io) => {
      if (entries.some(x => x.isIntersecting)) { io.disconnect(); loadYoutube().catch(() => {}); }
    }, {rootMargin:"200px"}).observe(root);
    paintFeatured();
  }
  function unmountFeatured() {
    if (!feat) return;
    clearTimeout(feat.timer);
    if (feat.ready) feat.player.destroy();
    feat = null;
  }
  function offset(el) { return el.offsetLeft - el.parentElement.firstElementChild.offsetLeft; }
  function goSlide(i) {
    const f = feat;
    i = Math.max(0, Math.min(f.slides.length - 1, i));
    f.track.scrollTo({left: offset(f.slides[i]), behavior: motion.matches ? "instant" : "smooth"});
  }
  function selectSlide(i) {
    if (i === feat.index) return;
    feat.index = i;
    if (feat.loaded >= 0 && feat.loaded !== i) {
      if (feat.want && isYoutube(releases[i])) playFeatured(i);
      else stopFeatured();
    }
    paintFeatured();
  }
  function paintFeatured(message = "") {
    const f = feat;
    f.root.classList.toggle("mv-on", f.shown === true);
    f.root.classList.toggle("needs-tap", f.tap === true);
    f.root.querySelector(".mv-status").textContent = message;
    f.slides.forEach((el, i) => {
      const on = i === f.loaded && f.playing, btn = el.querySelector("[data-feature]");
      el.classList.toggle("playing", on);
      if (!btn) return;
      btn.classList.toggle("loading", i === f.loaded && f.want && !f.playing);
      btn.setAttribute("aria-label", (on ? "暫停" : "播放") + releases[i].title);
      btn.querySelector(".cover-play").innerHTML = icon(on ? "pause" : "play");
    });
    f.root.querySelectorAll("[data-dot]").forEach((el, i) => {
      if (i === f.index) el.setAttribute("aria-current", "true");
      else el.removeAttribute("aria-current");
    });
    f.root.querySelectorAll('[data-action="slide-prev"]').forEach(el => { el.disabled = f.index === 0; });
    f.root.querySelectorAll('[data-action="slide-next"]').forEach(el => { el.disabled = f.index === f.slides.length - 1; });
  }
  function stopFeatured(message) {
    const f = feat;
    if (!f) return;
    clearTimeout(f.timer);
    f.want = f.playing = f.shown = f.tap = false;
    f.loaded = -1;
    if (f.ready) f.player.stopVideo();
    paintFeatured(message);
  }
  function pauseFeatured() {
    if (!feat || feat.loaded < 0) return;
    if (!feat.playing) return stopFeatured();
    feat.want = false;
    feat.player.pauseVideo();
  }
  async function playFeatured(i) {
    const f = feat, id = releases[i].youtubeId;
    audio.pause();
    f.want = true;
    f.playing = f.tap = false;
    f.loaded = i;
    paintFeatured("載入 MV…");
    // 部分手機會擋下自動播放，這時讓使用者直接點 YouTube 畫面。
    clearTimeout(f.timer);
    f.timer = setTimeout(() => {
      if (f !== feat || !f.want || f.playing || !f.ready) return;
      f.shown = f.tap = true;
      paintFeatured("請再點一下影片開始播放");
    }, 6000);
    if (f.ready) return f.player.loadVideoById(id);
    let YT;
    try { YT = await loadYoutube(); }
    catch { if (f === feat) stopFeatured("無法連上 YouTube，請稍後再試"); return; }
    if (f !== feat || f.player || f.loaded < 0) return;
    f.player = new YT.Player(f.root.querySelector(".mv-frame"), {
      host: "https://www.youtube-nocookie.com",
      videoId: releases[f.loaded].youtubeId,
      playerVars: { autoplay: 1, controls: 0, playsinline: 1, rel: 0, disablekb: 1, iv_load_policy: 3 },
      events: {
        onReady() {
          if (f !== feat) return;
          f.ready = true;
          f.player.getIframe().tabIndex = -1;
          if (f.loaded < 0) f.player.stopVideo();
          else if (releases[f.loaded].youtubeId !== id) f.player.loadVideoById(releases[f.loaded].youtubeId);
          else f.player.playVideo();
        },
        onStateChange({data}) {
          if (f !== feat || f.loaded < 0) return;
          if (data === 0) return stopFeatured();
          if (data === 1) {
            clearTimeout(f.timer);
            f.want = f.playing = f.shown = true;
            f.tap = false;
            paintFeatured();
          } else if (data === 2) {
            f.playing = false;
            paintFeatured();
          }
        },
        onError() { if (f === feat) stopFeatured("這支 MV 無法在這裡播放，請改用下方平台連結"); },
      },
    });
  }
  function toggleFeatured(i) {
    const f = feat;
    if (local) { window.open(youtubeUrl(releases[i]), "_blank", "noopener,noreferrer"); return; }
    if (i !== f.index) { f.index = i; goSlide(i); }
    if (i !== f.loaded) playFeatured(i);
    else if (f.playing) pauseFeatured();
    else if (f.ready) { f.want = true; f.player.playVideo(); }
  }

  function showList() {
    if (!S.shows.length) return "";
    return `<section class="wrap section shows"><h2>Live<small>演出資訊</small></h2>
      ${S.shows.map(s => `<div><time>${esc(s.date)}</time><strong>${esc(s.venue)}</strong><span>${esc(s.city)}</span>${external(s.link,"購票")}</div>`).join("")}</section>`;
  }
  function film(v, i) {
    const image = v.image || (isYoutube(v) ? `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg` : releases[visualTrack(v)].cover);
    return `<article><button class="film" aria-label="播放影像 ${esc(v.title)}" data-video="${i}">
      ${img(image)}<span>${icon("play")}</span></button>
      <div class="film-title"><h3>${esc(v.title)}</h3><span class="label">${esc([v.credit || v.type || "Video",v.date].filter(Boolean).join(" / "))}</span></div></article>`;
  }
  app.addEventListener("error", e => {
    const frame = e.target.closest?.("[data-video]");
    if (!frame) return;
    const fallback = videos[Number(frame.dataset.video)].cover;
    if (fallback && e.target.getAttribute("src") !== fallback) {
      e.target.src = fallback;
    } else e.target.remove();
  }, true);
  function prints(list) {
    return `<div class="prints">${list.map((d,i) => `<button class="print" data-photo="${i}" aria-label="放大照片：${esc(d.caption)}">
      ${img(d.image)}<span class="caption">${esc(d.caption)}<time>${esc(d.date)}</time></span></button>`).join("")}</div>`;
  }
  function home() {
    return hero() + `<div id="latest">
      ${releases.length ? featured() : ""}
      ${videos.length ? `<section class="cinema"><div class="wrap section">${bar("video","Video")}${film(videos[0],0)}</div></section>` : ""}
      ${showList()}
      ${diary.length ? `<section class="wrap section">${bar("diary","Behind the Scenes")}${prints(diary.slice(0,3))}</section>` : ""}
      ${looks.length ? `<section class="teaser"><div class="wrap section">${bar("wardrobe","Wardrobe")}
        ${link("wardrobe", `<div>${img(looks[0].detail || looks[0].image)}</div><div class="linen">
          <span class="label">Not for sale · 只送不賣</span><h3>${esc(looks[0].name)}</h3><p>${esc(S.wardrobe.intro)}</p>
          <span class="more">翻開衣櫃 ${icon("right")}</span></div>`,"feature")}</div></section>` : ""}
    </div>`;
  }
  function about() {
    const a = S.about;
    return `<section class="wrap inner">${title("about")}
      <div class="bio">${a.photo ? img(a.photo,artist,true) : `<div class="autograph">${img(S.logo,artist,true)}</div>`}
      <div><h2>${esc(artist)} ${esc(S.nameEn && S.name)}</h2>
      <p class="intro">${esc(a.short)}</p>${a.long.map(p => `<p>${esc(p)}</p>`).join("")}
      <div class="socials">${email ? `<strong>合作邀約</strong> ${email}` : ""}${socials}</div>
      ${enabled.music ? link("music", "音樂作品 " + icon("right"), "more") : ""}</div></div></section>${showList()}`;
  }
  function wardrobe() {
    return looks.map((it,i) => `<article class="garment">
      <div class="look">${[it.image,it.detail].filter(Boolean).map((src,j) => `<button data-look="${i}" data-index="${j}" aria-label="放大${esc(it.name)}${j ? "實穿" : "設計"}">${img(src)}</button>`).join("")}</div>
      <div class="linen"><span class="label">No. ${num(i+1)} &nbsp; / &nbsp; ${esc(it.en)} </span><h3>${esc(it.name)}</h3>
      <p>${esc(it.note)}</p><p class="material">${esc(it.material)}</p></div></article>`).join("") +
      `<div class="gift"><strong>只送不賣</strong> ${esc(S.wardrobe.howTo)} ${external(S.instagram?.url, "Instagram")}</div>`;
  }
  function inner() {
    if (!enabled[page]) return `<section class="wrap inner">${title(page)}${link("home","回首頁 " + icon("right"),"more")}</section>`;
    let content, intro;
    if (page === "music") {
      content = releases.map((_,i) => record(i)).join("");
      if (spotify) content += `<iframe class="spotify" title="Spotify" loading="lazy" src="https://open.spotify.com/embed/artist/${spotify[1]}" allow="autoplay; encrypted-media; fullscreen"></iframe>`;
    } else if (page === "video") {
      content = `<div class="films">${videos.map(film).join("")}</div>`;
    } else if (page === "diary") {
      intro = S.diaryIntro;
      content = prints(diary);
    } else {
      intro = S.wardrobe.intro;
      content = wardrobe();
    }
    return `<section class="wrap inner">${title(page,intro)}${content}</section>`;
  }

  /* 播放器與視覺影像使用同一條音軌。只有按下播放後才載入音檔。 */
  const audio = new Audio();
  let current = -1, animation, canvas, errorText = "";
  function toggleButton() {
    return `<button data-toggle class="round" aria-label="播放">${icon("play")}</button>`;
  }
  function timeline() {
    return `<div class="timeline"><span class="elapsed">0:00</span>
      <input type="range" min="0" max="1" value="0" step="0.05" aria-label="播放進度">
      <span class="duration">0:00</span></div>`;
  }
  function createPlayer() {
    player.innerHTML = `<div class="now" aria-live="polite"></div>
      <div class="controls">
        ${queue.length > 1 ? `<button data-action="prev" aria-label="上一首">${icon("prev")}</button>` : ""}
        ${toggleButton()}
        ${queue.length > 1 ? `<button data-action="next" aria-label="下一首">${icon("next")}</button>` : ""}
      </div>${timeline()}<button data-action="stop" aria-label="關閉播放器">${icon("close")}</button>`;
  }
  function progress() {
    const pos = audio.currentTime, total = audio.duration;
    document.querySelectorAll(".timeline").forEach(row => {
      const range = row.querySelector("input");
      range.disabled = !(total > 0);
      range.max = total || 1;
      range.value = pos;
      range.style.setProperty("--progress", ((pos / total || 0) * 100) + "%");
      range.setAttribute("aria-valuetext", time(pos) + " / " + time(total));
      row.querySelector(".elapsed").textContent = time(pos);
      row.querySelector(".duration").textContent = time(total);
    });
  }
  function sync() {
    const playing = !audio.paused && !audio.ended;
    document.querySelectorAll("[data-play]").forEach(btn => {
      const i = Number(btn.dataset.play);
      const on = i === current && playing;
      btn.setAttribute("aria-label", (on ? "暫停" : "播放") + releases[i].title);
      btn.innerHTML = icon(on ? "pause" : "play") + `<span>${on ? "暫停" : esc(btn.dataset.label)}</span>`;
    });
    document.querySelectorAll("[data-record]").forEach(el => {
      el.classList.toggle("playing", playing && Number(el.dataset.record) === current);
    });
    document.querySelectorAll("[data-toggle]").forEach(btn => {
      btn.setAttribute("aria-label", playing ? "暫停音樂" : "播放音樂");
      if (btn.classList.contains("sound")) {
        btn.classList.toggle("playing", playing);
        btn.querySelector("span").textContent = playing ? "Pause" : "Listen";
      } else btn.innerHTML = icon(playing ? "pause" : "play");
    });
    const r = releases[current];
    const isFilm = Boolean(canvas);
    player.hidden = !r || isFilm;
    document.body.classList.toggle("has-player", !player.hidden);
    if (r && $(".now").dataset.current !== String(current)) {
      $(".now").dataset.current = current;
      $(".now").innerHTML = `${img(r.cover)}<div><strong>${esc(r.title)} ${esc(r.en)}</strong><span></span></div>`;
    }
    if (r) $(".now span").textContent = errorText || [artist, r.type].filter(Boolean).join(" · ");
    if ($(".film-status")) $(".film-status").textContent = errorText;
    progress();
    cancelAnimationFrame(animation);
    if (isFilm) paint();
  }
  function play(i) {
    if (!queue.includes(i)) return;
    if (current !== i || audio.error) {
      current = i;
      audio.src = releases[i].audio;
    }
    errorText = "";
    pauseFeatured();
    audio.play().catch(err => {
      if (err.name !== "AbortError" && current === i) {
        errorText = err.name === "NotAllowedError" ? "請再按一次播放" : "無法讀取音檔";
        sync();
      }
    });
    sync();
  }
  function toggle(i) {
    if (i === current && !audio.paused) audio.pause();
    else play(i);
  }
  function step(n) {
    play(queue[(queue.indexOf(current) + n + queue.length) % queue.length]);
  }
  function paint() {
    if (!canvas) return;
    const t = motion.matches ? 0 : audio.currentTime;
    if (canvas.frame !== Math.floor(t * 25)) {
      window.drawTide(canvas, t);
      canvas.frame = Math.floor(t * 25);
    }
    if (!motion.matches && !audio.paused && !audio.ended) animation = requestAnimationFrame(paint);
  }
  ["play","pause","ended","seeked"].forEach(name => audio.addEventListener(name,sync));
  ["timeupdate","loadedmetadata","durationchange"].forEach(name => audio.addEventListener(name,progress));
  motion.addEventListener("change",sync);
  document.addEventListener("input", e => {
    if (e.target.matches(".timeline input") && audio.duration) {
      audio.currentTime = Number(e.target.value);
      progress();
    }
  });

  /* 原生對話框負責焦點、背景停用與 Esc，方向鍵和滑動用來切換相片。 */
  const exit = `<button class="exit" data-action="close" aria-label="關閉">${icon("close")}</button>`;
  let album = [], position = 0;
  function openViewer(name) {
    viewer.setAttribute("aria-label",name);
    viewer.showModal();
  }
  function photo(step = 0) {
    position = (position + step + album.length) % album.length;
    const d = album[position];
    const front = `<span class="face">${img(d.image,d.caption,true)}
      <span class="caption">${esc(d.caption)} <time>${esc(d.date)}</time></span></span>`;
    const card = d.note ? `<button class="turn" data-action="turn" aria-label="翻到照片背面">
        ${front}<span class="face reverse" aria-hidden="true"><time>${esc(d.date)}</time>
        <span>${esc(d.note)}</span><em>${esc(artist)}</em></span></button>` : front;
    const sheet = viewer.querySelector(".sheet");
    const refocus = sheet.contains(document.activeElement);
    sheet.innerHTML = card;
    if (refocus) (sheet.querySelector(".turn") || viewer.querySelector(".exit")).focus({preventScroll:true});
    viewer.querySelector(".count").textContent = num(position + 1) + " / " + num(album.length);
    viewer.querySelector(".flip").hidden = !d.note;
  }
  function openPhotos(list, index, clothing = false) {
    album = list;
    position = index;
    viewer.className = clothing ? "album clothing" : "album";
    viewer.innerHTML = `${exit}<div class="sheet" aria-live="polite"></div>
      <div class="album-bar">
        <button data-action="back" aria-label="上一張" ${list.length < 2 ? "hidden" : ""}>${icon("left")}</button>
        <span class="count"></span>
        <button data-action="turn" class="flip">${icon("flip")} 翻面</button>
        <button data-action="forward" aria-label="下一張" ${list.length < 2 ? "hidden" : ""}>${icon("right")}</button>
      </div>`;
    photo();
    openViewer(clothing ? "衣櫃設計" : "拍立得幕後");
  }
  function turn() {
    const card = viewer.querySelector(".turn");
    const reversed = card.classList.toggle("turned");
    card.setAttribute("aria-label",reversed ? "翻回照片正面" : "翻到照片背面");
    card.querySelector(".face").setAttribute("aria-hidden",String(reversed));
    card.querySelector(".reverse").setAttribute("aria-hidden",String(!reversed));
  }
  function showVideo(i) {
    const v = videos[i];
    pauseFeatured();
    if (isYoutube(v) && local) {
      audio.pause();
      window.open(youtubeUrl(v), "_blank", "noopener,noreferrer");
      return;
    }
    viewer.className = "screen";
    viewer.innerHTML = exit;
    if (isYoutube(v)) {
      audio.pause();
      viewer.insertAdjacentHTML("beforeend", `<iframe title="${esc(v.title)}" src="https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&amp;rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
        <p>${external("https://youtu.be/" + v.youtubeId, "在 YouTube 開啟")}</p>`);
    } else {
      viewer.insertAdjacentHTML("beforeend", `<canvas width="1280" height="720" aria-label="海面夕陽">海面夕陽</canvas>
        <div class="film-control">${toggleButton()}<strong>${esc(v.title)}</strong>${timeline()}</div>
        <div class="film-status" role="status"></div>`);
      canvas = viewer.querySelector("canvas");
      play(visualTrack(v));
    }
    openViewer(v.title);
  }
  viewer.addEventListener("close", () => {
    cancelAnimationFrame(animation);
    canvas = null;
    album = [];
    viewer.replaceChildren();
    sync();
  });
  viewer.addEventListener("keydown", e => {
    if (!album.length) return;
    if (e.key === "ArrowLeft") photo(-1);
    if (e.key === "ArrowRight") photo(1);
  });
  let touch;
  viewer.addEventListener("touchstart", e => {touch = e.touches[0];}, {passive:true});
  viewer.addEventListener("touchend", e => {
    if (!album.length || !touch) return;
    const end = e.changedTouches[0], dx = end.clientX - touch.clientX;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(end.clientY - touch.clientY)) photo(dx < 0 ? 1 : -1);
    touch = null;
  }, {passive:true});

  function currentPage() {
    if (local) {
      const key = location.hash.slice(1);
      return keys.includes(key) ? key : homeFile;
    }
    const file = location.pathname.split("/").pop();
    return keys.find(key => pages[key][2] === file) || "home";
  }
  function updateHeader() {
    header.classList.toggle("solid", page !== "home" || window.scrollY > 40);
  }
  function render(first = false) {
    closeMenu();
    if (viewer.open) viewer.close();
    unmountFeatured();
    page = currentPage();
    document.body.dataset.page = page;
    document.title = page === "home" ? artist + " ｜ Music & Behind the Scenes" : pages[page].slice(0,2).join(" ") + " ｜ " + artist;
    app.innerHTML = page === "home" ? home() : page === "about" ? about() : inner();
    document.querySelectorAll("[data-page-link]").forEach(a => {
      if (a.dataset.pageLink === page) a.setAttribute("aria-current","page");
      else a.removeAttribute("aria-current");
    });
    mountFeatured();
    if (!first) {
      app.focus({preventScroll:true});
      window.scrollTo({top:0, behavior:"instant"});
    }
    updateHeader();
    sync();
  }
  function navigate(key) {
    if (local) {
      if (key === page) render();
      else location.hash = key;
    } else {
      if (key !== page) history.pushState(null,"",pages[key][2]);
      render();
    }
  }
  const actions = {
    menu() {
      $(".open-menu").setAttribute("aria-expanded","true");
      menu.showModal();
    },
    "close-menu": closeMenu,
    close: () => viewer.close(),
    prev: () => step(-1),
    next: () => step(1),
    stop() {
      audio.pause();
      current = -1;
      audio.removeAttribute("src");
      audio.load();
      sync();
      $(".sound").focus({preventScroll:true});
    },
    back: () => photo(-1),
    forward: () => photo(1),
    turn,
    "slide-prev": () => goSlide(feat.index - 1),
    "slide-next": () => goSlide(feat.index + 1),
    motion(btn) {
      const media = $(".hero video");
      const start = media.paused;
      if (start) media.play();
      else media.pause();
      btn.setAttribute("aria-label", start ? "暫停背景影片" : "播放背景影片");
      btn.innerHTML = icon(start ? "pause" : "play");
    },
  };
  document.addEventListener("click", e => {
    if (e.target === viewer) {viewer.close(); return;}
    const el = e.target.closest("a,button");
    if (!el || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    const d = el.dataset;
    if (d.pageLink) {
      e.preventDefault();
      navigate(d.pageLink);
    } else if (el.matches('a[href^="#"]')) {
      e.preventDefault();
      const target = $(el.getAttribute("href"));
      target?.focus({preventScroll:true});
      target?.scrollIntoView({behavior:motion.matches ? "instant" : "smooth"});
    } else if (d.action) actions[d.action](el);
    else if ("toggle" in d) toggle(current < 0 ? queue[0] : current);
    else if ("play" in d) toggle(Number(d.play));
    else if ("video" in d) showVideo(Number(d.video));
    else if ("feature" in d) toggleFeatured(Number(d.feature));
    else if ("dot" in d) goSlide(Number(d.dot));
    else if ("photo" in d) openPhotos(diary, Number(d.photo));
    else if ("look" in d) {
      const it = looks[Number(d.look)];
      openPhotos([it.image,it.detail].filter(Boolean).map((image,i) => ({
        image, caption: it.name, date: i ? "實穿" : "設計"
      })), Number(d.index), true);
    }
  });
  window.addEventListener(local ? "hashchange" : "popstate", () => render());
  window.addEventListener("scroll", updateHeader, {passive:true});
  siteChrome();
  createPlayer();
  render(true);
})();
