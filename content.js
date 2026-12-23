window.skills = {
  all:['Semua','全部'], food:['Memasak','料理'], grow:['Bercocok tanam','種植'],
  sew:['Menjahit','縫紉'], retail:['Berjualan','零售']
};
window.entries = [
  {id:'warti',kind:'case',loc:'Indramayu, Jawa Barat',point:[-6.33,108.32],zoom:10,skills:['sew','food','retail'],
    title:['Dari gorengan ke usaha pakaian','從賣炸物到服飾生意'],
    body:['Warti ingin membuka usaha pakaian. Ia mulai dengan berjualan gorengan bermodal kecil untuk mengumpulkan dana dan kemudian kembali ke usaha pakaian.','Warti 想做服飾生意。她先用小額資金賣炸物存錢，再回到服飾生意。'],
    source:'https://n.yam.com/Article/20230524685650',placeSource:'https://crossing.cw.com.tw/article/12655',area:true},
  {id:'rina',kind:'case',loc:'Ngawi, Jawa Timur',point:[-7.43,111.44],zoom:10,skills:['retail'],
    title:['Warung kelontong di Ngawi','Ngawi 的返鄉雜貨小店'],
    body:['Setelah bekerja di Taiwan, Rina pulang untuk membuka warung kecil yang selama ini ia inginkan. Ia memulai dengan toko kelontong dan ingin mengembangkannya bertahap.','在台灣工作一段時間後，Rina 回到家鄉開了一直想做的小店。她從雜貨店起步，希望逐步擴大經營。'],
    source:'https://www.cw.com.tw/article/5118551',area:true},
  {id:'mango',kind:'case',loc:'Indonesia',skills:['grow'],
    title:['Mencoba menanam mangga berkulit merah','試種紅皮芒果'],
    body:['Seorang alumni belajar menanam mangga di Taiwan. Setelah pulang, ia melihat bahwa mangga berkulit merah jarang dijumpai di daerahnya dan memilih mencoba varietas tersebut.','一位校友在台灣學過種芒果。返鄉後發現當地少見紅皮芒果，於是選擇試種這個品種。'],
    note:['Wawancara One-Forty · Lokasi usaha belum dipastikan','One-Forty 訪談摘要・經營地點待確認']},
  {id:'sukaseneng',kind:'resource',loc:'Compreng, Subang',point:[-6.46,107.90],zoom:12,skills:['grow','food','retail'],
    title:['Pasar Rakyat Sukaseneng','Sukaseneng 傳統市場'],
    body:['Cari tahu buah atau bahan makanan apa yang dijual pedagang, dan bandingkan cara mereka menjualnya.','可以了解攤商販售哪些水果或食材，並比較不同攤位的販售方式。'],
    source:'https://www.tiradar.id/ragam/pasar-rakyat-sukaseneng-compreng-resmi-dibuka-menjelang-idul-fitri/',area:true},
  {id:'beran',kind:'resource',loc:'Beran, Ngawi',point:[-7.41,111.43],zoom:12,skills:['grow','food','retail'],
    title:['Pasar Beran','Beran 市場'],
    body:['Amati produk sehari-hari dan harga di pasar. Periksa informasi penataan pasar dan lokasi sementara sebelum berkunjung.','可以觀察日常商品和定價。到訪前可先查市場整修及臨時攤位位置。'],
    source:'https://setda.ngawikab.go.id/sosialisasi-penataan-pedagang-pasar-beran/',area:true},
  {id:'kramat',kind:'resource',loc:'Kramat Jati, Jakarta Timur',point:[-6.29,106.87],zoom:12,skills:['grow','food','retail'],
    title:['Pasar Induk Kramat Jati','Kramat Jati 批發市場'],
    body:['Bandingkan jenis buah, sayur, dan harga grosir sebelum menghitung biaya bahan untuk usaha makanan.','規劃餐飲生意前，可以比較蔬果品項和批發價格，估算原料成本。'],
    source:'https://www.beritajakarta.id/read/82470/dinas-kpkp-rutin-awasi-komoditas-buah-dan-sayur-di-pasar-kramat-jati',area:true}
];

Object.assign(entries.find(entry=>entry.id==='warti'), {
  art:'dress', subject:'Warti', published:'2023',
  body:['Warti dan suaminya sudah punya keterampilan membuat pakaian. Ia ingin kembali ke usaha itu, lalu berjualan gorengan dengan modal kecil untuk mengumpulkan dana.','Warti 和丈夫原本就會做衣服。為了籌錢重啟服飾生意，她先從成本較低的炸物做起。'],
  steps:['Liputan 2023 mencatat usaha pakaian pesanannya berkembang hingga memiliki 18 pekerja saat kunjungan.','2023 年報導記載，重啟後的訂製服生意在受訪時已雇用 18 人。'],
  source:'https://www.seinsights.asia/article/9226'
});
Object.assign(entries.find(entry=>entry.id==='rina'), {
  art:'market-cart', subject:'Rina', published:'2020',
  source:'https://crossing.cw.com.tw/article/13766'
});
Object.assign(entries.find(entry=>entry.id==='mango'), {art:'guide'});

skills.service=['Jasa','服務'];
skills.learn=['Belajar usaha','創業學習'];

entries.push(
  {id:'vivi',kind:'case',loc:'Lampung',point:[-4.93,105.02],zoom:8,level:'province',
    skills:['retail'],art:'dress',subject:'Vivi',published:'2023',
    title:['Vivi membuka toko pakaian di Lampung','Vivi 在楠榜開了一間服飾店'],
    body:['Vivi suka memilih dan membeli pakaian. Ketika masih bekerja di Taiwan, ia sudah ingin membuka toko pakaian setelah pulang.','Vivi 喜歡挑選和購買衣服，還在台灣工作時，就把開服飾店當成返鄉目標。'],
    steps:['Ia belajar dasar usaha di kelas One-Forty. Setelah pulang, ia meminjam modal dari bank untuk membeli stok pakaian. Saat diwawancarai, pinjamannya sudah lunas.','她在 One-Forty 學經營，返鄉後用銀行借款進貨，受訪時已還清借款。'],
    source:'https://crossing.cw.com.tw/article/17368',area:true},
  {id:'ainy',kind:'case',loc:'Wonosobo, Jawa Tengah',point:[-7.36,109.90],zoom:10,
    skills:['retail','service'],art:'stationery',subject:'Ainy & Riyan',published:'2021',
    title:['Toko alat tulis dengan jasa desain','Ainy 與 Riyan 的文具店也接設計訂單'],
    body:['Ainy membantu Riyan menyiapkan persediaan alat tulis dan bahan dari Taiwan. Di kelas usaha, ia belajar menentukan pembeli yang ingin dilayani dan memikirkan alasan mereka kembali.','Ainy 在台灣時就匯款協助 Riyan 採買文具和材料。她也把創業課學到的客群與回購觀念用在討論店務上。'],
    steps:['Selain menjual alat tulis, toko keluarga ini menawarkan desain untuk mug, pakaian, dan papan nama. Adik Riyan ikut menangani pesanan desain.','這間家庭經營的文具店也接杯子、衣服和名牌等設計訂單，由 Riyan 的弟弟協助設計。'],
    source:'https://crossing.cw.com.tw/article/15657',area:true},
  {id:'nanik',kind:'case',loc:'Jawa Tengah',point:[-7.16,110.14],zoom:8,level:'province',
    skills:['food','retail'],art:'fried-food',subject:'Nanik',published:'2017',
    title:['Nanik mencoba es buah, lalu ayam goreng','Nanik 從水果冰做到炸雞'],
    body:['Nanik ingin punya usaha sambil tetap dekat dengan anak-anak. Suaminya melihat masih sedikit penjual es buah di sekitar rumah, jadi mereka belajar membuat es buah dan mencobanya berulang kali.','Nanik 想在家鄉做生意，也能照顧孩子。丈夫發現附近少有人賣水果冰，兩人便上網找做法，反覆試做。'],
    steps:['Ketika hasil penjualan es buah belum cukup untuk kebutuhan keluarga, Nanik mencoba ayam goreng. Ia belajar dari internet dan menguji resep sebelum menjualnya.','賣水果冰的收入仍不足以支應家庭開銷時，她改試炸雞，從網路學做法，反覆調整口味。'],
    source:'https://www.thenewslens.com/article/60123',extraSource:'https://events.one-forty.org/donate-migrant-education',area:true},
  {id:'wati',kind:'case',loc:'Pulau Jawa',skills:['food','service','retail'],
    art:'coconut',subject:'Wati',published:'2021',
    title:['Dari jasa cuci ke es kelapa','Wati 開洗衣店，也賣冰椰子水'],
    body:['Saat sulit menemukan pekerjaan yang cocok setelah pulang, Wati memutuskan membuka jasa cuci sendiri. Ia memakai tabungan dari Taiwan untuk membeli mesin cuci.','Wati 回鄉後一時找不到合適的工作，決定用在台灣的存款買洗衣機，自己開洗衣店。'],
    steps:['Ia menawarkan layanan cuci, jemur, setrika dan lipat. Ia juga membeli kelapa langsung dari penanam setempat untuk dijual sebagai minuman dingin.','她提供洗、曬、燙、摺等服務，也直接向在地種植者買椰子，另外販售冰椰子水。'],
    note:['Lokasi toko belum disebutkan dalam liputan.','公開訪談未寫明店家所在村鎮或縣。'],
    source:'https://crossing.cw.com.tw/article/15430'},
  {id:'athin',kind:'case',loc:'Sekitar Indramayu, Jawa Barat',point:[-6.33,108.32],zoom:10,
    skills:['retail'],art:'dress',subject:'Athin',published:'2019',
    title:['Athin memakai ruang depan rumah untuk berjualan','Athin 把住家的前間用來賣衣服'],
    body:['Athin pernah ikut kelas usaha One-Forty. Setelah enam tahun bekerja di Taiwan, ia memakai tabungan untuk membangun rumah dan menjalankan toko pakaian dari bagian depannya.','Athin 參加過 One-Forty 創業課。在台灣工作六年後，她用積蓄蓋房，在住家的前間經營服飾店。'],
    source:'https://crossing.cw.com.tw/article/12655',area:true},
  {id:'mandala',kind:'case',loc:'Compreng, Subang',point:[-6.46,107.90],zoom:11,
    skills:['retail','learn'],art:'guide',subject:'Mandala',published:'2019',
    title:['Dari gambar rencana ke toko burung','Mandala 把創業課畫的鳥店開了出來'],
    body:['Mandala memelihara burung sebagai hobi. Ketika tetangga melihat burung-burungnya dan tertarik, ia mulai melihat peluang untuk membuka toko.','Mandala 原本把養鳥當興趣。鄰居經過看見後也感興趣，他才發現這或許能做成一門生意。'],
    steps:['Ia mulai dengan lima ekor burung di toko kecil. Ia membedakan usahanya dengan memberi pelanggan pilihan menukar burung setelah pembelian.','他先用五隻鳥開了一家小店，再用售後服務做出區別，例如讓顧客購買後還能回店更換。'],
    note:['Penanda menunjukkan wilayah tempat Mandala diliput di Compreng.','亮點標示報導中 Mandala 所在的 Compreng 區域。'],
    source:'https://www.thenewslens.com/article/128243/',placeSource:'https://www.seinsights.asia/article/9226',area:true},
  {id:'darwinah',kind:'case',loc:'Kenanga, Sindang, Indramayu',point:[-6.36,108.31],zoom:12,
    skills:['food','retail','learn'],art:'fried-food',subject:'Darwinah',published:'2025',
    title:['Darwinah menjual produk kampung dalam satu paket','Darwinah 把家鄉產品做成節慶禮盒'],
    body:['Darwinah ingin membantu usaha kecil di sekitar Indramayu menjual produk khas mereka. Ia mulai menghimpun makanan lokal dan memasarkannya sebagai bingkisan Lebaran.','Darwinah 想幫 Indramayu 的小商家多一個銷售管道，於是把在地食品組成開齋節禮盒一起推廣。'],
    steps:['Bingkisan itu menggabungkan produk dari berbagai kecamatan, seperti keripik dan kecap. Ia juga membina pelaku usaha lewat Rumah Edukasi Kenanga.','她組合不同鄉鎮的零食、醬油等產品，也透過 Kenanga 教育之家陪伴在地創業者。'],
    source:'https://www.metrotvnews.com/play/b1oCVDVA-parsel-produk-lokal-khas-indramayu-banjir-pesanan-jelang-idulfitri',placeSource:'https://jabar.bp2mi.go.id/agenda/detail/kunjungan-pemerintah-bangladesh-iom-bangladesh-dan-iom-indonesia-ke-indramayu',area:true},
  {id:'kenanga',kind:'resource',loc:'Kenanga, Sindang, Indramayu',point:[-6.36,108.31],zoom:12,
    skills:['food','retail','learn'],art:'stationery',type:['Pelatihan usaha','創業培訓'],
    title:['Rumah Edukasi Kenanga','Kenanga 教育之家'],
    body:['Tanyakan jadwal pelatihan dan cara ikut belajar menghitung biaya, mengemas produk, serta memasarkan usaha kecil.','可以詢問近期課程、參與方式，以及如何學習成本計算、產品包裝和小生意行銷。'],
    source:'https://radarindramayu.disway.id/indramayu/read/665548/rumah-edukasi-kenanga-berdayakan-perempuan-indramayu-mandiri-secara-ekonomi',area:true}
);
