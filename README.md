# Peta Peluang · 家鄉商機地圖

One-Forty 返鄉創業探索原型。網頁支援手機與電腦，預設印尼文，可切換繁體中文。

## 試用

開啟 GitHub Pages 網址即可使用。傳連結給學生後，請他自由逛地圖。用訊息詢問他在家鄉附近發現了什麼市場資源，以及想再查什麼。

## 更新資料

校友用原本的通訊工具回報，團隊在共編表更新資料與審核狀態。要上圖時，從「地圖內容」分頁下載 CSV，打開 [內容發佈工具](https://peipeiyang.com/peta-peluang/editorial.html) 匯出審核完成的資料，再替換 `content.js`。案例的經營地點未確認時可省略 `point`，故事仍會出現在清單。地點只確認到行政區時，以區域代表座標標記，保留 `area: true`。資源卡需有類型、可查證的來源連結和可從資源了解的問題。公開故事保留原始報導連結，初次試用使用匿名的紅皮芒果訪談摘要。

目前案例與資源集中在爪哇，其他地方可以搜尋，但可能尚無收錄。附近採 120 公里的直線距離，實際可達性仍取決於交通。

## 地圖資料

- 海岸線、行政邊界、水系、主要道路和地名來自 [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) 的 1:10m 向量資料。網站一併部署簡化資料，適合區域探索。
- 地名索引來自 [GeoNames Indonesia](https://download.geonames.org/export/dump/) 並依 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。
- 地圖操作使用 vendored Leaflet 1.9.4，授權見 `vendor/LEAFLET-LICENSE`。

要在本機開發，可從本目錄執行 `python3 -m http.server 8000` 後開啟 `http://localhost:8000`。
- 資源卡的椰子水攤車示意插圖來自 One-Forty 圖庫。

## 參考訪談與田調

- One-Forty 的《歸國移工故事》與返鄉同學會報導補入 Vivi、Ainy、Wati 與 Athin。Nanik 的故事可對照 One-Forty 官網及 One-Forty 在《關鍵評論網》的專訪。
- Elhana 的 2026 田調用於找到 Mandala 與 Darwinah 的線索。公開頁面的鳥店、Kenanga 教育之家與地方禮盒生意，以公開報導或機構資料為來源。仍在規劃的 Indramayu 工作坊未列為可使用資源。
- Facebook 粉專的貼文無法從公開來源核讀，這次沒有採用無法查證的貼文摘要。
- 個別案例可以透過網址片段直接開啟，例如 `#darwinah`。

## 設計參考與試用

- 介面參考 One-Forty 的 app：白底、少量品牌黃、使用原圖庫。地圖參考 [Felt 的底圖層級](https://felt.com/learn/get-started/style-your-map) 與 [Atlas of Design](https://atlasofdesign.org/seven) 的地名與版面呈現。
- 團隊試用流程、印尼文訊息與判讀方式見 [兩週試用計畫](TESTING.md)。

## Indramayu 夥伴展示

全印尼都可以搜尋和探索。搜尋 Indramayu 或按地圖上的入口會打開縣級示範。行政區界線採用 geoBoundaries gbOpen ADM2（BPS、WFP、OCHA ROAP，CC BY 4.0）。六張市場卡採來源日期與區域標記，未知的營業時間與客群待夥伴補充；第二站是可比較的附近市場，出發前請各自確認開放與交通。Karangsong 實拍取自 Pexels，其餘市場連到原來源。展示專用實拍與市場搭配目前維護於 `market-details.js`。共編表中的同 ID 公開資料可覆蓋對應的標題、區域、內容或來源。

## 地方日常

Indramayu 入口可以自由翻讀短故事，用來源和日期區分報導中的觀察與現況。設計參考 [Queering the Map](https://makewithmaplibre.com/products/queering-the-map/) 的地點與小故事、[NYC Neighborhood Stories](https://www.nyc.gov/assets/records/pdf/2026-07-17_Neighborhood_Stories_Platform_Launch_Media_Release.pdf) 的居民視角，以及 [ArcGIS StoryMaps](https://www.esri.com/arcgis-blog/products/arcgis-storymaps/mapping/maps-for-storytelling) 的自由探索模式。故事摘要與來源在 `local-stories.js`。

## 人口密度圖層

人口密度採 [WorldPop Indonesia 2020 Population Density](https://hub.worldpop.org/geodata/summary?id=39709)，約 1 公里格網，單位為人／平方公里。WorldPop 與 CIESIN（DOI: 10.5258/SOTON/WP00674），[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。網站按 Indramayu 縣界裁切，只保留縣內有效格網的中心和估計值。圖層表示 2020 年估計的居住人口分布。
