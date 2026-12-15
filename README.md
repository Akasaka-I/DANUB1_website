# 歌手個人網站

## 怎麼預覽
直接用瀏覽器打開 `index.html`（雙擊即可）。字型會從 Google Fonts 載入，所以要有網路。

## 怎麼更新內容
**只需要改 `js/data.js`**，裡面每個欄位都有中文註解。
- 圖片放進 `images/` 資料夾，再把路徑（例如 `"images/hero.jpg"`）填進 data.js 對應欄位。
- 欄位留空 `""` 時，網站會顯示灰色斜線的佔位框，提醒還缺哪張圖。
- 新增歌曲、日記、衣服：照著現有的格式在清單裡多加一行。

## 圖片規格建議
| 用途 | 欄位 | 比例／尺寸 |
|---|---|---|
| 首頁主視覺 | `hero.image` | 橫向，寬 2000px 以上 |
| 首頁影片（選填） | `hero.video` | mp4、無聲、10 秒內、5MB 以下 |
| 歌曲封面 | `releases[].cover` | 正方形，1000×1000 |
| 日記照片 | `diary[].image` | 正方形，800×800 |
| 衣服照片 | `wardrobe.items[].image` | 直式 3:4，例如 900×1200 |
| 個人照 | `about.photo` | 直式 3:4 |

圖片上傳前建議先壓縮（例如 squoosh.app），網站會快很多。

## 頁面
- `index.html` 首頁：主視覺、最新作品、Instagram、日記預覽
- `music.html` 音樂：Spotify 播放器＋作品列表
- `video.html` 影片：YouTube（點擊才載入）
- `diary.html` 日記：拍立得照片牆，點擊放大
- `wardrobe.html` 衣櫃：自己設計的衣服，只送不賣
- `about.html` 關於：介紹、聯絡方式、演出資訊

## 上線（免費）
把整個資料夾拖到 https://app.netlify.com/drop 即可取得網址；或放到 GitHub Pages。之後可以綁定自己的網域。
