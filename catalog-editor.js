const fields = [
  'status','id','kind','loc','title_id','title_zh','body_id','body_zh','source','published',
  'latitude','longitude','level','zoom','skills','subject','art','steps_id','steps_zh',
  'note_id','note_zh','type_id','type_zh','placeSource','extraSource'
];
const skillLabels = {
  all:['Semua','全部'],food:['Memasak','料理'],grow:['Bercocok tanam','種植'],
  sew:['Menjahit','縫紉'],retail:['Berjualan','零售'],service:['Jasa','服務'],
  learn:['Belajar usaha','創業學習'],raise:['Beternak','畜牧']
};

function splitCsv(csv) {
  const result = [];
  let record = [];
  let value = '';
  let quoted = false;
  for (let index=0; index<csv.length; index++) {
    const character = csv[index];
    if (character==='"' && quoted && csv[index+1]==='"') {
      value += '"';
      index++;
    } else if (character==='"') {
      quoted = !quoted;
    } else if (!quoted && (character===',' || character==='\n' || character==='\r')) {
      record.push(value.trim());
      value = '';
      if (character!==',') {
        if (record.some(Boolean)) result.push(record);
        record = [];
        if (character==='\r' && csv[index+1]==='\n') index++;
      }
    } else {
      value += character;
    }
  }
  if (quoted) throw Error('CSV 有未關閉的引號。');
  record.push(value.trim());
  if (record.some(Boolean)) result.push(record);
  return result;
}

function approvedCatalog(csv) {
  const [columns,...records] = splitCsv(csv.replace(/^\uFEFF/,''));
  if (!columns || !fields.every(field=>columns.includes(field))) {
    throw Error('找不到需要的欄位。請從共編表的「地圖內容」分頁下載 CSV，保留英文欄名。');
  }
  const seen = new Set();
  return records.flatMap((values,index)=>{
    const row = Object.fromEntries(columns.map((field,col)=>[field,values[col]||'']));
    if (row.status.toLowerCase()!=='publish') return [];
    const verify = (condition,message)=>{
      if (!condition) throw Error(`第 ${index+2} 列 (${row.id||'未填 ID'})：${message}`);
    };
    verify(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.id) && !seen.has(row.id),'ID 必須是唯一的小寫英數及連字號。');
    seen.add(row.id);
    verify(['case','resource'].includes(row.kind),'kind 請填 case 或 resource。');
    for (const field of ['loc','title_id','title_zh','body_id','body_zh']) verify(row[field],`請填寫 ${field}。`);
    const hasPoint = Boolean(row.latitude || row.longitude);
    const point = [Number(row.latitude),Number(row.longitude)];
    if (hasPoint) {
      verify(row.latitude && row.longitude && Number.isFinite(point[0]) && Number.isFinite(point[1]) &&
        point[0]>=-12 && point[0]<=7 && point[1]>=94 && point[1]<=142,'地點請填成一對有效的印尼區域座標。');
    }
    const item = {
      id:row.id,kind:row.kind,loc:row.loc,skills:row.skills.split(/[,|]/).map(skill=>skill.trim()).filter(Boolean),
      title:[row.title_id,row.title_zh],body:[row.body_id,row.body_zh]
    };
    verify(item.skills.every(skill=>skill!=='all' && Object.hasOwn(skillLabels,skill)),'skills 有未支援的代碼。');
    if (hasPoint) {
      item.point = point;
      item.area = true;
      item.zoom = Math.min(12,Math.max(7,Number(row.zoom)||10));
    }
    if (row.level) {
      verify(row.level==='province','省級地點請填 province，其他地點留空。');
      item.level = row.level;
    }
    for (const field of ['subject','published','art']) if (row[field]) item[field] = row[field];
    if (item.art) verify(['guide','dress','stationery','fried-food','coconut','market-cart'].includes(item.art),'art 需使用圖庫代碼。');
    for (const field of ['steps','note','type']) {
      const pair = [row[field+'_id'],row[field+'_zh']];
      if (!pair.some(Boolean)) continue;
      verify(pair.every(Boolean),`請填完 ${field} 的雙語欄位。`);
      item[field] = pair;
    }
    verify(row.source || (row.kind==='case' && item.note),'請填來源連結，或替訪談摘要加上雙語來源註記。');
    for (const field of ['source','placeSource','extraSource']) {
      if (!row[field]) continue;
      let url;
      try {url = new URL(row[field]);} catch {}
      verify(url?.protocol==='https:' && !url.username && !url.password,`${field} 必須是公開的 HTTPS 來源連結。`);
      item[field] = url.href;
    }
    return [item];
  });
}

function catalogScript(items) {
  return '// Generated from the approved map content spreadsheet.\nwindow.skills = '+JSON.stringify(skillLabels,null,2)+
    ';\nwindow.entries = '+JSON.stringify(items,null,2)+';\n';
}

if (typeof module!=='undefined') module.exports = {fields,skillLabels,approvedCatalog,catalogScript};

if (typeof document!=='undefined') {
  const form = document.getElementById('catalog-form');
  const feedback = document.getElementById('catalog-feedback');
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    try {
      const file = document.getElementById('catalog-csv').files[0];
      const items = approvedCatalog(await file.text());
      if (!items.length) throw Error('沒有可發布的資料。至少需要一列標記 publish。');
      const url = URL.createObjectURL(new Blob([catalogScript(items)],{type:'text/javascript'}));
      const download = document.createElement('a');
      download.href = url;
      download.download = 'content.js';
      download.click();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
      feedback.textContent = `已匯出 ${items.length} 筆審核完成的資料。可將下載檔替換 GitHub 的 content.js。`;
    } catch (error) {
      feedback.textContent = error.message;
    }
  });
}
