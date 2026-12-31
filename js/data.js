/* 主要內容都在這裡。路徑從網站根目錄算起，素材請放在 images/ 和 audio/。
   幕後（diary）與衣櫃仍為示範素材，替換後可將 demo 設為 false。
   留空的社群、演出、串流、影片會自動隱藏。作品與幕後請把最新的放最前面。 */
window.SITE = {
  nameEn: "DANUB1",
  name: "",
  logo: "images/danub1-logo.png",
  demo: true,
  tagline: "",
  hero: {
    image: "images/index_backwall.jpg",
    video: "", // 選填，靜音 mp4。image 會當作封面
    position: "50% 62%", // 照片取景中心（左右、上下），數字越大越往右／下
  },
  instagram: { handle: "danub1_1004", url: "https://www.instagram.com/danub1_1004/" },
  spotifyArtist: "https://open.spotify.com/artist/6E85PZvKltcKWS7XkH72L1",
  socials: { youtube: "", apple: "https://music.apple.com/tw/artist/danub1/6777970404", streetvoice: "", tiktok: "", facebook: "" },
  email: "",
  about: {
    photo: "",
    short: "從〈I CAN〉到〈丁達爾效應〉",
    long: [
      "Danub1 與 Amiro 合作了〈I CAN〉和〈I CAN Remix〉，也在 YoungHenry 的〈想起妳〉中獻聲。",
    ],
  },
  // 首頁精選會依序列出全部歌曲，可左右滑動。點封面會播放 youtubeId 的 MV。第一首也是首頁大圖的主打。
  // audio 可填入本機試聽檔，沒有音檔時直接連到串流平台。
  // youtubeId 是 youtu.be/ 後面的 11 碼。音樂頁與影像頁共用這組資料。
  releases: [
    {
      title: "丁達爾效應", type: "Single", credit: "Danub1",
      cover: "images/tyndall.jpg", audio: "",
      spotify: "https://open.spotify.com/track/60rvjNaLTisz1gY4nRgQaT",
      apple: "https://music.apple.com/tw/album/%E4%B8%81%E9%81%94%E7%88%BE%E6%95%88%E6%87%89/6818034291?i=6818034306",
      youtubeId: "HY4nQ0eGIEE",
    },
    {
      title: "I CAN Remix", type: "Remix", credit: "Danub1 feat. Amiro",
      cover: "images/i-can-remix.jpg", audio: "",
      spotify: "https://open.spotify.com/track/5rV3jG2jTtOV2PJkAoDi54",
      apple: "https://music.apple.com/tw/album/i-can-feat-amiro-remix/6788734857?i=6788735162",
      youtubeId: "jKu0n3Zr_QU",
    },
    {
      title: "I CAN", type: "Single", credit: "Danub1 feat. Amiro",
      cover: "images/i-can.jpg", audio: "",
      spotify: "https://open.spotify.com/track/69Js3TGpDXNbG0PDiOSTWj",
      apple: "https://music.apple.com/tw/album/i-can-feat-amiro/6777970206?i=6777970409",
      youtubeId: "4J4JJy3Lva0",
    },
    {
      title: "想起妳", type: "Collaboration", credit: "YoungHenry feat. Danub1",
      cover: "", audio: "",
      spotify: "https://open.spotify.com/track/5ONCVVFkUPswinkXwlCdFg",
      apple: "https://music.apple.com/tw/album/%E6%83%B3%E8%B5%B7%E5%A6%B3-feat-danub1/6836520951?i=6836521242",
      youtubeId: "3En8RLjYn-k",
    },
  ],
  // 除了以上歌曲，這裡可再放現場演出等其他影片。
  videos: [],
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
        note: "把海邊最後一點夕陽留在背上。想讓橘紅色的墨隨著每一次洗滌慢慢變淡，像一張放了很久的相片。",
        material: "水洗炭黑棉質短袖 · 單色網印",
      },
    ],
  },
  // 範例 { date: "2027.01.20", venue: "場地", city: "台北", link: "https://..." }
  shows: [],
};
