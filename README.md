# Ian Wang 個人作品網站

使用 HTML、CSS 與 JavaScript 製作的個人作品集，展示全端開發、AI 應用及資料分析作品。網站包含深淺色主題、響應式導覽、作品分類與課堂作品分頁。

線上網站：[ian0629082.github.io/L2-home-web](https://ian0629082.github.io/L2-home-web/)

## 本機預覽

在專案根目錄執行：

```bash
python -m http.server 3000
```

接著開啟 `http://localhost:3000/`。首頁、樣式及作品圖片可直接以靜態伺服器預覽；訪客統計與後台功能需要連線至已設定的 Supabase 專案。

## 主要檔案

| 路徑 | 用途 |
| --- | --- |
| `index.html`、`style.css`、`script.js` | 首頁結構、樣式與互動 |
| `photo/*.webp`、`IMG_1587.webp` | 網頁使用的作品縮圖與頭像 |
| `analytics.js`、`supabase-config.js` | 訪客與作品點擊統計 |
| `admin.html`、`admin.css`、`admin.js` | 需登入的統計後台 |
| `daily_log.md`、`work_log_process.md` | 開發紀錄與流程 |

## 聯絡與社群連結

聯絡表單會依填寫內容開啟訪客的電子郵件程式，建立寄給 `a0970187258@gmail.com` 的草稿。**訪客仍須在郵件程式中確認並寄出**；若裝置沒有設定郵件程式，可直接使用頁面上的電子郵件連結。

GitHub 圖示連至 [ian0629082](https://github.com/ian0629082)。目前沒有提供 LinkedIn 個人頁網址，因此頁面沒有放置 LinkedIn 連結；取得正確網址後再加入。

## 作品與圖片

作品卡片位於 `index.html` 的 `#tab-project` 與 `#tab-classroom`。每張卡片包含外部作品網址、縮圖、標題、說明、使用技術及供統計使用的 `data-project-id`。修改作品時，請一併檢查這些資訊。

網頁引用已縮小的 WebP 圖片。原始 JPG、PNG 仍保留在專案中，供日後重新裁切或輸出；新增作品縮圖時，建議先產生適合網頁尺寸的 WebP 再引用。

## 統計後台

`analytics.js` 在首頁載入時呼叫 Supabase 的 `record_daily_visit`，訪客點擊作品縮圖時呼叫 `record_project_click`。`admin.html` 透過 Supabase Auth 登入，並讀取 `get_analytics_overview` 與 `get_project_click_stats`。這些資料庫函式與存取規則不在此儲存庫中，部署前須確認 Supabase 端已設定權限。

`supabase-config.js` 中的 publishable key 是前端公開金鑰，不能用它取代 Supabase 的資料庫權限控管。若不需要訪客統計，應一併移除首頁的統計程式引用。

## 部署

此網站可由 GitHub Pages 直接部署儲存庫根目錄。確認 GitHub 儲存庫的 **Settings → Pages** 已選擇主分支與根目錄後，推送變更即可更新網站。網站樣式、圖示與統計程式會載入外部 CDN 與 Supabase，需要網路連線。
