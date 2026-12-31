# DANUB1

這份靜態網站可直接開啟 `index.html`，不需要安裝套件或建置。網站會先用系統字型顯示，有網路時再載入 Google Fonts。

## 試用這一版

1. 首頁「Spotify 聆聽」直達〈丁達爾效應〉。Music 列出三首個人作品與一首合作曲，每首都有 Spotify、Apple Music、YouTube 連結。頁尾可前往歌手的 Instagram 與串流藝人頁。
2. 點任一張拍立得放大，再點照片或「翻面」看背面。左右滑動、方向鍵或下方箭頭都能換張，Esc 可關閉。
3. 影像頁會自動列出設有 YouTube ID 的歌曲。網站上按播放會開啟嵌入式影片，也可選「在 YouTube 開啟」。直接雙擊本機檔案時會在新分頁前往 YouTube。
4. 衣櫃有平拍和實穿兩張圖，可放大查看。

## 換成正式內容

目前使用提供的簽名 Logo、三張單曲封面與平台連結。〈想起妳〉未附封面，暫用歌名及署名排版。幕後及衣櫃為示範內容。原始文件與高解析度素材留在本機的 `danub1 web/`，該資料夾已由 Git 忽略。網站使用 `images/` 內的副本。

主要內容集中在 [js/data.js](js/data.js)。照片放進 `images/`，音檔放進 `audio/`。路徑使用相對位置，例如 `images/hero.jpg`。將網站放在 GitHub Pages 子目錄時，請保留這種寫法。

| 想更新的內容 | 設定方式 |
| --- | --- |
| 藝名與首頁 | 改 `nameEn`、`name`、`tagline`。橫向主圖放 `hero.image`，以 `hero.position` 控制直式畫面取景。可另外設定靜音 MP4 背景 `hero.video`。 |
| 開場動畫 | 影片為 `media/intro.mp4`，最後一格為 `media/intro-end.jpg`（無法自動播放時顯示）。更換影片時，若 welcome to my world 的位置不同，請調整 `css/style.css` 的 `.intro-stage a`。 |
| 專輯與試聽 | `releases` 會依序出現在首頁可滑動的精選區，第一筆為主打。點封面會播放 `youtubeId` 的 MV 並當作背景（直接開啟本機檔案時會改開 YouTube）。`credit` 填合作署名，`cover` 放正方形封面，`spotify` 與 `apple` 填歌曲網址。若有可公開的試聽檔，填入 `audio` 就會啟用跨頁播放器。沒有音檔時會使用平台連結。 |
| 影片 | 在每首歌的 `youtubeId` 填入 11 碼影片 ID。演出等其他影片可另外放在 `videos`，避免重複填入同一首歌。 |
| 幕後 | 將最新一筆放在 `diary` 最前面。照片採正方形取景，`note` 為背面短文，留空即不翻面。 |
| 衣櫃 | `wardrobe.items` 的 `image` 為平拍，`detail` 為選填的實穿照，兩者建議使用直式 3:4。 |
| 關於與聯絡 | 填寫 `about`、`email`、`instagram` 和 `socials`。Spotify 藝人網址填在 `spotifyArtist`。沒有的項目留空。 |
| 演出 | 按時間順序填寫 `shows`，過期後移除。沒有演出時設為 `[]`。 |

清空圖片或影片清單後，對應的空白頁面會從導覽隱藏。換完範例內容後把 `demo` 改為 `false`，這個設定只會關閉頁尾的示範聲明。

## 公開前

- 六個 HTML 各自有靜態標題、摘要、分享圖片與無 JavaScript 時的簡介。更換正式作品、藝名或網域時，同步更新這些資料。分享圖片網址目前以 [GitHub Pages 網址](https://akasaka-i.github.io/DANUB1_website/) 為準。
- 檢查音檔、照片、文字及聯絡資訊是否適合公開。移除不需要發布的示範素材。
- `js/main.js` 負責頁面、導覽、播放器與相簿。`js/visualizer.js` 繪製海景。`css/style.css` 開頭的變數控制紙張、墨色、橙色與字型。
- 用原本的 GitHub Pages 流程發布靜態檔，保留 `.nojekyll`。直接開啟本機檔案用網址片段切頁，網站上則保留原來六個 HTML 網址。
