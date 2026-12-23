const tradeRegistry = 'https://sisp.kemendag.go.id/home/getMapsPasar';

window.indramayuMarkets = {
  'haurgeulis': {
    point:[-6.4592,107.9444],loc:'Haurgeulis, Indramayu',address:'Jalan Jenderal Ahmad Yani No. 1',
    title:['Pasar Daerah Haurgeulis','Haurgeulis 傳統市場'],
    type:['Beras dan bahan pangan','米糧與食品'],
    body:['Pemantauan September 2026 mendata beras, minyak goreng, jagung, kedelai dan bawang di pasar dan kios sembako sekitar Haurgeulis.','2026 年 9 月走訪 Haurgeulis 市場和周邊民生用品店，記錄到米、食用油、玉米、黃豆和辛香料。'],
    date:'2026-09-03',
    source:'https://kabarindramayu.pikiran-rakyat.com/indramayu/pr-33310429034/terbaru-harga-sembako-di-pasar-haurgeulis-gula-naik-rp500-bawang-merah-turun-rp5-ribu',
    placeSource:tradeRegistry,companion:'sukaseneng',skills:['food','grow','retail']
  },
  'jatibarang': {
    point:[-6.4691,108.3112],loc:'Bulak, Jatibarang',address:'Jalan Raya Sojar No. 1, Bulak',
    title:['Pasar Daerah Jatibarang','Jatibarang 傳統市場'],
    type:['Sayur dan bahan pangan','蔬菜與生鮮食材'],
    body:['Liputan 2026 menyebut sayur dan bahan pangan segar sebagai komoditas utama. Pemantauan 21 Desember mencatat harga cabai dan ayam.','2026 年地方報導指出市場以蔬菜和生鮮食材為主。12 月 21 日的訪查記錄了辣椒及雞肉行情。'],
    date:'2026-12-21',
    source:'https://ciremaitoday.com/ekonomi-dan-bisnis/sidak-pasar-jatibarang-indramayu-jelang-nataru-harga-cabai-turun/',
    placeSource:tradeRegistry,photoLink:'https://www.youtube.com/watch?v=F0lKFnHCQSQ',
    companion:'karangampel', skills:['food','grow','retail']
  },
  'karangampel': {
    point:[-6.4541,108.4288],loc:'Karangampel, Indramayu',address:'Jalan Raya Dampuawang',
    title:['Pasar Daerah Karangampel','Karangampel 傳統市場'],
    type:['Bahan pokok','日常食品'],
    body:['Liputan pasca-Lebaran mencatat perdagangan kebutuhan dapur seperti cabai. Seorang pedagang mengatakan sebagian pasokan datang dari Jatibarang.','開齋節後的報導記錄了辣椒等日常食材的交易。一位攤商表示，有部分貨源來自 Jatibarang。'],
    date:'2026-03-24',
    source:'https://rri.co.id/cirebon/regional/2281797/pasar-karangampel-tetap-ramai-meski-harga-bahan-pokok-melonjak',
    placeSource:tradeRegistry,photoLink:'https://jabar.antaranews.com/foto/454860/target-revitalisasi-pasar-di-jawa-barat',
    companion:'jatibarang',skills:['food','grow','retail']
  },
  'pasar-baru-indramayu': {
    point:[-6.339,108.331],loc:'Karangmalang, Indramayu',address:'Kelurahan Karangmalang, Kecamatan Indramayu',
    title:['Pasar Baru Indramayu','Indramayu 新市場'],
    type:['Beras dan kebutuhan dapur','米糧與廚房用品'],
    body:['Liputan Oktober 2026 mencatat beberapa kios dengan stok beras medium dan premium. Kunjungan pemerintah juga mencatat perdagangan kebutuhan pokok.','2026 年 10 月現場報導記錄多個攤位有販售中級與高級米。官方走訪也記錄了民生物資的交易。'],
    date:'2026-10-06',
    source:'https://mediaindonesia.com/nusantara/941184/stok-beras-di-indramayu-melimpah-harga-gabah-masih-di-atas-harga-pembelian-pemerintah',
    placeSource:'https://wapresri.go.id/pastikan-aktivitas-ekonomi-rakyat-berjalan-stabil-wapres-kunjungi-pasar-baru-indramayu/',
    photoLink:'https://wapresri.go.id/pastikan-aktivitas-ekonomi-rakyat-berjalan-stabil-wapres-kunjungi-pasar-baru-indramayu/',
    companion:'mambo',skills:['food','grow','retail']
  },
  'mambo': {
    point:[-6.327,108.323],loc:'Lemahabang, Indramayu',address:'Jalan Jenderal Ahmad Yani, Lemahabang',
    title:['Pasar Mambo','Mambo 小吃市場'],
    type:['Jajanan dan kuliner','小吃與熟食'],
    body:['Reportase Januari 2026 menemui beberapa pedagang yang masih berjualan, antara lain pisang dan jajanan seperti klepon. Saat liputan, aktivitas siang hari terlihat terbatas.','2026 年 1 月的現場報導仍看到香蕉與椰糖糯米點心等攤位。當天中午觀察到的營業攤位有限。'],
    date:'2026-01-07',
    source:'https://www.detik.com/jabar/cirebon-raya/d-8296339/pasar-mambo-riwayatmu-kini/amp',
    photoLink:'https://www.detik.com/jabar/cirebon-raya/d-8296339/pasar-mambo-riwayatmu-kini/amp',
    companion:'karangsong',skills:['food','retail']
  },
  'karangsong': {
    point:[-6.321,108.366],loc:'Karangsong, Indramayu',address:'Kawasan pelabuhan perikanan, Desa Karangsong',
    title:['Pasar Ikan Karangsong','Karangsong 漁港魚市'],
    type:['Ikan segar dan pelelangan','生鮮漁獲與拍賣'],
    body:['Karangsong adalah tempat pendaratan dan pelelangan hasil laut. Liputan pasar mencatat ikan tangkapan nelayan dijual dan sebagian didistribusikan ke Jakarta.','Karangsong 是漁船卸貨與漁獲拍賣的地方。市場報導記錄了漁獲交易，也指出部分漁獲會運往雅加達。'],
    date:'2023-12-23',
    source:'https://finance.detik.com/foto-bisnis/d-7105643/melihat-kesibukan-nelayan-di-tpi-karangsong-indramayu',
    placeSource:'https://journal.ipb.ac.id/jpsp/article/download/52230/28131/279183#page=5',
    photoLink:'https://www.pexels.com/id-id/foto/suasana-ramai-di-pasar-ikan-karangsong-pada-pagi-hari-41210185/',
    photo:'karangsong-market.jpg',companion:'mambo',skills:['food','retail']
  }
};

for (const [id,market] of Object.entries(window.indramayuMarkets)) {
  const saved = entries.find(entry=>entry.id===id);
  if (saved) Object.assign(market,saved);
  else entries.push({id,kind:'resource',area:true,zoom:12,...market});
}
