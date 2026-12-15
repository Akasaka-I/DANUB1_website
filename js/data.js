/* =========================================================
   網站內容設定檔 —— 之後要更新網站，基本上只需要改這個檔案
   ---------------------------------------------------------
   ‧ 圖片請放進 images/ 資料夾，再把路徑填進來，例如 "images/hero.jpg"
   ‧ 欄位留空 ""，網站會自動顯示灰色斜線的「佔位框」，提醒還缺什麼
   ‧ 文字裡如果要用雙引號 "，請改用「」
   ========================================================= */
window.SITE = {
  /* ---------- 基本資料 ---------- */
  name: "藝名",                    // 中文藝名
  nameEn: "ARTIST NAME",           // 英文藝名（首頁大字、左上角 Logo）
  tagline: "在這裡放一句代表你的話",  // 首頁大字下方的一句話

  /* ---------- 首頁主視覺 ---------- */
  hero: {
    image: "",   // 橫向照片，寬 2000px 以上，例如 "images/hero.jpg"
    video: "",   // （選填）短影片 mp4，10 秒內、無聲，例如 "images/hero.mp4"
  },

  /* ---------- 音樂與社群 ---------- */
  // 直接貼上 Spotify 藝人頁網址，音樂頁會自動出現播放器
  spotifyArtist: "",               // 例：https://open.spotify.com/artist/xxxxxxxxxxxxxxxxxxxxxx

  instagram: {
    handle: "yourname",            // IG 帳號（不含 @）
    url: "https://www.instagram.com/",
  },
  socials: {                       // 有的才填，沒有就留空，網站會自動隱藏
    youtube: "",
    tiktok: "",
    facebook: "",
    streetvoice: "",
    apple: "",                     // Apple Music 藝人頁
  },
  email: "",                       // 合作邀約信箱

  /* ---------- 關於 ---------- */
  about: {
    photo: "",                     // 直式個人照（3:4），例如 "images/about.jpg"
    short: "一段 50 字以內的短介紹：你是誰、唱什麼樣的歌。",
    long: [
      "這裡放完整介紹的第一段。可以寫你從什麼時候開始唱歌、受到哪些音樂人影響。",
      "第二段可以寫你的音樂風格、創作理念，或是最近正在做的事情。",
      "最後一段可以寫想對聽眾說的話。",
    ],
  },

  /* ---------- 音樂作品（最新的放最上面）---------- */
  releases: [
    { title: "歌名一", type: "single", date: "2026.11", cover: "", spotify: "", apple: "", youtube: "" },
    { title: "歌名二", type: "single", date: "2026.06", cover: "", spotify: "", apple: "", youtube: "" },
    { title: "歌名三", type: "cover",  date: "2026.02", cover: "", spotify: "", apple: "", youtube: "" },
  ],

  /* ---------- 影片 ----------
     youtubeId = YouTube 網址 watch?v= 後面那串，例如 https://www.youtube.com/watch?v=abc123XYZ 就填 "abc123XYZ" */
  videos: [
    { title: "影片標題一（MV）", date: "2026.11", youtubeId: "" },
    { title: "影片標題二（Live）", date: "2026.08", youtubeId: "" },
  ],

  /* ---------- 日記（拍立得照片牆）---------- */
  diaryIntro: "沒有濾鏡的日常、後台和路上。",
  diary: [
    { image: "", caption: "第一次站上舞台的那天", date: "2026.10.03" },
    { image: "", caption: "錄音室凌晨三點", date: "2026.09.18" },
    { image: "", caption: "新歌的第一句", date: "2026.08.27" },
    { image: "", caption: "排練完的晚餐", date: "2026.08.02" },
    { image: "", caption: "路上看到的光", date: "2026.07.14" },
    { image: "", caption: "後台", date: "2026.06.30" },
    { image: "", caption: "和樂手們", date: "2026.06.11" },
    { image: "", caption: "夏天", date: "2026.05.20" },
  ],

  /* ---------- 衣櫃（自己設計的衣服，只送不賣）---------- */
  wardrobe: {
    intro: "我自己設計的衣服。它們不賣，只送給一路支持我的人。",
    howTo: "有活動或抽獎時會在 Instagram 公布，追蹤我就不會錯過。",
    items: [
      { name: "作品名稱 01", note: "材質／設計理念一句話", image: "" },
      { name: "作品名稱 02", note: "材質／設計理念一句話", image: "" },
      { name: "作品名稱 03", note: "材質／設計理念一句話", image: "" },
    ],
  },

  /* ---------- 演出（沒有就留空 []，網站會自動隱藏）----------
     範例：{ date: "2027.01.20", venue: "Legacy Taipei", city: "台北", link: "https://..." } */
  shows: [],
};
