const copy = {
  title:['Peta Peluang','家鄉商機地圖'], home:['Dari kampung','從家鄉找'], skill:['Dari keterampilan','從技能找'],
  cases:['Cerita usaha','校友案例'], resources:['Sumber lokal','在地資源'], browse:['Jelajahi sekitar','探索附近'],
  search:['Cari','搜尋'], place:['Cari desa, kota, atau kabupaten','搜尋村鎮、市或縣名'],
  start:['Jelajahi Indonesia','探索印尼'], intro:['Pilih titik cerita atau cari kampungmu.','點選亮點看故事，或搜尋自己的家鄉。'],
  nearby:['Cerita usaha di sekitar','附近的校友案例'], nearbyResources:['Sumber lokal di sekitar','附近的在地資源'],
  noCase:['Belum ada cerita yang cocok di sekitar lokasi ini.','目前附近沒有符合條件的案例。'],
  noResource:['Belum ada sumber yang tercatat di sekitar lokasi ini.','目前附近還沒有收錄的資源。'],
  far:['Cerita dari wilayah lain','其他地區的案例'], expand:['Lihat seluruh Indonesia','查看印尼全圖'],
  why:['Mengapa memilih usaha ini?','為什麼選這門生意？'], useful:['Apa yang bisa kamu cari tahu?','可以查什麼？'],
  source:['Buka sumber','查看來源'], placeSource:['Sumber lokasi','地點來源'],
  area:['Titik perkiraan wilayah','地圖亮點代表約略區域'], close:['Tutup cerita','關閉資料卡'],
  noMatch:['Nama tempat belum ditemukan. Coba nama kecamatan atau kabupaten.','找不到地名，試試輸入鄉鎮或縣名。'],
  pending:['Mencari tempat…','正在搜尋地點…'], searchError:['Daftar tempat belum tersedia. Coba lagi.','地名清單暫時無法載入，請重試。'],
  plus:['Perbesar','放大'], minus:['Perkecil','縮小'], reset:['Peta seluruh Indonesia','回到印尼全圖'],
  range:['Dalam 120 km, jarak garis lurus.','以直線距離 120 公里為範圍。'],
  next:['Lanjut ke tempat berikutnya','接著探索附近'],
  showAll:['Tampilkan semua keterampilan','顯示所有技能'],
  illustration:['Ilustrasi One-Forty','One-Forty 示意插圖'],
  steps:['Bagaimana mulainya?','怎麼起步？'], published:['Terbit','刊登於'],
  provinceLevel:['Penanda tingkat provinsi','亮點標到省級範圍'],
  moreSource:['Baca sumber lain','閱讀另一個來源'],
  resourceType:['Pasar lokal','在地市場'],
  allPlaces:['Peta Indonesia','印尼全圖'],
  fold:['Ringkas tampilan','收合案例'], read:['Baca cerita','閱讀案例'],
  checkResource:['Lihat sumber lokal','看在地資源'],
  back:['Kembali ke peta','返回地圖'],
  mapIntro:['Kenali kampungmu lewat cerita usaha alumni dan pasar setempat.','從校友生意與在地市場，重新認識自己的家鄉。']
};
const $ = id => document.getElementById(id);
const language = () => state.language;
const t = key => copy[key][language()];
const state = {language:0,mode:'home',skill:'all',selected:null,place:null,origin:null,results:[],status:null};
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const compact = matchMedia('(max-width: 760px)');
const bounds = [[-11.1,94.8],[6.2,141.1]];
const map = L.map('map', {zoomControl:false, zoomSnap:.25, minZoom:2, maxZoom:16,maxBounds:[[-35,70],[30,165]],maxBoundsViscosity:.75});
map.attributionControl.setPrefix(false);
map.attributionControl.addAttribution('Natural Earth · <a href="https://www.geonames.org/">GeoNames</a>');
map.createPane('island-shadow').style.zIndex = 390;
L.geoJSON(window.indonesia,{pane:'island-shadow',interactive:false,color:'#4a8588',weight:6,opacity:.5,fill:false}).addTo(map);
L.geoJSON(window.indonesia,{interactive:false,color:'#427d65',weight:1.3,fillColor:'#c8d8a0',fillOpacity:1}).addTo(map);
map.createPane('local-basemap').style.zIndex = 420;
const tiles = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',{
  attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> © <a href="https://carto.com/attributions">CARTO</a>',
  pane:'local-basemap',maxZoom:18,subdomains:'abcd'
});
const labels = L.layerGroup().addTo(map);
for (const [name,point] of [
  ['Sumatra',[-.1,101]],['Jawa',[-8.9,109.8]],['Kalimantan',[.1,113.7]],
  ['Sulawesi',[-2,121]],['Maluku',[-5.5,129]],['Papua',[-4.5,137]],['Nusa Tenggara',[-10.1,120]]
]) {
  L.marker(point,{interactive:false,keyboard:false,icon:L.divIcon({className:'island-label',html:name,iconSize:[75,14],iconAnchor:[37,7]})}).addTo(labels);
}
const pins = L.layerGroup().addTo(map);
let anchor;
function overview() {
  const padding = compact.matches ? [12,38] : [36,52];
  map.fitBounds(bounds,{padding,animate:false});
}
function node(tag,text,cls) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (cls) element.className = cls;
  return element;
}
function button(text,handler,cls) {
  const element = node('button',text,cls);
  element.type = 'button';
  element.addEventListener('click',handler);
  return element;
}
function link(text,url) {
  const element = node('a',text);
  element.href = url;
  element.target = '_blank';
  element.rel = 'noopener';
  return element;
}
function matchesSkill(entry) {
  return state.mode === 'home' || state.skill === 'all' || entry.skills.includes(state.skill);
}
function distance(entry) {
  return entry.point && state.origin ? map.distance(state.origin,entry.point)/1000 : Infinity;
}
function local(entry) {
  return !state.origin || distance(entry) <= 120;
}
function setSheet(open) {
  $('panel').classList.toggle('open',open);
  $('sheet').setAttribute('aria-expanded',open);
  setSheetLabel();
  map.invalidateSize({pan:false,debounceMoveend:true});
}
function setSheetLabel() {
  const open = $('panel').classList.contains('open');
  $('sheet').querySelector('b').textContent = t(state.selected ? open ? 'fold' : 'read' : 'browse');
}
function go(point,zoom) {
  map.stop();
  if (reduceMotion.matches) map.setView(point,zoom,{animate:false});
  else map.flyTo(point,zoom,{duration:.85});
}
function select(entry,trigger,{updateUrl=true}={}) {
  if (updateUrl) location.hash = entry.id;
  state.selected = entry;
  state.returnFocus = trigger;
  if (entry.point) state.origin = entry.point;
  setSheet(true);
  render();
  $('panel').scrollTop = 0;
  $('details').querySelector('h1')?.focus({preventScroll:true});
  if (entry.point) go(entry.point,entry.zoom);
}
function renderPins() {
  pins.clearLayers();
  const broad = map.getZoom() < 6.5;
  const visible = entries.filter(entry => entry.point && matchesSkill(entry) &&
    (!broad || state.mode==='skill' || entry.kind==='case'));
  const groups = [];
  for (const entry of visible) {
    const point = map.latLngToLayerPoint(entry.point);
    const group = groups.find(item => item.point.distanceTo(point) < 35);
    if (group) group.entries.push(entry);
    else groups.push({point,entries:[entry]});
  }
  for (const group of groups) {
    const [entry] = group.entries;
    const count = group.entries.length;
    const title = count > 1 ? group.entries.map(item=>item.loc).join(' / ') : entry.title[language()];
    const active = group.entries.includes(state.selected);
    const icon = L.divIcon({className:'pin'+(active?' selected':''),iconSize:[44,44],
      html:count > 1 ? `<span class="cluster">${count}</span>` : `<i class="${entry.kind}-dot"></i>`});
    const marker = L.marker(entry.point,{icon,title,alt:title,keyboard:true}).addTo(pins);
    marker.getElement()?.setAttribute('aria-label',title);
    if (!broad && count === 1) {
      marker.bindTooltip(node('span',entry.title[language()]),{direction:'top',className:'pin-label'});
    }
    marker.on('click',()=>{
      if (count === 1) {
        select(entry,marker.getElement());
      } else {
        state.origin = entry.point;
        state.selected = null;
        history.replaceState(null,'',location.pathname+location.search);
        setSheet(true);
        render();
        go(entry.point,Math.min(map.getZoom()+3,12));
      }
    });
  }
}
function artwork(name,cls) {
  const illustration = node('img','',cls);
  illustration.src = 'assets/'+name+'.png';
  illustration.alt = '';
  return illustration;
}
function card(entry) {
  const control = button('',event=>select(entry,event.currentTarget),'item '+entry.kind+'-item');
  const text = node('span','','item-text');
  text.append(node('strong',entry.title[language()]));
  const km = distance(entry);
  text.append(node('small',entry.loc+(Number.isFinite(km) && km>=1 && entry.level!=='province' && state.selected?.level!=='province' ? ` · ${Math.round(km)} km` : '')));
  const art = node('span','','thumb '+(entry.kind==='resource'?'thumb-resource':entry.art||'guide'));
  art.append(artwork(entry.art||(entry.kind==='resource'?'market-cart':'guide')));
  control.append(art,text,node('span','›','item-arrow'));
  return control;
}
function clearStoryUrl() {
  if (location.hash) history.replaceState(null,'',location.pathname+location.search);
}
function renderPanel() {
  const details = $('details');
  const listing = $('listing');
  details.replaceChildren();
  listing.replaceChildren();
  const current = state.selected;
  $('panel').classList.toggle('reading',Boolean(current));
  setSheetLabel();
  if (current) {
    const wrapper = node('article','','detail');
    const close = button('‹ '+t('back'),()=>{
      state.selected = null;
      clearStoryUrl();
      render();
      if (state.returnFocus?.isConnected) state.returnFocus.focus();
      else $('place').focus({preventScroll:true});
    },'close');
    const artName = current.art||(current.kind==='resource'?'market-cart':'guide');
    const cover = node('figure','','story-art '+artName);
    cover.append(artwork(artName),node('figcaption',t('illustration'),'art-credit'));
    const meta = node('div','','story-meta');
    const type = current.kind==='resource' ? current.type?.[language()] || t('resourceType') : t('cases');
    meta.append(node('span',type,'story-kind'),node('span',current.loc,'story-place'));
    const heading = node('h1',current.title[language()]);
    heading.tabIndex = -1;
    wrapper.append(close,cover,meta,heading);
    if (current.subject) wrapper.append(node('p',current.subject,'subject'));
    const narrative = node('section','','narrative');
    narrative.append(node('h2',t(current.kind==='case'?'why':'useful')),node('p',current.body[language()]));
    if (current.steps) narrative.append(node('h2',t('steps')),node('p',current.steps[language()]));
    wrapper.append(narrative);
    const provenance = node('footer','','provenance');
    if (current.area) provenance.append(node('p',t(current.level==='province'?'provinceLevel':'area'),'tag'));
    if (current.note) provenance.append(node('p',current.note[language()],'tag'));
    if (current.published) provenance.append(node('p',t('published')+' '+current.published,'tag'));
    const sources = node('div','','sources');
    if (current.source) sources.append(link(t('source'),current.source));
    if (current.placeSource) sources.append(link(t('placeSource'),current.placeSource));
    if (current.extraSource) sources.append(link(t('moreSource'),current.extraSource));
    provenance.append(sources);
    wrapper.append(provenance);
    details.append(wrapper);
  } else if (state.place) {
    details.append(node('h1',state.place.name,'location-title'));
  } else if (!state.origin) {
    const cover = node('div','','intro-cover');
    const words = node('div');
    words.append(node('h1',t('start')),node('p',t('mapIntro')));
    cover.append(words,artwork('guide','guide-art'));
    details.append(cover);
  }
  if (state.origin && state.selected?.level!=='province') listing.append(node('p',t('range'),'route-note'));
  const available = entries.filter(item=>item!==current && matchesSkill(item));
  const ordered = [...available].sort((a,b)=>{
    if (!state.origin && Boolean(a.point)!==Boolean(b.point)) return Number(Boolean(b.point))-Number(Boolean(a.point));
    if (current?.kind==='case' && state.mode==='home' && a.kind==='case' && b.kind==='case') {
      const aSame = a.skills.some(skill=>current.skills.includes(skill));
      const bSame = b.skills.some(skill=>current.skills.includes(skill));
      if (aSame!==bSame) return Number(aSame)-Number(bSame);
    }
    return (distance(a)-distance(b)) || 0;
  });
  const cases = ordered.filter(item=>item.kind==='case' && local(item));
  const resources = ordered.filter(item=>item.kind==='resource' && local(item));
  const casesHeading = node('div','','listing-heading');
  const resourcesHeading = node('h2',t(state.origin?'nearbyResources':'resources'));
  resourcesHeading.tabIndex = -1;
  casesHeading.append(node('h2',t(current && state.origin && cases.length?'next':state.origin?'nearby':'cases')));
  if (resources.length && cases.length>2) {
    casesHeading.append(button(t('checkResource'),()=>resourcesHeading.focus(),'jump'));
  }
  listing.append(casesHeading);
  if (cases.length) listing.append(...cases.map(card));
  else listing.append(node('p',t('noCase'),'muted'));
  listing.append(resourcesHeading);
  if (resources.length) listing.append(...resources.map(card));
  else listing.append(node('p',t('noResource'),'muted'));
  const other = ordered.filter(item=>item.kind==='case' && !local(item));
  if (other.length) listing.append(node('h2',t('far')),...other.map(card));
  if (state.mode==='skill' && state.skill!=='all') {
    listing.append(button(t('showAll'),()=>chooseSkill('all'),'item'));
  }
}
function chooseSkill(skill) {
  state.skill = skill;
  if (state.selected && !matchesSkill(state.selected)) {state.selected = null;clearStoryUrl();}
  setSheet(true);
  render();
}
function render() {
  for (const element of document.querySelectorAll('[data-text]')) element.textContent = t(element.dataset.text);
  document.documentElement.lang = language() ? 'zh-Hant' : 'id';
  document.title = t('title')+' · One-Forty';
  $('language').textContent = language() ? 'Indonesia' : '繁體中文';
  $('language').lang = language() ? 'id' : 'zh-Hant';
  $('place').placeholder = t('place');
  $('place').setAttribute('aria-label',t('place'));
  for (const key of ['plus','minus','reset']) $(key).setAttribute('aria-label',t(key));
  for (const key of ['home','skill']) {
    $(key).classList.toggle('active',state.mode===key);
    $(key).setAttribute('aria-pressed',state.mode===key);
  }
  $('skills').hidden = state.mode!=='skill' || !$('matches').hidden;
  $('skills').replaceChildren(...Object.entries(skills).map(([key,label])=>{
    const option = button(label[language()],()=>chooseSkill(key),key===state.skill?'active':'');
    option.setAttribute('aria-pressed',key===state.skill);
    return option;
  }));
  renderPanel();
  renderPins();
}
const province = {
 '01':'Aceh','02':'Bali','03':'Bengkulu','04':'Jakarta','05':'Jambi','06':'Jawa Barat','07':'Jawa Tengah',
 '08':'Jawa Timur','09':'Papua','10':'Kalimantan Barat','11':'Kalimantan Selatan','12':'Kalimantan Tengah',
 '13':'Kalimantan Timur','14':'Lampung','15':'Maluku','17':'Nusa Tenggara Barat','18':'Nusa Tenggara Timur',
 '19':'Riau','20':'Sulawesi Selatan','21':'Sulawesi Tengah','22':'Sulawesi Tenggara','23':'Sulawesi Utara',
 '24':'Sumatera Barat','26':'Sumatera Selatan','27':'Sumatera Utara','28':'Yogyakarta','29':'Maluku Utara',
 '30':'Banten','31':'Kepulauan Bangka Belitung','32':'Gorontalo','33':'Kepulauan Riau','34':'Papua Barat','35':'Sulawesi Barat','36':'Kalimantan Utara'
};
const featured = [
  ['Indramayu',-6.33,108.32,'06'],['Ngawi',-7.43,111.44,'08'],['Compreng, Subang',-6.46,107.90,'06'],
  ['Jakarta',-6.21,106.85,'04'],['Subang',-6.57,107.76,'06'],['Kramat Jati, Jakarta Timur',-6.29,106.87,'04']
];
const cache = new Map();
let searchRevision = 0;
function clean(value) {
  return value.toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^(desa|kabupaten|kecamatan|kota)\s+/,'');
}
function showMatches() {
  const panel = $('matches');
  panel.hidden = !state.status && !state.results.length;
  panel.replaceChildren();
  if (state.status) panel.append(node('p',t(state.status),'muted'));
  for (const item of state.results) {
    const option = button(item[0],()=>choosePlace(item));
    if (province[item[3]]) option.append(node('small',province[item[3]]));
    panel.append(option);
  }
  $('skills').hidden = state.mode!=='skill' || !panel.hidden;
}
function clearMatches() {
  searchRevision++;
  state.results = [];
  state.status = null;
  showMatches();
}
function choosePlace([name,lat,lng]) {
  clearStoryUrl();
  state.place = {name,point:[lat,lng]};
  state.origin = state.place.point;
  state.selected = null;
  $('place').value = name;
  clearMatches();
  if (anchor) anchor.remove();
  anchor = L.circleMarker(state.origin,{radius:10,color:'#fffef3',fillColor:'#075d61',fillOpacity:1,weight:3})
    .bindTooltip(node('span',name),{permanent:true,direction:'top',className:'hometown'}).addTo(map);
  setSheet(true);
  render();
  go(state.origin,10);
}
async function search(submit) {
  const query = clean($('place').value);
  const revision = ++searchRevision;
  state.results = [];
  state.status = null;
  if (!query) {showMatches();return;}
  const primary = featured.filter(item=>clean(item[0]).startsWith(query));
  if (submit && primary.some(item=>clean(item[0])===query)) {
    choosePlace(primary.find(item=>clean(item[0])===query));
    return;
  }
  if (query.length<2 || !/^[a-z]/.test(query)) {
    state.results = primary;
    state.status = submit && !primary.length ? 'noMatch' : null;
    showMatches();
    return;
  }
  state.status = 'pending';
  showMatches();
  const bucket = query[0];
  try {
    if (!cache.has(bucket)) {
      cache.set(bucket,fetch(`places/${bucket}.json`).then(response=>{
        if (response.status===404) return [];
        if (!response.ok) throw Error(response.status);
        return response.json();
      }).catch(error=>{cache.delete(bucket);throw error;}));
    }
    const rows = await cache.get(bucket);
    if (revision!==searchRevision) return;
    const ranked = [...primary,...rows.filter(item=>clean(item[0]).startsWith(query))];
    ranked.sort((a,b)=>Number(clean(b[0])===query)-Number(clean(a[0])===query));
    state.results = [];
    for (const item of ranked) {
      if (state.results.some(other=>clean(other[0])===clean(item[0]) && map.distance([other[1],other[2]],[item[1],item[2]])<15000)) continue;
      state.results.push(item);
      if (state.results.length===7) break;
    }
    state.status = state.results.length?null:'noMatch';
    if (submit && state.results.length===1) choosePlace(state.results[0]);
    else showMatches();
  } catch {
    if (revision===searchRevision) {state.status='searchError';showMatches();}
  }
}
function reset() {
  clearStoryUrl();
  state.origin = state.place = state.selected = null;
  $('place').value = '';
  if (anchor) anchor.remove();
  clearMatches();
  overview();
  render();
}
$('language').onclick=()=>{state.language=1-language();render();showMatches();};
$('home').onclick=()=>{state.mode='home';render();};
$('skill').onclick=()=>{state.mode='skill';if(state.selected && !matchesSkill(state.selected)) {state.selected=null;clearStoryUrl();}render();};
$('sheet').onclick=()=>setSheet(!$('panel').classList.contains('open'));
$('reset').onclick=reset;
$('plus').onclick=()=>map.zoomIn(1);
$('minus').onclick=()=>map.zoomOut(1);
$('search').onsubmit=event=>{event.preventDefault();clearTimeout(searchTimer);search(true);};
let searchTimer;
$('place').oninput=()=>{clearTimeout(searchTimer);clearMatches();searchTimer=setTimeout(()=>search(false),220);};
$('place').onkeydown=event=>{if(event.key==='Escape'){clearTimeout(searchTimer);clearMatches();}};
document.addEventListener('pointerdown',event=>{
  if (!event.target.closest('.finder')) {clearTimeout(searchTimer);clearMatches();}
});
map.on('zoomend moveend',()=>{
  const detailed = map.getZoom()>=7;
  $('map-cover').hidden = detailed;
  if (detailed && !map.hasLayer(tiles)) tiles.addTo(map);
  if (!detailed && map.hasLayer(tiles)) tiles.remove();
  if (detailed && map.hasLayer(labels)) labels.remove();
  if (!detailed && !map.hasLayer(labels)) labels.addTo(map);
  renderPins();
});
compact.addEventListener('change',()=>{map.invalidateSize();if(!state.origin) overview();});
new ResizeObserver(()=>map.invalidateSize({pan:false,debounceMoveend:true})).observe($('map'));
overview();
render();
function restoreStory() {
  const entry = entries.find(item=>'#'+item.id===location.hash);
  if (entry && entry!==state.selected) {
    if (!matchesSkill(entry)) state.skill = 'all';
    select(entry,null,{updateUrl:false});
  } else if (!entry && state.selected) {
    state.selected = null;
    render();
  }
}
window.addEventListener('hashchange',restoreStory);
restoreStory();
