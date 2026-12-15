/* 主要內容都在這裡。路徑從網站根目錄算起，素材請放在 images/ 和 audio/。
   目前是概念版。換成自己的照片、音樂和文字後再將 demo 設為 false。
   留空的社群、演出、串流、影片會自動隱藏。作品與日記請把最新的放最前面。 */
window.SITE = {
  nameEn: "DANUB1",
  name: "",
  demo: true,
  tagline: "把海浪和深夜的車聲，寫進歌裡。",
  hero: {
    image: "images/dusk.jpg",
    video: "", // 選填，靜音 mp4。image 會當作封面
    position: "73% center", // 直式螢幕照片的取景中心
  },
  instagram: { handle: "", url: "" },
  spotifyArtist: "", // Spotify 藝人頁網址或 22 碼 ID
  socials: { youtube: "", apple: "", streetvoice: "", tiktok: "", facebook: "" },
  email: "",
  about: {
    photo: "images/mic.jpg",
    short: "喜歡把一段路，寫成一首歌。",
    long: [
      "有些聲音回到家還聽得見。比如退潮時石頭彼此碰撞的聲音，還有下雨的晚上，雨刷在車窗上來回的節拍。",
      "這裡收著兩段這樣的旋律，也放了一些沿途的照片。點開拍立得，背面還有幾句那天想說的話。",
    ],
  },
  // audio 填入可播放的音檔。若只有串流連結，留空 audio，改填對應平台網址。
  releases: [
    {
      title: "潮汐", en: "Tide", type: "Demo", date: "2026.11",
      cover: "images/tide.jpg", audio: "audio/tide-demo.wav",
      note: "一段電鋼琴，和一波又一波靠岸的低音。寫給那些在海邊站了很久，還捨不得回家的人。",
      spotify: "", apple: "", youtube: "",
    },
    {
      title: "車窗", en: "Window", type: "Demo", date: "2026.06",
      cover: "images/window.jpg", audio: "audio/window-demo.wav",
      note: "紅燈亮起，雨點把街景打散。戴上耳機，聽一段坐在後座的夜路。",
      spotify: "", apple: "", youtube: "",
    },
  ],
  // 有正式 MV 時，替換成 { title: "歌名", date: "2026.12", youtubeId: "影片的 11 碼 ID" }。
  // visualizer 使用指定曲目的音訊繪製動態海景，track 為歌曲名稱。
  videos: [
    { title: "潮汐 Tide", type: "Visualizer", date: "2026.11", image: "images/coast.jpg", track: "潮汐", visualizer: true },
  ],
  diaryIntro: "沒有濾鏡的日常、後台和路上。",
  // note 是拍立得背面的手寫文字
  diary: [
    { image: "images/stage.jpg", caption: "上台前一分鐘", date: "2026.10.03", note: "燈暗下來的時候，聽見前排有人在哼第一句。\n突然就不緊張了。" },
    { image: "images/studio.jpg", caption: "錄音室凌晨三點", date: "2026.09.18", note: "最後留下來的，反而是第一遍彈錯的那個和弦。" },
    { image: "images/gulls.jpg", caption: "往南飛", date: "2026.08.27", note: "快門按慢了半拍。\n還好，牠們也飛得很慢。" },
    { image: "images/coast.jpg", caption: "再繞一點路", date: "2026.08.02", note: "今天不走隧道，讓太陽陪我們多開二十分鐘。" },
    { image: "images/guitar.jpg", caption: "下午四點的光", date: "2026.07.14", note: "想記下百葉窗把影子印在琴身上的樣子。" },
    { image: "images/window.jpg", caption: "雨天的回程", date: "2026.06.30", note: "把雨刷調到最慢，剛好是這首歌的速度。" },
  ],
  wardrobe: {
    intro: "自己畫，自己穿，也想留一件給一直在聽歌的人。",
    howTo: "下一次贈送的時間和方式，會寫在這裡。",
    items: [
      {
        name: "落日褪色", en: "Afterglow", image: "images/shirt.jpg", detail: "images/look.jpg",
        note: "把〈潮汐〉裡最後一點夕陽留在背上。想讓橘紅色的墨隨著每一次洗滌慢慢變淡，像一張放了很久的相片。",
        material: "水洗炭黑棉質短袖 · 單色網印",
      },
    ],
  },
  // 範例 { date: "2027.01.20", venue: "場地", city: "台北", link: "https://..." }
  shows: [],
};
