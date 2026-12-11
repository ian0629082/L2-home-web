# Ian Wang 個人作品網站

使用 HTML、CSS 與 JavaScript 製作的軟體工程師作品集，展示 4 件專案作品與 10 件課堂實作。網站包含系統偏好主題、響應式導覽、作品分類，以及四件作品的案例頁。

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
| `ai-crm-sales-copilot.html`、`carbon-insight.html`、`realty-valuation.html`、`moodfood-ai.html`、`case-study.css` | 四件專案的案例頁與共用樣式 |
| `photo/`、`IMG_1587.webp` | 網頁使用的作品畫面、縮圖與頭像 |
| `favicon.svg`、`social-preview.png` | 網站圖示與社群分享預覽圖 |
| `analytics.js`、`supabase-config.js` | 訪客與作品點擊統計 |
| `admin.html`、`admin.css`、`admin.js` | 需登入的統計後台 |

## 聯絡與社群連結

聯絡表單會依填寫內容開啟訪客的電子郵件程式，建立寄給 `a0970187258@gmail.com` 的草稿。**訪客仍須在郵件程式中確認並寄出**；若裝置沒有設定郵件程式，可直接使用頁面上的電子郵件連結。

GitHub 圖示連至 [ian0629082](https://github.com/ian0629082)。首頁以軟體工程師、全端工程師與 AI 應用工程師職缺為主要聯絡方向。

## 作品與圖片

作品卡片位於 `index.html` 的 `#tab-project` 與 `#tab-classroom`。四件專案作品都提供案例、Demo 與公開原始碼連結；課堂作品先顯示六件，可展開其餘四件。案例頁的功能與數據依各專案公開 README 撰寫；AI CRM 與 Carbon Insight 的評估數字和限制可從各自的評估文件核對。

作品封面使用適合網頁尺寸的 WebP 插畫；Carbon Insight 案例頁另附其公開儲存庫的實際介面截圖。插畫與系統畫面在案例頁分別標示。新增圖片時，請確認畫面可公開且檔案大小適合網頁載入。

## 主題與訪客統計

未設定主題時，網站會參考裝置的深淺色偏好；訪客手動切換後，偏好保存在瀏覽器 `localStorage`。

網站另在 `localStorage` 保存隨機訪客識別碼，並透過 Supabase 記錄每日訪問與作品 Demo 連結點擊。聯絡表單只會在訪客自己的郵件程式建立草稿，不會把表單內容傳送到本站資料庫。頁尾有簡短說明。

## 統計後台

`analytics.js` 在首頁載入時呼叫 Supabase 的 `record_daily_visit`，訪客點擊作品縮圖或 Demo 連結時呼叫 `record_project_click`。`admin.html` 透過 Supabase Auth 登入，並讀取 `get_analytics_overview` 與 `get_project_click_stats`。這些資料庫函式與存取規則不在此儲存庫中，部署前須確認 Supabase 端已設定權限。

`supabase-config.js` 中的 publishable key 是前端公開金鑰，不能用它取代 Supabase 的資料庫權限控管。若不需要訪客統計，應一併移除首頁的統計程式引用。

## 部署

此網站可由 GitHub Pages 直接部署儲存庫根目錄。確認 GitHub 儲存庫的 **Settings → Pages** 已選擇主分支與根目錄後，推送變更即可更新網站。網站樣式、圖示與統計程式會載入外部 CDN 與 Supabase，需要網路連線。
