# Peta Peluang · 家鄉商機地圖

One-Forty 返鄉創業探索原型。網頁支援手機與電腦，預設印尼文，可切換繁體中文。

## 試用

開啟 GitHub Pages 網址即可使用。傳連結給學生後，請他自由逛地圖。用訊息詢問他在家鄉附近發現了什麼市場資源，以及想再查什麼。

## 更新資料

校友用原本的通訊工具回報，團隊確認資訊後修改 `content.js`。案例的經營地點未確認時可省略 `point`，故事仍會出現在清單。地點只確認到行政區時，以區域代表座標標記，保留 `area: true`。資源卡需有類型、可查證的來源連結和可從資源了解的問題。公開故事保留原始報導連結，初次試用使用匿名的紅皮芒果訪談摘要。

目前案例與資源集中在爪哇，其他地方可以搜尋，但可能尚無收錄。附近採 120 公里的直線距離，實際可達性仍取決於交通。

## 地圖資料

- 印尼群島線條來自 [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/)。
- 地名索引來自 [GeoNames Indonesia](https://download.geonames.org/export/dump/) 並依 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。
- 放大後的底圖由 [CARTO](https://carto.com/attributions) 提供，資料是 [OpenStreetMap](https://www.openstreetmap.org/copyright)。
- 地圖操作使用 vendored Leaflet 1.9.4，授權見 `vendor/LEAFLET-LICENSE`。

要在本機開發，可從本目錄執行 `python3 -m http.server 8000` 後開啟 `http://localhost:8000`。
- 資源卡的椰子水攤車示意插圖來自 One-Forty 圖庫。

## 參考訪談與田調

- One-Forty 的《歸國移工故事》與返鄉同學會報導補入 Vivi、Ainy、Wati 與 Athin。Nanik 的故事可對照 One-Forty 官網及 One-Forty 在《關鍵評論網》的專訪。
- Elhana 的 2026 田調用於找到 Mandala 與 Darwinah 的線索。公開頁面的鳥店、Kenanga 教育之家與地方禮盒生意，以公開報導或機構資料為來源。仍在規劃的 Indramayu 工作坊未列為可使用資源。
- Facebook 粉專的貼文無法從公開來源核讀，這次沒有採用無法查證的貼文摘要。
- 個別案例可以透過網址片段直接開啟，例如 `#darwinah`。
