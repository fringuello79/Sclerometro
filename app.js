{
/* ---------- utilità ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const store = {get(k, d){try{return JSON.parse(localStorage.getItem(k)) ?? d}catch{return d}}, set(k, v){try{localStorage.setItem(k, JSON.stringify(v))}catch{}}};
let toastT;
function toast(msg){ const t = $('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3200); }
function ago(t){ const s = Math.round((Date.now() - t) / 1000); return s < 10 ? 'ora' : s < 60 ? s + ' s fa' : s < 3600 ? Math.round(s / 60) + ' min fa' : Math.round(s / 3600) + ' h fa'; }

/* ---------- colori ---------- */
const hex2rgb = h => [1,3,5].map(i => parseInt(h.slice(i, i + 2), 16));
const rgb2hex = a => '#' + a.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => rgb2hex(hex2rgb(a).map((v, i) => v + (hex2rgb(b)[i] - v) * t));
const RED = '#ff1f0f';

/* ---------- auto viste dall'alto (muso in alto) ---------- */
// Disegnate in un riquadro 68x120 e mostrate a 34x60: carrozzeria sfumata, abitacolo in vetro,
// cerchi, specchietti, fari e dettagli diversi per ogni modello.
const MODELS = {
  citycar: {label:'Citycar',  w:44, l:84,  rf:16, rr:15, cab:[22, 66], ci:5, ws:12, rw:9,  sunroof:1},
  berlina: {label:'Berlina',  w:44, l:108, rf:12, rr:12, cab:[34, 80], ci:5, ws:14, rw:12, trunk:1, grille:1},
  suv:     {label:'SUV',      w:50, l:108, rf:9,  rr:9,  cab:[28, 92], ci:5, ws:12, rw:9,  rails:1, grille:1},
  sportiva:{label:'Sportiva', w:46, l:108, rf:18, rr:11, cab:[44, 80], ci:7, ws:14, rw:8,  stripe:1, spoiler:1, pinch:1},
  furgone: {label:'Furgone',  w:50, l:114, rf:9,  rr:5,  cab:[14, 40], ci:5, ws:14, rw:0,  van:1, grille:1},
  cabrio:  {label:'Cabrio',   w:44, l:100, rf:14, rr:13, cab:[30, 64], ci:5, ws:9,  rw:0,  open:1},
};
let carGid = 0;
function carSVG(model, color, rage = 0){
  const m = MODELS[model] || MODELS.citycar;
  const rg = clamp(rage);
  const body = mix(color, RED, rg * .9);
  const dark = mix(body, '#000000', .35), mid = mix(body, '#000000', .12), light = mix(body, '#ffffff', .45);
  const ink = '#1d1b2e', g = 'c' + (++carGid);
  const W = 68, H = 120, x0 = (W - m.w) / 2, x1 = x0 + m.w, y0 = (H - m.l) / 2, y1 = y0 + m.l;
  const {rf, rr} = m, bulge = m.van ? .5 : 1.8, pin = m.pinch ? 3 : 0;
  // carrozzeria: angoli arrotondati e fianchi leggermente bombati sui passaruota
  const shell = `M${x0 + rf + pin} ${y0} H${x1 - rf - pin} Q${x1} ${y0} ${x1} ${y0 + rf}
    C${x1 + bulge} ${y0 + m.l * .3} ${x1 + bulge} ${y0 + m.l * .72} ${x1} ${y1 - rr} Q${x1} ${y1} ${x1 - rr} ${y1}
    H${x0 + rr} Q${x0} ${y1} ${x0} ${y1 - rr} C${x0 - bulge} ${y0 + m.l * .72} ${x0 - bulge} ${y0 + m.l * .3} ${x0} ${y0 + rf}
    Q${x0} ${y0} ${x0 + rf + pin} ${y0}Z`;
  // ruote con cerchio
  const wy = [y0 + m.l * .14, y1 - m.l * .14 - 16];
  const wheels = wy.flatMap(y => [x0 - 5, x1 - 2]).map((x, k) => {
    const y = wy[k >> 1];
    return `<rect x="${x}" y="${y}" width="7" height="16" rx="3" fill="${ink}"/><rect x="${x + (k % 2 ? 3.5 : 1)}" y="${y + 3}" width="2.5" height="10" rx="1.2" fill="#c3cad8"/><path d="M${x + (k % 2 ? 4.75 : 2.25)} ${y + 5}v6" stroke="${ink}" stroke-width=".8"/>`;
  }).join('');
  // abitacolo: vetro intorno, tetto al centro
  const [c0, c1] = m.cab.map(v => y0 + v * m.l / 100), cx0 = x0 + m.ci, cw = m.w - m.ci * 2;
  let cabin = '';
  if (m.open) {
    cabin = `<rect x="${cx0}" y="${c0}" width="${cw}" height="${m.ws}" rx="4" fill="url(#${g}v)" stroke="${ink}" stroke-width="1.6"/>
      <rect x="${cx0 + 1}" y="${c0 + m.ws + 1}" width="${cw - 2}" height="${c1 - c0 - m.ws + 10}" rx="7" fill="#4a3a33" stroke="${ink}" stroke-width="1.6"/>
      ${[0, 1].map(r => [0, 1].map(s => `<rect x="${cx0 + 4 + s * (cw / 2 - 1)}" y="${c0 + m.ws + 9 + r * 15}" width="${cw / 2 - 7}" height="12" rx="3.5" fill="#8a6650" stroke="${ink}" stroke-width="1.2"/>`).join('')).join('')}
      <circle cx="${cx0 + cw * .27}" cy="${c0 + m.ws + 3.5}" r="3.4" fill="none" stroke="${ink}" stroke-width="1.8"/>`;
  } else {
    cabin = `<rect x="${cx0}" y="${c0}" width="${cw}" height="${c1 - c0}" rx="${m.van ? 5 : 8}" fill="url(#${g}v)" stroke="${ink}" stroke-width="1.6"/>
      <rect x="${cx0 + 2.5}" y="${c0 + m.ws}" width="${cw - 5}" height="${c1 - c0 - m.ws - m.rw}" rx="5" fill="url(#${g}b)" stroke="${dark}" stroke-width="1"/>
      <path d="M${cx0 + 5} ${c0 + m.ws + 4}v${Math.max(4, c1 - c0 - m.ws - m.rw - 10)}" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".45"/>
      <path d="M${cx0 + 4} ${c0 + 3}l${cw * .3} 0" stroke="#bfe6ff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>`;
    if (m.sunroof) cabin += `<rect x="${W / 2 - 7}" y="${c0 + m.ws + 4}" width="14" height="10" rx="3" fill="url(#${g}v)" stroke="${dark}" stroke-width="1"/>`;
  }
  let extra = '';
  // pieghe del cofano
  extra += `<path d="M${W / 2 - 8} ${y0 + 6}L${W / 2 - 6} ${c0 - 2}M${W / 2 + 8} ${y0 + 6}L${W / 2 + 6} ${c0 - 2}" stroke="${dark}" stroke-width="1" opacity=".45"/>`;
  if (m.trunk) extra += `<path d="M${x0 + 7} ${y1 - 16}Q${W / 2} ${y1 - 19} ${x1 - 7} ${y1 - 16}" fill="none" stroke="${dark}" stroke-width="1.2" opacity=".6"/>`;
  if (m.grille) extra += `<rect x="${W / 2 - 8}" y="${y0 + 1.5}" width="16" height="3" rx="1.5" fill="${ink}" opacity=".75"/>`;
  if (m.stripe) extra += `<path d="M${W / 2 - 6} ${y0 + 1}V${y1 - 1}M${W / 2 + 6} ${y0 + 1}V${y1 - 1}" stroke="#fff" stroke-width="4" opacity=".9"/>`;
  if (m.spoiler) extra += `<rect x="${x0 - 1}" y="${y1 - 8}" width="${m.w + 2}" height="5" rx="2" fill="${ink}"/><rect x="${x0 + 3}" y="${y1 - 7}" width="${m.w - 6}" height="1.6" rx=".8" fill="#55607a"/>`;
  if (m.rails) extra += `<path d="M${cx0 + 3} ${c0 + m.ws + 2}V${c1 - m.rw - 2}M${cx0 + cw - 3} ${c0 + m.ws + 2}V${c1 - m.rw - 2}" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>
    ${[.35, .65].map(t => `<path d="M${cx0 + 3} ${c0 + m.ws + (c1 - c0 - m.ws - m.rw) * t}H${cx0 + cw - 3}" stroke="${ink}" stroke-width="1.6"/>`).join('')}`;
  if (m.van) extra += `<rect x="${x0 + 4}" y="${c1 + 3}" width="${m.w - 8}" height="${y1 - c1 - 7}" rx="4" fill="url(#${g}b)" stroke="${dark}" stroke-width="1"/>
    ${[1, 2, 3, 4, 5].map(k => `<path d="M${x0 + 7} ${c1 + 3 + k * (y1 - c1 - 7) / 6}H${x1 - 7}" stroke="${dark}" stroke-width="1" opacity=".5"/>`).join('')}
    <path d="M${W / 2} ${y1 - 12}V${y1 - 1}" stroke="${ink}" stroke-width="1.2" opacity=".6"/>`;
  // specchietti
  const my = c0 + 3;
  extra += `<path d="M${x0 + 1} ${my}l-5 -2.5q-2 2 0 5z" fill="${mid}" stroke="${ink}" stroke-width="1.3"/><path d="M${x1 - 1} ${my}l5 -2.5q2 2 0 5z" fill="${mid}" stroke="${ink}" stroke-width="1.3"/>`;
  // fari (con sopracciglia arrabbiate) e luci posteriori
  const hy = y0 + 4;
  const lamp = s => `<path d="M${s < 0 ? x0 + 4 : x1 - 4} ${hy + 1}q${s * -7} -3 ${s * -11} 1l${s * 1} 4q${s * 6} 1 ${s * 10} -1z" fill="#fff4b0" stroke="${ink}" stroke-width="1.2"/>`;
  extra += lamp(-1) + lamp(1);
  if (rg > .35) extra += `<path d="M${x0 + 3} ${hy - 2}l11 4M${x1 - 3} ${hy - 2}l-11 4" stroke="${ink}" stroke-width="2.4" stroke-linecap="round" opacity="${clamp((rg - .35) * 2.5)}"/>`;
  extra += `<rect x="${x0 + 3}" y="${y1 - 4}" width="10" height="3" rx="1.5" fill="#ff3b30" stroke="${ink}" stroke-width=".8"/><rect x="${x1 - 13}" y="${y1 - 4}" width="10" height="3" rx="1.5" fill="#ff3b30" stroke="${ink}" stroke-width=".8"/>`;
  // maniglie delle porte
  if (!m.open) extra += `<path d="M${x0 + 1.5} ${(c0 + c1) / 2}h3M${x1 - 1.5} ${(c0 + c1) / 2}h-3" stroke="${ink}" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="${g}b" x1="0" x2="1"><stop offset="0" stop-color="${dark}"/><stop offset=".22" stop-color="${body}"/><stop offset=".45" stop-color="${light}"/><stop offset=".7" stop-color="${body}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
      <linearGradient id="${g}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f7bb8"/><stop offset="1" stop-color="#1c2744"/></linearGradient>
    </defs>
    ${wheels}
    <path d="${shell}" fill="url(#${g}b)" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>
    ${cabin}
    ${extra}
  </svg>`;
}

/* ---------- rabbia ---------- */
// Parolacce e insulti, con un peso da 0 a 1. Le forme con asterischi (censura del riconoscimento vocale) contano come parolacce.
const SWEAR = [
  ['vaffanculo',1],['fanculo',.95],['affanculo',.95],['porca puttana',1],['porco',.7],['puttana',.9],['troia',.85],
  ['cazzo',.85],['cazzi',.75],['testa di cazzo',1],['minchia',.8],['minchione',.7],['coglione',.85],['coglioni',.8],['rompicoglioni',.85],
  ['stronzo',.85],['stronza',.85],['stronzate',.6],['merda',.8],['merdoso',.8],['bastardo',.85],['cornuto',.8],['figlio di',.6],
  ['mortacci',.9],['li mortacci',1],['mannaggia',.45],['porca miseria',.45],['porca vacca',.45],['accidenti',.35],['maledetto',.6],['maledizione',.5],
  ['cretino',.55],['idiota',.6],['imbecille',.65],['deficiente',.65],['scemo',.4],['rincoglionito',.8],['pirla',.55],['belin',.5],['ciucciami',.7],
  ['muoviti',.35],['ma dove vai',.45],['ma vai',.3],['impara a guidare',.6],['chi ti ha dato la patente',.7],['ti ammazzo',.9],['sveglia',.3],['clacson',.2],
];
function swearScore(text){
  const t = ' ' + String(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') + ' ';
  let s = 0, hits = 0;
  for (const [w, k] of SWEAR) { const n = t.split(w).length - 1; if (n) { s += k * n; hits += n; } }
  const masked = (t.match(/\b\w\*{2,}\w*/g) || []).length; // "c****" dal riconoscimento vocale
  s += masked * .8; hits += masked;
  return {score: clamp(s / 1.6), hits};
}
function textRage(text){
  const letters = text.replace(/[^a-zA-ZÀ-ú]/g, '');
  const caps = letters.length > 3 ? letters.replace(/[^A-ZÀ-Ý]/g, '').length / letters.length : 0;
  const excl = (text.match(/[!?]/g) || []).length;
  return clamp(swearScore(text).score * .8 + caps * .25 + Math.min(excl, 6) * .04);
}
// dBFS del microfono (da -90 a 0) trasformati in "decibel" indicativi
const toDb = dbfs => Math.round(clamp(100 + dbfs, 0, 110));
function voiceRage(text, loudDbfs){
  const loud = clamp((loudDbfs + 42) / 34);   // -42 dBFS = calmo, -8 dBFS = urlo
  return clamp(loud * .65 + swearScore(text).score * .55);
}
const rageWord = (r, sex) => { const w = r < .15 ? 'calm' : r < .35 ? 'seccat' : r < .55 ? 'nervos' : r < .75 ? 'arrabbiat' : r < .9 ? 'furios' : 'esplos'; return w + (sex === 'f' ? 'a' : 'o'); };
// testi al maschile o al femminile
const gx = (sex, m, f) => sex === 'f' ? f : m;
const sexIcon = sex => sex === 'f' ? '👩' : sex === 'm' ? '👨' : '';
const DECAY = 60000; // la rabbia si sgonfia in circa un minuto

/* ---------- mappa ---------- */
const map = L.map('map', {zoomControl: false, worldCopyJump: true}).setView([42.3, 12.6], 6);
L.control.zoom({position: 'bottomleft'}).addTo(map);
const OSM = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
// Stile "videogioco": strade vere (OpenStreetMap, tile vettoriali OpenFreeMap) con colori pieni e bordi scuri.
const ROAD = {motorway: '#ff6b4a', trunk: '#ff9f43', primary: '#ffd23f', secondary: '#fff27a', tertiary: '#ffffff', minor: '#ffffff', service: '#f3efe2'};
const roadSize = {motorway: 1.4, trunk: 1.25, primary: 1.15, secondary: 1, tertiary: .9, minor: .75, service: .45};
const byClass = (obj, def) => ['match', ['get', 'class'], ...Object.entries(obj).flat(), def];
const widthBy = (extra) => ['interpolate', ['exponential', 1.6], ['zoom'],
  5, ['*', byClass(roadSize, .4), .4 + extra * .2], 10, ['*', byClass(roadSize, .4), 1.2 + extra * .6],
  14, ['*', byClass(roadSize, .4), 6 + extra * 2], 17, ['*', byClass(roadSize, .4), 26 + extra * 5], 20, ['*', byClass(roadSize, .4), 110 + extra * 14]];
const ROADS = ['in', ['get', 'class'], ['literal', Object.keys(ROAD)]];
const FONT = ['Noto Sans Bold'];
const GAME_STYLE = {
  version: 8,
  glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sources: {omt: {type: 'vector', url: 'https://tiles.openfreemap.org/planet',
    attribution: '<a href="https://openfreemap.org">OpenFreeMap</a> &copy; <a href="https://www.openmaptiles.org/">OpenMapTiles</a> ' + OSM}},
  layers: [
    {id: 'bg', type: 'background', paint: {'background-color': '#8fd16a'}},
    {id: 'landcover', type: 'fill', source: 'omt', 'source-layer': 'landcover', paint: {'fill-color': ['match', ['get', 'class'],
      'wood', '#4fa64a', 'forest', '#4fa64a', 'grass', '#7fc95a', 'farmland', '#b5dc6e', 'sand', '#ffe08a', 'rock', '#c9c3b5', 'ice', '#ffffff', 'wetland', '#7fd0b0', '#8fd16a']}},
    {id: 'landuse', type: 'fill', source: 'omt', 'source-layer': 'landuse', paint: {'fill-color': ['match', ['get', 'class'],
      'residential', '#b9e58f', 'industrial', '#d8d1c0', 'commercial', '#f6c9a8', 'retail', '#f6c9a8', 'school', '#ffe39a', 'hospital', '#ffc4c4',
      'cemetery', '#a8cf8e', 'stadium', '#7fc95a', 'pitch', '#64b94a', 'railway', '#d8d1c0', '#a9de7d'], 'fill-opacity': .9}},
    {id: 'park', type: 'fill', source: 'omt', 'source-layer': 'park', paint: {'fill-color': '#5fbf48'}},
    {id: 'water', type: 'fill', source: 'omt', 'source-layer': 'water', paint: {'fill-color': '#4cc2ff', 'fill-outline-color': '#2a8fd6'}},
    {id: 'waterway', type: 'line', source: 'omt', 'source-layer': 'waterway', paint: {'line-color': '#4cc2ff', 'line-width': ['interpolate', ['linear'], ['zoom'], 8, 1, 16, 6]}},
    {id: 'building', type: 'fill', source: 'omt', 'source-layer': 'building', minzoom: 14,
      paint: {'fill-color': '#ffe9b8', 'fill-outline-color': '#e09a4a', 'fill-translate': [-2, -2]}},
    {id: 'building-shadow', type: 'line', source: 'omt', 'source-layer': 'building', minzoom: 15, paint: {'line-color': '#d98b3f', 'line-width': 1.5}},
    {id: 'path', type: 'line', source: 'omt', 'source-layer': 'transportation', minzoom: 14,
      filter: ['in', ['get', 'class'], ['literal', ['path', 'track']]],
      paint: {'line-color': '#c79a5b', 'line-width': ['interpolate', ['linear'], ['zoom'], 14, 1, 18, 4], 'line-dasharray': [2, 1.5]}},
    {id: 'rail', type: 'line', source: 'omt', 'source-layer': 'transportation', minzoom: 10,
      filter: ['==', ['get', 'class'], 'rail'],
      paint: {'line-color': '#6b5d8f', 'line-width': ['interpolate', ['linear'], ['zoom'], 10, 1, 18, 5], 'line-dasharray': [3, 2]}},
    {id: 'road-casing', type: 'line', source: 'omt', 'source-layer': 'transportation', filter: ROADS,
      layout: {'line-cap': 'round', 'line-join': 'round'},
      paint: {'line-color': '#2d2a3e', 'line-width': widthBy(1), 'line-opacity': ['interpolate', ['linear'], ['zoom'], 6, .6, 10, 1]}},
    {id: 'road', type: 'line', source: 'omt', 'source-layer': 'transportation', filter: ROADS,
      layout: {'line-cap': 'round', 'line-join': 'round'},
      paint: {'line-color': byClass(ROAD, '#ffffff'), 'line-width': widthBy(0)}},
    {id: 'road-center', type: 'line', source: 'omt', 'source-layer': 'transportation', minzoom: 15,
      filter: ['in', ['get', 'class'], ['literal', ['motorway', 'trunk', 'primary', 'secondary']]],
      paint: {'line-color': '#ffffff', 'line-width': ['interpolate', ['linear'], ['zoom'], 15, 1, 19, 3], 'line-dasharray': [3, 3], 'line-opacity': .9}},
    {id: 'road-name', type: 'symbol', source: 'omt', 'source-layer': 'transportation_name', minzoom: 14,
      layout: {'symbol-placement': 'line', 'text-field': ['coalesce', ['get', 'name:it'], ['get', 'name']], 'text-font': FONT, 'text-size': 12},
      paint: {'text-color': '#2d2a3e', 'text-halo-color': '#ffffff', 'text-halo-width': 2}},
    {id: 'place', type: 'symbol', source: 'omt', 'source-layer': 'place',
      filter: ['in', ['get', 'class'], ['literal', ['city', 'town', 'village', 'suburb', 'country']]],
      layout: {'text-field': ['coalesce', ['get', 'name:it'], ['get', 'name']], 'text-font': FONT,
        'text-size': ['match', ['get', 'class'], 'country', 18, 'city', 18, 'town', 15, 13]},
      paint: {'text-color': '#1d1b2e', 'text-halo-color': '#ffd23f', 'text-halo-width': 2.5}},
  ]
};
function hasWebGL(){ try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } }
// Mappa unica in stile gioco. Solo se il computer non ha WebGL si usa la mappa standard di OpenStreetMap.
if (window.maplibregl && L.maplibreGL && hasWebGL()) {
  try { L.maplibreGL({style: GAME_STYLE}).addTo(map); }
  catch { L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 19, attribution: OSM}).addTo(map); }
} else L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 19, attribution: OSM}).addTo(map);

/* ---------- stato ---------- */
const ME = store.get('aa.me', null) || {
  id: (crypto.randomUUID?.() || String(Math.random()).slice(2)),
  name: '',
  model: 'citycar', color: '#3aa0ff', sex: ''
};
const cars = new Map();   // id -> {data, marker, rage, rageT, msg, bot}
let online = false, located = false, myPos = null, lastSent = 0;
let logged = false;
let favs = store.get('aa.favs', []);
const lc = s => String(s || '').toLowerCase();
const feed = [];

/* ---------- marker ---------- */
function rageNow(c){ return c.rage * Math.exp(-(Date.now() - c.rageT) / DECAY); }
function carHtml(c){
  return `<div class="car-wrap">
    <div class="steam"><i></i><i></i><i></i></div>
    <div class="car-rot"><div class="car-shake"></div></div>
    <div class="car-name ${c.data.id === ME.id ? 'me' : ''}"></div>
    <div class="bubble-slot"></div>
  </div>`;
}
function ensureMarker(c){
  if (c.marker) return;
  c.marker = L.marker([c.data.lat, c.data.lng], {
    icon: L.divIcon({className: 'car-icon', html: carHtml(c), iconSize: [0, 0]}),
    zIndexOffset: c.data.id === ME.id ? 1000 : 0, keyboard: false
  }).addTo(map);
  c.marker.on('click', () => openCarPopup(c));
  c.drawnRage = -1;
  paint(c, true);
}
function paint(c, force){
  const el = c.marker?.getElement(); if (!el) return;
  const r = rageNow(c) + (c.live || 0);
  const rr = clamp(r);
  if (force || Math.abs(rr - c.drawnRage) > .03 || c.drawnModel !== c.data.model + c.data.color) {
    el.querySelector('.car-shake').innerHTML = carSVG(c.data.model, c.data.color, rr);
    c.drawnRage = rr; c.drawnModel = c.data.model + c.data.color;
  }
  const sh = el.querySelector('.car-shake');
  sh.style.setProperty('--a', (rr * 5).toFixed(2) + 'px');
  sh.style.setProperty('--r', (rr * 9).toFixed(1) + 'deg');
  sh.style.setProperty('--d', (0.34 - rr * .24).toFixed(2) + 's');
  sh.style.setProperty('--play', rr > .06 ? 'running' : 'paused');
  el.querySelector('.car-rot').style.transform = `rotate(${c.data.heading || 0}deg)`;
  el.querySelector('.steam').style.opacity = rr > .6 ? 1 : 0;
  const lv = c.data.id === ME.id ? ME.lvl : c.data.lvl;
  el.querySelector('.car-name').textContent = (king && king.id === c.data.id ? '👑 ' : '') + c.data.name + (lv > 1 ? ' · L' + lv : '') + (c.bot ? ' · prova' : '');
}
function showBubble(c, m){
  const el = c.marker?.getElement(); if (!el) return;
  const slot = el.querySelector('.bubble-slot');
  const b = document.createElement('div');
  b.className = 'bubble' + (m.audio ? ' audio' : '') + (m.to ? ' private' : m.rage > .75 ? ' furious' : m.rage > .4 ? ' angry' : '');
  b.textContent = (m.to ? '🔒 ' : '') + (m.text || (m.audio ? 'Messaggio vocale' : '…'));
  if (m.audio && m.db) { const d = document.createElement('span'); d.className = 'db'; d.textContent = m.db + ' dB'; b.append(d); }
  b.title = m.audio ? 'Tocca per ascoltare' : 'Tocca per ridurre o ingrandire';
  b.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('.vote')) return; bubbleClick(b, m); });
  if (!m.to) b.append(voteBar(m));
  slot.replaceChildren(b);
  c.msg = m;
  clearTimeout(c.miniT);
  c.miniT = setTimeout(() => b.classList.add('mini'), 25000); // dopo un po' resta impresso in piccolo
}
let player = null;
async function play(m, b){
  if (!m.audio) return;
  if (player) { player.pause(); document.querySelectorAll('.bubble.playing').forEach(x => x.classList.remove('playing')); }
  let src = m.audio;
  if (src === true) { // il vocale si scarica solo quando qualcuno lo vuole ascoltare
    try { src = m.audio = (await db.ref('audio/' + m.mid).once('value')).val(); } catch { src = null; }
    if (!src) { toast('Audio non disponibile'); return; }
  }
  player = new Audio(src);
  b?.classList.add('playing');
  player.onended = player.onerror = () => b?.classList.remove('playing');
  player.play().catch(() => { b?.classList.remove('playing'); toast('Audio non disponibile'); });
}
function bubbleClick(b, m){
  if (m.audio) { b.classList.remove('mini'); play(m, b); }
  else b.classList.toggle('mini');
}

function upsertCar(d, opts = {}){
  let c = cars.get(d.id);
  if (!c) {
    c = {data: d, rage: d.rage || 0, rageT: Date.now(), bot: !!opts.bot}; cars.set(d.id, c);
    if (d.id !== ME.id && isFav(d.name) && !opts.quiet) { toast(`★ ${d.name} è in strada`); notify('★ ' + d.name + ' è in strada', 'Vai a fargli sentire il clacson'); }
    renderFavs();
  }
  else { c.data = {...c.data, ...d}; if (d.rage != null && d.rage > rageNow(c)) { c.rage = d.rage; c.rageT = Date.now(); } }
  if (d.lat == null) return c;
  ensureMarker(c);
  c.marker.setLatLng([c.data.lat, c.data.lng]);
  paint(c);
  updateCount();
  return c;
}
function removeCar(id){ const c = cars.get(id); if (!c) return; c.marker?.remove(); cars.delete(id); updateCount(); renderFavs(); }
function updateCount(){
  let n = 0, hot = 0; for (const c of cars.values()) { if (c.data.lat == null) continue; n++; if (rageNow(c) > .55) hot++; }
  $('count').innerHTML = `${n} ${n === 1 ? 'auto' : 'auto'} in strada${hot ? ` · <b>${hot} furios${hot === 1 ? 'a' : 'e'}</b>` : ''}`;
}

/* ---------- voti: 👍 e 😂 ---------- */
const msgsById = new Map();
function voteBar(m){
  const v = document.createElement('span'); v.className = 'votes';
  v.dataset.mid = m.mid;
  v.innerHTML = voteHtml(m);
  v.addEventListener('click', e => { const b = e.target.closest('.vote'); if (b) { e.stopPropagation(); vote(m, b.dataset.k); } });
  return v;
}
const voteHtml = m => ['up', 'lol'].map(k => `<button type="button" class="vote ${m.myVote === k ? 'on' : ''}" data-k="${k}" aria-label="${k === 'up' ? 'Mi piace' : 'Mi fa ridere'}">${k === 'up' ? '👍' : '😂'} ${m[k] || 0}</button>`).join('');
function refreshVotes(m){
  document.querySelectorAll(`.votes[data-mid="${CSS.escape(m.mid)}"]`).forEach(v => v.innerHTML = voteHtml(m));
}
async function vote(m, k){
  if (m.id === ME.id) { toast('Non puoi votarti da solo 😏'); return; }
  if (m.myVote) { toast('Hai già votato questo sclero'); return; }
  m.myVote = k; m[k] = (m[k] || 0) + 1; m.score = (m.score || 0) + 1; refreshVotes(m); bumpDay('votes');
  if (!online || m.bot || !m.mid) return;
  try {
    const r = await db.ref(`votes/${m.mid}/${ME.id}`).transaction(cur => cur ? undefined : k);
    if (!r.committed) { m[k]--; m.score--; refreshVotes(m); toast('Hai già votato questo sclero'); return; }
    await db.ref(`msgs/${m.mid}/${k}`).transaction(n => (n || 0) + 1);
    await db.ref(`msgs/${m.mid}/score`).transaction(n => (n || 0) + 1);
  } catch { toast('Voto non riuscito'); }
}

/* ---------- feed ---------- */
function addFeed(m){
  if (feed.some(x => x.mid === m.mid)) return;
  feed.unshift(m); feed.sort((a, b) => (b.t || 0) - (a.t || 0)); if (feed.length > 80) feed.pop();
  renderFeed();
}
function renderFeed(){
  if (!feed.length) { $('list').innerHTML = '<div class="empty">Ancora silenzio. Rompilo tu.</div>'; return; }
  $('list').innerHTML = feed.map((m, i) => `<div class="item ${m.to ? 'private' : ''}" data-i="${i}" role="button" tabindex="0">
    ${carSVG(m.model, m.color, m.rage)}
    <div><div class="who"><span>${esc(m.name)}${m.bot ? ' · prova' : ''}</span><span>${ago(m.t)}</span></div>
    <div class="txt">${esc(m.text || 'Messaggio vocale')}</div>
    <div class="meta">${m.to ? '' : `<span class="votes" data-mid="${esc(m.mid)}">${voteHtml(m)}</span><button type="button" class="tag share" aria-label="Condividi">📤</button>`}${m.bot || m.hidden && !isAdmin ? '' : m.id === ME.id ? (m.to ? '' : '<button type="button" class="tag mine-del" aria-label="Cancella il mio messaggio">🗑</button>') : `<button type="button" class="tag flag" aria-label="Segnala">🚩</button>${isAdmin && !m.to ? '<button type="button" class="tag adm-del" aria-label="Cancella come moderatore">🛡️🗑</button>' : ''}`}${m.city ? `<span class="tag">📍 ${esc(m.city)}</span>` : ''}${m.to ? `<span class="tag priv">🔒 ${m.id === ME.id ? 'a ' + esc(m.toName) : 'privato per te'}</span>` : ''}${m.audio ? '<span class="tag">▶ ascolta</span>' : ''}${m.db ? `<span class="tag">${m.db} dB</span>` : ''}<span class="tag ${m.rage > .55 ? 'hot' : ''}">${rageWord(m.rage, m.sex)}</span></div></div></div>`).join('');
}
$('list').addEventListener('click', e => {
  const it = e.target.closest('.item'); if (!it) return;
  const m = feed[+it.dataset.i]; if (!m) return;
  const vb = e.target.closest('.vote'); if (vb) { vote(m, vb.dataset.k); return; }
  if (e.target.closest('.share')) { if (!m.hidden) shareSclero(m); return; }
  if (e.target.closest('.flag')) { openReport({kind: m.to ? 'dm' : 'msg', key: m.mid, author: m.id, name: m.name, text: m.text, audio: !!m.audio}); return; }
  if (e.target.closest('.mine-del')) { modDelete(m.mid).then(() => toast('Messaggio cancellato')).catch(() => toast('Non riesco a cancellarlo')); return; }
  if (e.target.closest('.adm-del')) { modDelete(m.mid).then(() => toast('🛡️ Rimosso')).catch(e => toast('Errore: ' + (e.code || e))); return; }
  lookAt([m.lat, m.lng], Math.max(map.getZoom(), 16), {duration: 1.2});
  if (m.audio && !m.hidden) play(m);
});
$('list').addEventListener('keydown', e => { if (e.key === 'Enter') e.target.closest('.item')?.click(); });
setInterval(renderFeed, 30000);

function receiveMsg(m, opts = {}){
  m.bot = m.bot || opts.bot;
  if (m.mid) { const old = msgsById.get(m.mid); if (old) return; msgsById.set(m.mid, m); }
  const fresh = Date.now() - (m.t || Date.now()) < 5 * 60000;
  if (m.to && m.id !== ME.id && fresh) { toast(`🔒 Messaggio privato da ${m.name}`); if (m.t > loginAt) notify('🔒 ' + m.name, m.text || 'Messaggio privato'); }
  const c = cars.get(m.id);
  if (c && fresh) { if (m.rage > rageNow(c)) { c.rage = m.rage; c.rageT = Date.now(); } showBubble(c, m); paint(c, true); }
  addFeed(m);
  if (!m.to && !m.bot) todayMsgs.set(m.mid || String(Math.random()), m), scheduleKing();
  if (m.id === ME.id && m.rage > .6) navigator.vibrate?.([80, 40, 120 * m.rage]);
}

function dropMsg(mid){
  const m = msgsById.get(mid); msgsById.delete(mid); todayMsgs.delete(mid);
  const i = feed.findIndex(x => x.mid === mid); if (i >= 0) { feed.splice(i, 1); renderFeed(); }
  if (m) { const c = cars.get(m.id); if (c?.msg?.mid === mid) { c.marker?.getElement()?.querySelector('.bubble-slot')?.replaceChildren(); c.msg = null; } }
}
/* ---------- rete: Firebase (Authentication + Realtime Database) ---------- */
// La configurazione sta in firebase-config.js. Senza configurazione la pagina va in modalità prova, solo sul tuo schermo.
const CFG = window.FIREBASE_CONFIG;
const QS = new URLSearchParams(location.search);
const MODEL_IDS = Object.keys(MODELS), COLOR_RE = /^#[0-9a-f]{6}$/i;
const num = (v, lo, hi, d = 0) => { v = Number(v); return Number.isFinite(v) ? clamp(v, lo, hi) : d; };
const str = (v, n) => String(v ?? '').slice(0, n);
function cleanCar(d){
  const lat = Number(d.lat), lng = Number(d.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  return {id: str(d.id, 64), name: str(d.name, 20) || 'Anonimo', model: MODEL_IDS.includes(d.model) ? d.model : 'citycar',
    color: COLOR_RE.test(d.color) ? d.color : '#3aa0ff', lat: clamp(lat, -90, 90), lng: clamp(lng, -180, 180),
    heading: num(d.heading, -360, 360), rage: num(d.rage, 0, 1), city: str(d.city, 60), lvl: num(d.lvl, 1, 99, 1), sex: d.sex === 'f' || d.sex === 'm' ? d.sex : ''};
}
function cleanMsg(m){
  const c = cleanCar(m); if (!c) return null;
  return sanitizeIn({...c, mid: str(m.mid, 64), text: str(m.text, 280), audio: m.audio === true ? true : null, db: num(m.db, 0, 120), rage: num(m.rage, 0, 1),
    t: num(m.t, 0, 9e15, Date.now()), up: num(m.up, 0, 1e9), lol: num(m.lol, 0, 1e9), score: num(m.score, 0, 1e9),
    nfl: num(m.nfl, 0, 1e6), from: str(m.from || '', 128)});
}
let db = null, auth = null, TS = null, loginAt = 0;
let serverReady = new Promise(ok => { window.__ready = ok; });
function connect(){
  if (!CFG || !window.firebase) { offline(); window.__ready(false); return; }
  firebase.initializeApp(CFG);
  auth = firebase.auth(); db = firebase.database(); TS = firebase.database.ServerValue.TIMESTAMP;
  if (QS.has('emu')) { auth.useEmulator('http://localhost:9099', {disableWarnings: true}); db.useEmulator('localhost', 9000); window.__auth = auth; window.__db = db; }
  online = true;
  let first = true;
  auth.onAuthStateChanged(async u => {
    if (!u) { pendingUser = null; if (!first) showWho(); }
    else if (!registering) await signedIn(u);
    if (first) { first = false; window.__ready(true); }
  });
}
/* pseudonimi unici: names/<pseudonimo in minuscolo> = uid del proprietario */
let pendingUser = null, registering = false;
async function claimName(uid, name){
  const ref = db.ref('names/' + lc(name));
  const cur = (await ref.once('value')).val();
  if (cur === uid) return true;
  if (cur) return false;
  try { await ref.set(uid); return true; } catch { return false; }
}
/* un account alla volta: se entri da un altro telefono o scheda, qui ti fermi */
const SESS = Math.random().toString(36).slice(2, 12);
let sessRef = null;
function watchSession(uid){
  if (sessRef) return;
  sessRef = db.ref('users/' + uid + '/sess');
  sessRef.set(SESS).then(() => sessRef.on('value', s => { if (s.val() && s.val() !== SESS) kicked(); })).catch(() => {});
}
function kicked(){
  if (!logged) return;
  logged = false;
  try { db.ref('cars/' + ME.id).onDisconnect().cancel(); sessRef.off(); db.goOffline(); } catch {}
  const c = cars.get(ME.id); if (c) removeCar(ME.id);
  $('kicked').querySelector('b').textContent = gx(ME.sex, 'Sei entrato', 'Sei entrata') + ' da un altro dispositivo';
  $('kicked').hidden = false;
}
function offline(){ online = false; toast('Database non configurato: modalità prova, solo sul tuo schermo'); }
async function signedIn(u){
  const snap = await db.ref('users/' + u.uid).once('value');
  const prof = snap.val() || {};
  if (!prof.name && !u.providerData.some(p => p.providerId === 'google.com')) { await auth.signOut(); return; } // registrazione a metà: si rifà dal garage
  if (!prof.name) { // account Google nuovo: manca ancora lo pseudonimo
    pendingUser = u; logged = false; showWho();
    $('garage').classList.remove('hide');
    $('err').textContent = ''; toast('Ciao! Ora scegli il tuo pseudonimo e parti');
    return;
  }
  // ogni pseudonimo appartiene a un solo account (vale anche per i vecchi account)
  if (!(await claimName(u.uid, prof.name))) {
    await auth.signOut(); $('err').textContent = `Lo pseudonimo ${prof.name} è già di un altro account.`; return;
  }
  pendingUser = null;
  ME.id = u.uid; ME.name = prof.name; logged = true; loginAt = Date.now();
  watchSession(u.uid);
  if (ME.sex && prof.sex !== ME.sex) db.ref('users/' + u.uid + '/sex').set(ME.sex).catch(() => {});
  else if (!ME.sex && prof.sex) { ME.sex = prof.sex; renderGarage(); }
  favs = [...new Set([...Object.values(prof.favs || {}), ...favs])];
  PROF = prof;
  if (prof.blocks) { blocks = {...prof.blocks, ...blocks}; store.set('scl.blocks', blocks); }
  store.set('aa.me', ME); saveFavs(); showWho(); watchBan(); saveTerms(); checkAdmin(); listen(); afterLogin(); janitor();
}
let listening = false;
function listen(){
  if (listening) return; listening = true;
  const fresh = t => Date.now() - (t || 0) < 3 * 60000;
  const onCar = s => { if (s.key === ME.id || isBlocked(s.key)) return; const v = s.val() || {}; if (!fresh(v.t)) return; const c = cleanCar({...v, id: s.key}); if (c) upsertCar(c).seen = Date.now(); };
  const cr = db.ref('cars');
  cr.on('child_added', onCar); cr.on('child_changed', onCar);
  cr.on('child_removed', s => s.key !== ME.id && removeCar(s.key));
  const mr = db.ref('msgs').orderByChild('t').limitToLast(40);
  mr.on('child_added', s => { const m = cleanMsg({...s.val(), id: s.val().uid, mid: s.key}); if (m && !isBlocked(m.id)) receiveMsg(m); });
  mr.on('child_removed', s => dropMsg(s.key));
  mr.on('child_changed', s => { const m = msgsById.get(s.key); if (!m) return; const v = s.val(); m.up = num(v.up, 0, 1e9); m.lol = num(v.lol, 0, 1e9); m.score = num(v.score, 0, 1e9); refreshVotes(m);
    const n = num(v.nfl, 0, 1e6); if (n !== m.flags) { m.nfl = n; const was = m.hidden; sanitizeIn(m); if (m.hidden !== was) { renderFeed(); const c = cars.get(m.id); if (c?.msg?.mid === m.mid) showBubble(c, m); } } });
  db.ref('dms/' + ME.id).orderByChild('t').limitToLast(30).on('child_added', s => {
    const v = s.val(); const m = cleanMsg({...v, id: v.from, mid: s.key}); if (!m || isBlocked(m.id)) { if (m) s.ref.remove(); return; }
    m.to = ME.id; m.toName = ME.name; receiveMsg(m);
  });
  db.ref('honks/' + ME.id).on('child_added', s => {
    const v = s.val() || {}; s.ref.remove();
    if (Date.now() - (v.t || 0) > 60000 || isBlocked(v.from)) return;
    gotHonk(str(v.from, 64), str(v.name, 20));
  });
  // presenza: quando chiudi la pagina la tua auto sparisce da sola
  db.ref('.info/connected').on('value', s => { if (s.val() === true) { db.ref('cars/' + ME.id).onDisconnect().remove(); sendCar(true); } });
  loadToday();
}
function sendCar(force){
  if (!online || !myPos || !logged || !db) return;
  if (!force && Date.now() - lastSent < 1500) return;
  lastSent = Date.now();
  const me = cars.get(ME.id);
  db.ref('cars/' + ME.id).set({name: ME.name, model: ME.model, color: ME.color, lat: +myPos[0].toFixed(4), lng: +myPos[1].toFixed(4),
    heading: Math.round(me?.data.heading || 0), rage: me ? +rageNow(me).toFixed(2) : 0, city: ME.city || '', lvl: ME.lvl || 1, sex: ME.sex || 'm', t: TS}).catch(() => {});
}
setInterval(() => sendCar(true), 30000);
// chi non si fa sentire da più di tre minuti è uscito
setInterval(() => { const old = Date.now() - 190000; for (const [id, c] of cars) if (id !== ME.id && !c.bot && (c.seen || 0) < old) removeCar(id); }, 15000);

/* città per la classifica e la mappa dell'ira (OpenStreetMap Nominatim, una richiesta ogni tanto) */
let cityAt = null;
async function updateCity(){
  if (!myPos || (cityAt && map.distance(cityAt, myPos) < 3000)) return;
  cityAt = myPos;
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=10&accept-language=it&lat=${myPos[0].toFixed(3)}&lon=${myPos[1].toFixed(3)}`);
    const j = await r.json(), a = j.address || {};
    ME.city = str(a.city || a.town || a.village || a.municipality || a.county || '', 60);
    sendCar(true);
  } catch {}
}

/* ---------- la mia auto e la posizione ---------- */
function bearing(a, b){
  const toR = d => d * Math.PI / 180, y = Math.sin(toR(b[1] - a[1])) * Math.cos(toR(b[0])),
        x = Math.cos(toR(a[0])) * Math.sin(toR(b[0])) - Math.sin(toR(a[0])) * Math.cos(toR(b[0])) * Math.cos(toR(b[1] - a[1]));
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}
function setMyPos(lat, lng, heading){
  const prev = myPos; myPos = [lat, lng];
  let h = cars.get(ME.id)?.data.heading || 0;
  if (Number.isFinite(heading)) h = heading;
  else if (prev && map.distance(prev, myPos) > 4) h = bearing(prev, myPos);
  upsertCar({id: ME.id, name: ME.name, model: ME.model, color: ME.color, sex: ME.sex, lat, lng, heading: h});
  sendCar(); updateCity();
}
const RANDOM_SPOTS = [[45.4642,9.1900],[41.9028,12.4964],[40.8518,14.2681],[45.0703,7.6869],[43.7696,11.2558],[44.4949,11.3426],[38.1157,13.3615],[45.4384,10.9916],[41.1171,16.8719],[45.4064,11.8768]];
async function start(useGeo){
  if (needTerms()) return;
  if (!(await ensureLogin())) return;
  await saveTerms();
  $('garage').classList.add('hide');
  store.set('aa.me', ME);
  const fallback = () => {
    const s = RANDOM_SPOTS[Math.floor(Math.random() * RANDOM_SPOTS.length)];
    setMyPos(s[0] + (Math.random() - .5) * .01, s[1] + (Math.random() - .5) * .01);
    map.setView(myPos, 16); setFollow(true);
    spawnBots();
  };
  if (!useGeo || !navigator.geolocation) { if (!myPos) fallback(); else refreshMe(); located = true; return; }
  if (myPos && located) { refreshMe(); return; }
  toast('Cerco la tua posizione…');
  let first = true;
  navigator.geolocation.watchPosition(p => {
    setMyPos(p.coords.latitude, p.coords.longitude, p.coords.speed > 1 ? p.coords.heading : NaN);
    if (p.coords.speed != null) setDriving(p.coords.speed > 4);
    if (first) { first = false; map.setView(myPos, 17); setFollow(true); spawnBots(); toast('Eccoti in strada!'); }
    else followMe();
  }, err => {
    if (first) { first = false; toast('Posizione non disponibile: ti metto in un punto a caso'); fallback(); }
  }, {enableHighAccuracy: true, maximumAge: 5000, timeout: 15000});
  located = true;
}
function refreshMe(){
  const c = cars.get(ME.id); if (!c) return;
  c.data = {...c.data, name: ME.name, model: ME.model, color: ME.color, sex: ME.sex};
  paint(c, true); sendCar(true);
}
/* segui la mia auto finché non sposti la mappa a mano; poi resta ferma e compare il pulsante 🎯 */
let following = false, autoMove = false;
function setFollow(on){
  following = on;
  $('recenter').hidden = on || !myPos;
}
function followMe(){
  if (!following || !myPos) return;
  // si sposta solo quando la tua auto sta per uscire dalla parte centrale dello schermo
  const pt = map.latLngToContainerPoint(myPos), sz = map.getSize();
  if (pt.x < sz.x * .25 || pt.x > sz.x * .75 || pt.y < sz.y * .25 || pt.y > sz.y * .75) { autoMove = true; map.panTo(myPos, {animate: true, duration: .6}); }
}
map.on('moveend', () => { autoMove = false; });
// un trascinamento, una rotellina o un pizzico sono tuoi: smetto di seguirti
map.on('dragstart', () => { if (myPos) setFollow(false); });
map.getContainer().addEventListener('wheel', () => { if (myPos) setFollow(false); }, {passive: true});
map.getContainer().addEventListener('touchstart', e => { if (myPos && e.touches.length > 1) setFollow(false); }, {passive: true});
map.on('zoomstart', () => { if (myPos && !autoMove && !flying) setFollow(false); });
let flying = false;
function goToMe(){
  if (!myPos) return toast('Prima scegli l’auto e parti');
  flying = true; setFollow(true);
  map.flyTo(myPos, Math.max(map.getZoom(), 16), {duration: .9});
  map.once('moveend', () => { flying = false; });
}
function lookAt(ll, z, o){ setFollow(false); map.flyTo(ll, z, o); }
$('me').onclick = goToMe;
$('recenter').onclick = goToMe;

/* ---------- messaggi scritti ---------- */
$('composer').addEventListener('submit', async e => {
  e.preventDefault();
  const text = $('text').value.trim();
  if (!text) return;
  if (!myPos) { toast('Prima mettiti in strada'); return; }
  $('text').value = '';
  await sendMsg({text, rage: textRage(text), db: 0});
});
async function sendMsg({text, audioBlob, rage, db: dB, to}){
  if (banned) { toast('Account sospeso'); return false; }
  const target = to ? cars.get(to) : null;
  let audio = audioBlob ? await new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(audioBlob); }) : null;
  if (audio && audio.length > 380000) { toast('Vocale troppo lungo: mando solo il testo'); audio = null; }
  const base = {name: ME.name, model: ME.model, color: ME.color, lat: +myPos[0].toFixed(4), lng: +myPos[1].toFixed(4),
    text, rage: +rage.toFixed(2), db: dB, city: ME.city || '', sex: ME.sex || 'm'};
  if (online && logged && !target?.bot) {
    try {
      if (target) {
        const ref = db.ref('dms/' + target.data.id).push();
        await ref.set({...base, from: ME.id, t: TS});
        receiveMsg({...base, mid: ref.key, id: ME.id, t: Date.now(), to: target.data.id, toName: target.data.name}); // chi scrive lo vede subito
      } else {
        const ref = db.ref('msgs').push();
        if (audio) await db.ref('audio/' + ref.key).set(audio);
        await ref.set({...base, uid: ME.id, audio: !!audio, up: 0, lol: 0, score: 0, t: TS}); // torna a tutti, anche a chi scrive
        const m = msgsById.get(ref.key); if (m && audio) m.audio = audio;
        onSent({rage, db: dB, audio: !!audio});
      }
      return;
    } catch (e) { console.warn(e); toast('Invio non riuscito, lo mostro solo a te'); }
  }
  receiveMsg({...base, mid: 'l' + Math.random(), id: ME.id, t: Date.now(), audio: audioBlob ? URL.createObjectURL(audioBlob) : null,
    to: target?.data.id, toName: target?.data.name, bot: target?.bot});
  if (target?.bot) setTimeout(() => botSay(target.data, true), 1500); // le auto di prova rispondono
}

/* ---------- vocali: volume, trascrizione, rabbia ---------- */
let rec = null;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
$('mic').onclick = () => rec ? stopRec() : startRec();
let recBusy = false;
async function startRec(opts = {}){
  if (!myPos) { toast('Prima mettiti in strada'); return; }
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { toast('Questo browser non registra audio'); return; }
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: false, noiseSuppression: false, autoGainControl: false}}); }
  catch { toast('Serve il permesso del microfono'); return; }
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const an = ctx.createAnalyser(); an.fftSize = 2048;
  ctx.createMediaStreamSource(stream).connect(an);
  const buf = new Float32Array(an.fftSize);
  const type = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].find(t => MediaRecorder.isTypeSupported?.(t)) || '';
  const mr = new MediaRecorder(stream, {...(type ? {mimeType: type} : {}), audioBitsPerSecond: 32000});
  const chunks = [];
  mr.ondataavailable = e => e.data.size && chunks.push(e.data);
  rec = {stream, ctx, an, buf, mr, chunks, levels: [], t0: Date.now(), text: '', interim: '', auto: !!opts.auto, lastLoud: Date.now()};
  if (SR) {
    try {
      const sr = new SR(); sr.lang = 'it-IT'; sr.continuous = true; sr.interimResults = true;
      sr.onresult = e => { let fin = '', mid = ''; for (const r of e.results) (r.isFinal ? (fin += r[0].transcript + ' ') : (mid += r[0].transcript)); rec && (rec.text = fin, rec.interim = mid); };
      sr.onerror = () => {};
      sr.start(); rec.sr = sr;
    } catch {}
  }
  mr.start();
  $('mic').classList.add('rec'); $('mic').querySelector('.t').textContent = 'Basta';
  $('meter').classList.add('on'); $('mlive').textContent = SR ? '' : 'Trascrizione non disponibile in questo browser';
  loopRec();
}
function loopRec(){
  if (!rec) return;
  rec.an.getFloatTimeDomainData(rec.buf);
  let s = 0; for (const v of rec.buf) s += v * v;
  const dbfs = 20 * Math.log10(Math.sqrt(s / rec.buf.length) + 1e-9);
  rec.levels.push(dbfs);
  const sec = (Date.now() - rec.t0) / 1000;
  const txt = (rec.text + rec.interim).trim();
  const live = voiceRage(txt, dbfs);
  $('mbar').style.width = clamp((dbfs + 60) / 55) * 100 + '%';
  $('mdb').textContent = toDb(dbfs) + ' dB';
  $('mrage').textContent = rageWord(live, ME.sex);
  $('mtime').textContent = `0:${String(Math.floor(sec)).padStart(2, '0')}`;
  if (SR) $('mlive').textContent = txt || 'Ti ascolto…';
  const me = cars.get(ME.id); if (me) { me.live = live * .8; paint(me); }
  if (dbfs > -38) rec.lastLoud = Date.now();
  if (sec >= 20 || (rec.auto && (sec >= 15 || (sec > 1.5 && Date.now() - rec.lastLoud > 1600)))) { stopRec(); return; }
  requestAnimationFrame(loopRec);
}
async function stopRec(){
  const r = rec; if (!r) return; rec = null;
  $('mic').classList.remove('rec'); $('mic').querySelector('.t').textContent = 'Urla';
  $('meter').classList.remove('on');
  const done = new Promise(ok => r.mr.onstop = ok);
  r.mr.stop(); r.sr?.stop();
  await done;
  await new Promise(ok => setTimeout(ok, 400)); // ultimo pezzo di trascrizione
  r.stream.getTracks().forEach(t => t.stop()); r.ctx.close();
  const me = cars.get(ME.id); if (me) me.live = 0;
  const lv = r.levels.filter(Number.isFinite).sort((a, b) => a - b);
  const loud = lv.length ? lv[Math.floor(lv.length * .92)] : -90; // il picco "vero", senza i colpi isolati
  const text = (r.text + r.interim).trim();
  const blob = new Blob(r.chunks, {type: r.mr.mimeType || 'audio/webm'});
  if ((Date.now() - r.t0) < 600 || !blob.size) { toast('Troppo corto'); return; }
  if (r.auto && !text && loud < -30) { toast('Falso allarme, niente vocale'); return; }
  await sendMsg({text, audioBlob: blob, rage: voiceRage(text, loud), db: toDb(loud)});
}

/* ---------- auto di prova ---------- */
const BOT_LINES = [
  ['Ma chi ti ha dato la patente?!', .7], ['Sono fermo qui da mezz’ora…', .25], ['MUOVITI!!!', .6], ['Che bella giornata, nessun problema', .02],
  ['Mannaggia a sto semaforo', .4], ['Ma vaffanculo, la freccia è un optional?', .95], ['Doppia fila, come sempre', .35],
  ['Porca miseria, ancora lavori in corso', .5], ['Li mortacci tua!!!', 1], ['Respira… respira…', .1], ['Idiota, la rotonda si fa a destra!', .75],
];
let bots = [], botTimer = null, botsOn = store.get('scl.bots', false);
function spawnBots(){
  clearBots();
  if (!botsOn || !myPos) return;
  const names = ['Panda Nervosa','Furgoncino Zen','Rosso Fuoco','Nonno al Volante','Taxi Tonante','Biscotto','Turbo Tina'];
  const models = Object.keys(MODELS), colors = ['#ffd23f','#7be07b','#ff8fc7','#ffffff','#b48cff','#ff9a3d','#22c3b5'];
  bots = names.slice(0, 6).map((n, i) => {
    const d = {id: 'bot' + i, name: n, model: models[i % models.length], color: colors[i], heading: Math.random() * 360,
      lat: myPos[0] + (Math.random() - .5) * .006, lng: myPos[1] + (Math.random() - .5) * .008};
    upsertCar(d, {bot: true}); return d;
  });
  botTimer = setInterval(stepBots, 1000);
  setTimeout(() => botSay(), 2500);
}
function stepBots(){
  for (const d of bots) {
    if (Math.random() < .08) d.heading = (d.heading + (Math.random() - .5) * 120 + 360) % 360;
    const v = .00004 * (Math.random() < .3 ? 0 : 1); // a volte fermi nel traffico
    d.lat += Math.cos(d.heading * Math.PI / 180) * v; d.lng += Math.sin(d.heading * Math.PI / 180) * v * 1.35;
    if (myPos && map.distance(myPos, [d.lat, d.lng]) > 700) d.heading = bearing([d.lat, d.lng], myPos);
    upsertCar({...d});
  }
  if (Math.random() < .1) botSay();
}
function botSay(who, privately){
  if (!bots.length) return;
  const d = who || bots[Math.floor(Math.random() * bots.length)], [text, rage] = BOT_LINES[Math.floor(Math.random() * BOT_LINES.length)];
  receiveMsg({mid: 'b' + Math.random(), id: d.id, name: d.name, model: d.model, color: d.color, lat: d.lat, lng: d.lng, text, rage, db: rage > .5 ? Math.round(70 + rage * 30) : 0, t: Date.now(),
    ...(privately ? {to: ME.id, toName: ME.name} : {})}, {bot: true});
}
function clearBots(){
  clearInterval(botTimer); bots.forEach(d => removeCar(d.id)); bots = [];
  for (let i = feed.length - 1; i >= 0; i--) if (feed[i].bot) feed.splice(i, 1);
  renderFeed();
}
function syncBotsBtn(){ $('botsBtn').textContent = 'Prova: ' + (botsOn ? 'sì' : 'no'); $('botsBtn').setAttribute('aria-pressed', botsOn); }
$('botsBtn').onclick = () => { botsOn = !botsOn; store.set('scl.bots', botsOn); syncBotsBtn(); botsOn ? spawnBots() : clearBots(); };
syncBotsBtn();

/* la rabbia si sgonfia col tempo */
setInterval(() => { for (const c of cars.values()) paint(c); updateCount(); }, 1000);

/* ---------- garage ---------- */
const COLORS = ['#3aa0ff','#ffd23f','#ff4d3d','#7be07b','#ff8fc7','#b48cff','#ffffff','#2b2b38','#ff9a3d','#22c3b5'];
function renderGarage(){
  $('preview').innerHTML = carSVG(ME.model, ME.color);
  $('models').innerHTML = Object.entries(MODELS).map(([k, m]) => `<button type="button" data-m="${k}" aria-pressed="${k === ME.model}">${carSVG(k, ME.color)}${m.label}</button>`).join('');
  $('swatches').innerHTML = COLORS.map(c => `<button type="button" data-c="${c}" style="background:${c}" aria-label="Colore ${c}" aria-pressed="${c === ME.color}"></button>`).join('')
    + `<label>Altro <input type="color" id="custom" value="${ME.color}"></label>`;
  $('custom').oninput = e => { ME.color = e.target.value; renderGarage(); };
  $('sexes').querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === ME.sex));
  $('gtitle').dataset.sex = ME.sex || '';
}
$('sexes').onclick = e => {
  const b = e.target.closest('[data-s]'); if (!b) return;
  ME.sex = b.dataset.s; store.set('aa.me', ME); renderGarage(); $('err').textContent = '';
  if (online && logged && db) db.ref('users/' + ME.id + '/sex').set(ME.sex).catch(() => {});
  refreshMe();
};
$('models').onclick = e => { const b = e.target.closest('[data-m]'); if (b) { ME.model = b.dataset.m; renderGarage(); } };
$('swatches').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { ME.color = b.dataset.c; renderGarage(); } };
$('name').value = ME.name || '';
$('go').onclick = () => start(true);
$('nogeo').onclick = () => start(false);
$('garageBtn').onclick = () => { $('garage').classList.remove('hide'); $('go').textContent = myPos ? 'Torna in strada' : 'Parti da dove sei'; };
$('feedBtn').onclick = () => $('feed').classList.toggle('hide');
if (innerWidth < 700) $('feed').classList.add('hide');
renderGarage();

/* ---------- pseudonimo e accesso ---------- */
function showWho(){
  const pend = !!pendingUser && !logged;
  $('who').hidden = !logged; $('loginBox').hidden = logged; $('loginHint').hidden = logged || pend;
  $('googleBox').hidden = logged || pend;
  $('pw').hidden = pend; $('loginBox').classList.toggle('one', pend);
  $('pendHint').hidden = !pend;
  if (pend) $('pendHint').textContent = `Entrato con Google${pendingUser.email ? ' (' + pendingUser.email + ')' : ''}. Scegli lo pseudonimo che vedranno gli altri: sarà solo tuo.`;
  $('whoName').textContent = 'Sei ' + ME.name + (auth?.currentUser?.providerData?.some(p => p.providerId === 'google.com') ? ' · con Google' : '');
  checkName();
}
/* mentre scrivi ti dico subito se lo pseudonimo è libero */
let nameT = 0;
async function checkName(){
  const el = $('nameState'); if (!el) return;
  const n = $('name').value.trim();
  if (logged || !db || !NAME_OK.test(n)) { el.textContent = ''; el.className = 'nstate'; return; }
  try {
    const owner = (await db.ref('names/' + lc(n)).once('value')).val();
    if (n !== $('name').value.trim()) return;
    if (badName(n) && lc(n) !== ADMIN_NAME) { el.textContent = '✗ pseudonimo non ammesso'; el.className = 'nstate no'; }
    else if (!owner) { el.textContent = '✓ libero'; el.className = 'nstate ok'; }
    else if (pendingUser) { el.textContent = '✗ già preso'; el.className = 'nstate no'; }
    else { el.textContent = 'già registrato: se è tuo, metti la tua password'; el.className = 'nstate warn'; }
  } catch { el.textContent = ''; }
}
$('name').addEventListener('input', () => { clearTimeout(nameT); nameT = setTimeout(checkName, 350); });
async function googleLogin(){
  $('err').textContent = '';
  if (!(await serverReady)) { $('err').textContent = 'Il database non risponde, riprova tra poco.'; return; }
  const prov = new firebase.auth.GoogleAuthProvider();
  prov.setCustomParameters({prompt: 'select_account'});
  try { await auth.signInWithPopup(prov); }
  catch (e) {
    if (/popup-blocked|operation-not-supported/.test(e.code || '')) return auth.signInWithRedirect(prov);
    if (!/popup-closed|cancelled-popup/.test(e.code || '')) $('err').textContent = 'Accesso con Google non riuscito (' + (e.code || e.message) + ')';
  }
}
$('google').onclick = googleLogin;
$('kickBack').onclick = () => location.reload();
// Lo pseudonimo diventa l'account: pseudonimo@sclerometro.app con la password scelta (Firebase Authentication).
const NAME_OK = /^[A-Za-z0-9][A-Za-z0-9_-]{1,18}[A-Za-z0-9]$/;
const mail = n => n.toLowerCase() + '@sclerometro.app';
async function ensureLogin(){
  $('err').textContent = '';
  if (logged) return true;
  const name = $('name').value.trim(), pw = $('pw').value;
  if (!ME.sex) { $('err').textContent = 'Scegli maschio o femmina.'; return false; }
  if (!NAME_OK.test(name)) { $('err').textContent = 'Lo pseudonimo va da 3 a 20 caratteri: lettere senza accenti, numeri, trattino o _.'; return false; }
  if (badName(name) && lc(name) !== ADMIN_NAME) { $('err').textContent = 'Questo pseudonimo non è ammesso: scegline un altro.'; return false; }
  $('go').disabled = $('nogeo').disabled = true; $('err').textContent = 'Controllo lo pseudonimo…';
  try {
    const ok = await serverReady;
    if (!ok) { $('err').textContent = 'Il database non risponde: controlla la connessione e riprova.'; return false; }
    if (pendingUser) { // account Google: registro lo pseudonimo
      const u = pendingUser;
      if (!(await claimName(u.uid, name))) { $('err').textContent = `Lo pseudonimo ${name} è già preso: scegline un altro.`; return false; }
      await db.ref('users/' + u.uid).set({name, sex: ME.sex, t: TS});
      await signedIn(u);
      toast(`${gx(ME.sex, 'Benvenuto', 'Benvenuta')}, ${ME.name}! Pseudonimo registrato.`);
      refreshMe(); $('err').textContent = '';
      return true;
    }
    if (pw.length < 6) { $('err').textContent = 'La password deve avere almeno 6 caratteri.'; return false; }
    let cred, created = false;
    registering = true;
    try { cred = await auth.createUserWithEmailAndPassword(mail(name), pw); created = true; }
    catch (e) {
      if (e.code !== 'auth/email-already-in-use') throw e;
      try { cred = await auth.signInWithEmailAndPassword(mail(name), pw); }
      catch { $('err').textContent = `Lo pseudonimo ${name} è già registrato e la password non è quella giusta.`; return false; }
    }
    if (created || !(await db.ref('users/' + cred.user.uid + '/name').once('value')).exists()) {
      // lo pseudonimo potrebbe essere già di un account Google: in quel caso annullo la registrazione
      if (!(await claimName(cred.user.uid, name))) {
        if (created) { try { await cred.user.delete(); } catch { await auth.signOut(); } } else await auth.signOut();
        $('err').textContent = `Lo pseudonimo ${name} è già preso: scegline un altro.`; return false;
      }
      await db.ref('users/' + cred.user.uid).set({name, sex: ME.sex, t: TS});
    }
    await signedIn(cred.user);
    $('pw').value = ''; $('err').textContent = '';
    toast(created ? `${gx(ME.sex, 'Benvenuto', 'Benvenuta')}, ${ME.name}! Pseudonimo registrato.` : `${gx(ME.sex, 'Bentornato', 'Bentornata')}, ${ME.name}!`);
    refreshMe();
    return true;
  } catch (e) {
    $('err').textContent = e.code === 'auth/network-request-failed' ? 'Connessione assente, riprova.' : 'Accesso non riuscito (' + (e.code || e.message) + ')';
    return false;
  } finally { registering = false; $('go').disabled = $('nogeo').disabled = false; }
}
async function resume(){ await serverReady; if (logged) showWho(); }
$('logout').onclick = async () => {
  if (online && logged) { try { await db.ref('cars/' + ME.id).remove(); await auth.signOut(); } catch {} }
  try { if (sessRef) { sessRef.off(); } } catch {}
  logged = false; pendingUser = null; showWho(); location.reload();
};

/* ---------- preferiti ---------- */
const isFav = n => favs.some(f => lc(f) === lc(n));
function carByName(n){ for (const c of cars.values()) if (c.data.lat != null && lc(c.data.name) === lc(n) && c.data.id !== ME.id) return c; }
function saveFavs(){
  store.set('aa.favs', favs); renderFavs();
  if (online && logged && db) db.ref(`users/${ME.id}/favs`).set(Object.fromEntries(favs.map(f => [lc(f).replace(/[.#$\[\]\/]/g, '_'), f]))).catch(() => {});
}
function toggleFav(n){ const add = !isFav(n); favs = add ? [...favs, n] : favs.filter(f => lc(f) !== lc(n)); saveFavs(); if (add) bumpDay('favs'); }
function renderFavs(){
  const on = favs.filter(f => carByName(f)).length;
  $('favCount').textContent = favs.length ? `${on}/${favs.length}` : '';
  if (!favs.length) { $('favList').innerHTML = '<div class="empty">Nessun preferito. Tocca un’automobilina e premi la stella, o scrivi uno pseudonimo qui sotto.</div>'; return; }
  const rows = favs.map(f => ({f, c: carByName(f)})).sort((a, b) => !!b.c - !!a.c);
  $('favList').innerHTML = rows.map(({f, c}) => `<div class="fav ${c ? 'on' : ''}">
    <span class="dot"></span><span class="n">${esc(f)}<small>${c ? (myPos ? Math.round(map.distance(myPos, [c.data.lat, c.data.lng]) / 100) / 10 + ' km · ' : '') + rageWord(rageNow(c), c.data.sex) : 'non in strada'}</small></span>
    ${c ? `<button class="goto" data-go="${esc(f)}">Vai</button>` : ''}<button class="rm" data-rm="${esc(f)}" aria-label="Togli ${esc(f)} dai preferiti">✕</button></div>`).join('');
}
$('favList').onclick = e => {
  const g = e.target.closest('[data-go]'), r = e.target.closest('[data-rm]');
  if (g) { const c = carByName(g.dataset.go); if (c) { lookAt([c.data.lat, c.data.lng], 17); setTimeout(() => openCarPopup(c), 900); } }
  if (r) toggleFav(r.dataset.rm);
};
$('favAdd').onsubmit = e => { e.preventDefault(); const n = $('favName').value.trim(); if (n.length >= 3 && !isFav(n)) { favs.push(n); saveFavs(); } $('favName').value = ''; };
$('favsBtn').onclick = () => { closeBoard(); $('favs').classList.toggle('hide'); renderFavs(); };
setInterval(renderFavs, 5000);

/* ---------- clic su un'automobilina ---------- */
function openCarPopup(c){
  const d = c.data, mine = d.id === ME.id;
  const box = document.createElement('div'); box.className = 'pop';
  box.innerHTML = `<div class="hd">${carSVG(d.model, d.color, rageNow(c))}<div><b></b><small>${sexIcon(d.sex)} ${rageWord(rageNow(c), d.sex)}${c.bot ? ' · auto di prova' : ''}</small></div></div>
    ${mine ? '<small>Questa sei tu. Scrivi in basso per farti sentire da tutti.</small>' : `
    <div class="pop-row"><button type="button" class="star ${isFav(d.name) ? 'on' : ''}">${isFav(d.name) ? '★ Nei preferiti' : '☆ Preferito'}</button>
    <button type="button" class="honk">📯 Clacson</button></div>
    ${c.bot ? '' : '<div class="pop-row small"><button type="button" class="rep">🚩 Segnala</button><button type="button" class="blk">🚫 Blocca</button></div>'}
    <form><input maxlength="280" placeholder="Messaggio privato…" aria-label="Messaggio privato"><button>Invia</button></form>`}`;
  box.querySelector('b').textContent = d.name;
  if (!mine) {
    const star = box.querySelector('.star');
    star.onclick = () => { toggleFav(d.name); const f = isFav(d.name); star.classList.toggle('on', f); star.textContent = f ? '★ Nei preferiti' : '☆ Preferito'; };
    box.querySelector('.honk').onclick = () => honk(c);
    if (!c.bot) {
      box.querySelector('.rep').onclick = () => { c.marker.closePopup(); openReport({kind: 'user', author: d.id, name: d.name}); };
      box.querySelector('.blk').onclick = () => { c.marker.closePopup(); blockUser(d.id, d.name); };
    }
    box.querySelector('form').onsubmit = async e => {
      e.preventDefault();
      const inp = box.querySelector('input'), text = inp.value.trim(); if (!text) return;
      if (!myPos) { toast('Prima mettiti in strada'); return; }
      if ((await sendMsg({text, rage: textRage(text), db: 0, to: d.id})) === false) return;
      inp.value = ''; toast('🔒 Inviato a ' + d.name); c.marker.closePopup();
    };
  }
  c.marker.unbindPopup().bindPopup(box, {offset: [0, -24], maxWidth: 280}).openPopup();
  if (!mine) setTimeout(() => box.querySelector('input')?.focus(), 50);
}

/* ---------- clacson ---------- */
let actx = null;
function hornSound(){
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const t = actx.currentTime, g = actx.createGain(), f = actx.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 1400; g.connect(actx.destination); f.connect(g);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.25, t + .02);
    g.gain.setValueAtTime(.25, t + .55); g.gain.linearRampToValueAtTime(0, t + .65);
    for (const hz of [392, 494]) { const o = actx.createOscillator(); o.type = 'square'; o.frequency.value = hz; o.connect(f); o.start(t); o.stop(t + .7); }
  } catch {}
}
function bump(c){
  if (!c) return;
  c.rage = Math.max(rageNow(c), .5); c.rageT = Date.now(); paint(c, true);
  const el = c.marker?.getElement()?.querySelector('.car-rot');
  el?.animate([{transform: el.style.transform + ' scale(1)'}, {transform: el.style.transform + ' scale(1.35)'}, {transform: el.style.transform + ' scale(1)'}], {duration: 400});
}
async function honk(c){
  if (!myPos) { toast('Prima mettiti in strada'); return; }
  const km = map.distance(myPos, [c.data.lat, c.data.lng]) / 1000;
  if (km > 3) { toast(`${c.data.name} è a ${km.toFixed(1)} km: il clacson arriva solo entro 3 km`); return; }
  if (Date.now() - (honk.last || 0) < 4000) { toast('Calma, il clacson si sta raffreddando'); return; }
  honk.last = Date.now();
  hornSound(); bump(cars.get(ME.id)); bumpDay('honks');
  if (c.bot) { setTimeout(() => { hornSound(); bump(c); botSay(c.data, true); }, 900); return; }
  if (online && logged) db.ref('honks/' + c.data.id).push({from: ME.id, name: ME.name, t: TS}).catch(() => toast('Clacson non arrivato'));
  toast('📯 Hai suonato a ' + c.data.name);
}
function gotHonk(from, name){
  hornSound(); bump(cars.get(from)); bump(cars.get(ME.id));
  toast(`📯 ${name} ti ha suonato il clacson!`); notify('📯 Clacson!', `${name} ti ha suonato il clacson`);
  navigator.vibrate?.([120, 60, 120]);
}

/* ---------- sclerato del giorno ---------- */
const todayMsgs = new Map();
let king = null, kingT = null;
const midnight = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
async function loadToday(){
  if (!online) return;
  try {
    const snap = await db.ref('msgs').orderByChild('t').startAt(midnight()).limitToLast(500).once('value');
    snap.forEach(s => { const m = cleanMsg({...s.val(), id: s.val().uid, mid: s.key}); if (m) todayMsgs.set(m.mid, m); });
  } catch {}
  scheduleKing();
}
function scheduleKing(){ clearTimeout(kingT); kingT = setTimeout(computeKing, 800); }
function computeKing(){
  const from = midnight(), per = new Map();
  for (const m of todayMsgs.values()) {
    if ((m.t || 0) < from) continue;
    const k = m.id, p = per.get(k) || {name: m.name, sex: m.sex, pts: 0, n: 0};
    p.pts += m.rage * 10 + (m.score || 0) * 2; p.n++; per.set(k, p);
  }
  const best = [...per.entries()].sort((a, b) => b[1].pts - a[1].pts)[0];
  const prev = king?.id;
  king = best ? {id: best[0], ...best[1]} : null;
  $('king').hidden = !king;
  if (king) { $('kingName').textContent = king.name; $('kingLabel').textContent = gx(king.sex, 'Sclerato del giorno:', 'Sclerata del giorno:'); }
  for (const c of cars.values()) paint(c);
  if (king && prev && prev !== king.id && king.id === ME.id) toast(gx(ME.sex, '👑 Sei tu lo Sclerato del giorno!', '👑 Sei tu la Sclerata del giorno!'));
  if (king && king.id === ME.id && online && logged && !PROF.king) { PROF.king = true; db.ref(`users/${ME.id}/king`).set(true).catch(() => {}); }
}
setInterval(computeKing, 120000);
$('king').onclick = () => { const c = king && cars.get(king.id); c ? lookAt([c.data.lat, c.data.lng], 17) : toast(king ? `${king.name} non è in strada adesso` : ''); };

/* ---------- pannello: classifica e mappa dell'ira ---------- */
let boardMode = null, heat = null;
function openBoard(mode){
  if (boardMode === mode) { closeBoard(); return; }
  boardMode = mode; $('favs').classList.add('hide'); $('board').classList.remove('hide');
  $('topBtn').setAttribute('aria-pressed', mode === 'top'); $('iraBtn').setAttribute('aria-pressed', mode === 'ira');
  $('meBtn').setAttribute('aria-pressed', mode === 'me'); $('modBtn').setAttribute('aria-pressed', mode === 'mod');
  $('boardTitle').textContent = mode === 'top' ? '🏆 I più votati' : mode === 'me' ? '👤 Il tuo profilo' : mode === 'mod' ? '🛡️ Moderazione' : '🔥 Mappa dell’ira, ultimi 7 giorni';
  $('boardBody').innerHTML = '<div class="empty">Carico…</div>';
  if (heat && mode !== 'ira') { map.removeLayer(heat); heat = null; }
  mode === 'top' ? loadTop() : mode === 'me' ? loadMe() : mode === 'mod' ? loadMod() : loadIra();
}
function closeBoard(){ boardMode = null; $('board').classList.add('hide'); if (heat) { map.removeLayer(heat); heat = null; } $('topBtn').setAttribute('aria-pressed', false); $('iraBtn').setAttribute('aria-pressed', false); $('meBtn').setAttribute('aria-pressed', false); $('modBtn').setAttribute('aria-pressed', false); }
$('topBtn').onclick = () => openBoard('top');
$('iraBtn').onclick = () => openBoard('ira');
$('boardClose').onclick = closeBoard;
const day = t => new Date(t).toLocaleDateString('it-IT', {day: 'numeric', month: 'short'});
let topList = [];
let topTab = 'sclero';
async function loadTop(){
  const tabs = `<div class="tabs">${[['sclero', 'Sclero più votati'], ['autisti', 'Autisti'], ['citta', 'Città']].map(([k, l]) => `<button type="button" data-tab="${k}" aria-pressed="${topTab === k}">${l}</button>`).join('')}</div>`;
  if (topTab !== 'sclero') return loadWeekBoard(tabs);
  let list = [];
  if (online && logged) {
    try {
      const snap = await db.ref('msgs').orderByChild('score').limitToLast(30).once('value');
      snap.forEach(s => { const m = cleanMsg({...s.val(), id: s.val().uid, mid: s.key}); if (m && m.score > 0 && !m.hidden && !isBlocked(m.id)) list.push(msgsById.get(m.mid) || m); });
    } catch { $('boardBody').innerHTML = '<div class="empty">Classifica non disponibile</div>'; return; }
  } else list = feed.filter(m => !m.to && m.score > 0);
  topList = list.sort((a, b) => b.score - a.score || b.t - a.t).slice(0, 30);
  if (!topList.length) { $('boardBody').innerHTML = tabs + '<div class="empty">Ancora nessun voto. Premi 👍 o 😂 sulle nuvolette degli altri. Restano qui gli ultimi 30 giorni.</div>'; return; }
  $('boardBody').innerHTML = tabs + topList.map((m, i) => `<div class="rank" data-i="${i}">
    <span class="pos">${['🥇', '🥈', '🥉'][i] || i + 1}</span>
    <div><div class="txt">${esc(m.text || 'Messaggio vocale')}</div>
    <div class="by">${esc(m.name)} · ${day(m.t)}${m.city ? ' · ' + esc(m.city) : ''}</div>
    <div class="meta"><span class="votes" data-mid="${esc(m.mid)}">${voteHtml(m)}</span>${m.audio ? '<button type="button" class="tag play">▶ ascolta</button>' : ''}<button type="button" class="tag share" aria-label="Condividi">📤</button></div></div></div>`).join('');
}
$('boardBody').addEventListener('click', e => {
  const ma = e.target.closest('.modrow [data-a]'); if (ma) { const r = modRows[+ma.closest('.modrow').dataset.i]; if (r) modAct(r, ma.dataset.a); return; }
  const ub = e.target.closest('[data-unban]'); if (ub) { db.ref('bans/' + ub.dataset.unban).remove().then(() => { toast('Account riattivato'); loadMod(); }); return; }
  const unb = e.target.closest('[data-unblock]'); if (unb) { unblockUser(unb.dataset.unblock); loadMe(); return; }
  if (e.target.closest('#delAcc')) { deleteAccount(e.target.closest('#delAcc')); return; }
  if (e.target.closest('#legalBtn')) { openLegal('regole'); return; }
  const tb = e.target.closest('[data-tab]'); if (tb) { topTab = tb.dataset.tab; loadTop(); return; }
  const r = e.target.closest('.rank'); if (!r || !r.dataset.i) return;
  const m = topList[+r.dataset.i]; if (!m) return;
  const vb = e.target.closest('.vote'); if (vb) { vote(m, vb.dataset.k); return; }
  if (e.target.closest('.play')) { play(m); return; }
  if (e.target.closest('.share')) { shareSclero(m); return; }
  lookAt([m.lat, m.lng], 15);
});
async function loadIra(){
  let list = [];
  if (online && logged) {
    try {
      const snap = await db.ref('msgs').orderByChild('t').startAt(Date.now() - 7 * 864e5).limitToLast(1500).once('value');
      snap.forEach(s => { const m = cleanMsg({...s.val(), id: s.val().uid, mid: s.key}); if (m) list.push(m); });
    } catch { $('boardBody').innerHTML = '<div class="empty">Mappa dell’ira non disponibile</div>'; return; }
  } else list = feed.filter(m => !m.to);
  if (window.L?.heatLayer) {
    heat = L.heatLayer(list.map(m => [m.lat, m.lng, .25 + m.rage]), {radius: 28, blur: 22, maxZoom: 14, minOpacity: .35,
      gradient: {.2: '#ffd23f', .5: '#ff9a3d', .8: '#ff4d3d', 1: '#a3140a'}}).addTo(map);
  }
  if (!list.length) { $('boardBody').innerHTML = '<div class="empty">Ancora nessuno sclero questa settimana.</div>'; return; }
  const byCity = new Map(), hours = Array.from({length: 24}, () => ({n: 0, r: 0}));
  for (const m of list) {
    const k = m.city || 'Zona sconosciuta', c = byCity.get(k) || {n: 0, r: 0, lat: m.lat, lng: m.lng}; c.n++; c.r += m.rage; byCity.set(k, c);
    const h = hours[new Date(m.t).getHours()]; h.n++; h.r += m.rage;
  }
  const cities = [...byCity.entries()].map(([k, v]) => ({k, ...v, avg: v.r / v.n, pts: v.r})).sort((a, b) => b.pts - a.pts).slice(0, 6);
  const maxPts = cities[0].pts, maxN = Math.max(...hours.map(h => h.n), 1);
  const worst = hours.reduce((b, h, i) => h.n && h.r / h.n * Math.log2(h.n + 1) > b.v ? {i, v: h.r / h.n * Math.log2(h.n + 1)} : b, {i: -1, v: 0});
  $('boardBody').innerHTML = `<p class="lead">${list.length} sclero in 7 giorni. ${worst.i >= 0 ? `L’ora più nera: <b>${worst.i}:00</b>.` : ''}</p>
    <h3>Le zone più arrabbiate</h3>
    ${cities.map((c, i) => `<div class="city" data-i="${i}"><span class="cn">${esc(c.k)}</span><span class="bar"><i style="width:${Math.max(6, c.pts / maxPts * 100)}%"></i></span><span class="cv">${rageWord(c.avg)}</span></div>`).join('')}
    <h3>Quando si sclera di più</h3>
    <div class="hours">${hours.map((h, i) => `<span title="${i}:00 · ${h.n} sclero" style="height:${h.n / maxN * 100}%;background:${h.n ? mix('#ffd23f', '#ff1f0f', clamp(h.r / h.n)) : '#e3dccb'}"></span>`).join('')}</div>
    <div class="hl"><span>0</span><span>6</span><span>12</span><span>18</span><span>23</span></div>`;
  $('boardBody').querySelectorAll('.city').forEach(el => el.onclick = () => { const c = cities[+el.dataset.i]; lookAt([c.lat, c.lng], 12); });
}

/* ====================== COINVOLGIMENTO E VIRALITÀ ====================== */
let PROF = {};
const BASE = location.origin + location.pathname;
const localDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function notify(title, body){
  try { if (document.hidden && window.Notification?.permission === 'granted') new Notification(title, {body, tag: title}); } catch {}
}
// chi arriva da un link di invito o da uno sclero condiviso
const REF = QS.get('ref'), SHARED = QS.get('s');
if (REF && /^[A-Za-z0-9_-]{3,20}$/.test(REF)) store.set('scl.ref', REF);
if (SHARED || REF) {
  $('gtitle').textContent = SHARED ? 'Ti hanno mandato uno sclero! 🤬' : `${REF} ti sfida sullo Sclerometro`;
  $('gsub').textContent = SHARED ? 'Scegli la tua auto ed entra per sentirlo. Poi rispondi a tono.' : 'Scegli la tua auto, entra e fagli vedere chi sclera di più.';
}

/* --- livelli e badge --- */
const LEVELS = [[0, 'Pedone tranquillo'], [50, 'Neopatentato'], [150, 'Clacsonista'], [350, 'Sclerato di quartiere'], [700, 'Furia della tangenziale'], [1200, 'Incubo del semaforo'], [2000, 'Leggenda del raccordo']];
const levelOf = xp => { let i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++; return i; };
const BADGES = [
  ['🎤', 'Prima urlata', 'Manda un vocale', s => s.audio >= 1],
  ['📢', 'Megafono', 'Un vocale da 95 dB', s => s.maxDb >= 95],
  ['😂', 'Comico', '10 risate ricevute', s => s.lol >= 10],
  ['👍', 'Idolo', '25 pollici ricevuti', s => s.up >= 25],
  ['🔥', 'Costante', '7 giorni di fila', s => s.best >= 7],
  ['🤝', 'Reclutatore', '3 amici invitati', s => s.refs >= 3],
  ['👑', gx(ME.sex, 'Re del giorno', 'Regina del giorno'), gx(ME.sex, 'Diventa Sclerato del giorno', 'Diventa Sclerata del giorno'), s => s.king],
  ['🏅', 'Sfidante', '5 sfide del giorno', s => s.ch >= 5],
];
let STATS = {n: 0, score: 0, up: 0, lol: 0, lolToday: 0, audio: 0, maxDb: 0, refs: 0, best: 0, ch: 0, king: false, xp: 0};
async function computeStats(){
  if (!online || !logged) return STATS;
  const st = {n: 0, score: 0, up: 0, lol: 0, lolToday: 0, audio: 0, maxDb: 0, refs: 0};
  try {
    const mine = await db.ref('msgs').orderByChild('uid').equalTo(ME.id).limitToLast(400).once('value');
    const from = midnight();
    mine.forEach(x => { const v = x.val(); st.n++; st.score += v.score || 0; st.up += v.up || 0; st.lol += v.lol || 0; if (v.audio) st.audio++; st.maxDb = Math.max(st.maxDb, v.db || 0); if (v.t >= from) st.lolToday += v.lol || 0; });
    st.refs = (await db.ref('refs/' + lc(ME.name)).once('value')).numChildren();
  } catch {}
  st.best = PROF.streak?.best || 0; st.ch = Object.keys(PROF.ch || {}).length; st.king = !!PROF.king;
  st.xp = st.n * 10 + st.score * 5 + st.refs * 100 + st.ch * 30 + st.best * 5;
  const oldLvl = ME.lvl || 1;
  STATS = st; ME.lvl = levelOf(st.xp) + 1;
  if (ME.lvl > oldLvl && oldLvl > 0 && STATS.n) { toast(`⭐ Livello ${ME.lvl}: ${LEVELS[ME.lvl - 1][1]}!`); burst('⭐'); }
  const me = cars.get(ME.id); if (me) paint(me, true);
  $('meBtn').innerHTML = `👤 <span class="bl">L${ME.lvl}</span>${PROF.streak?.n && PROF.streak.last >= localDay(new Date(Date.now() - 864e5)) ? ` 🔥${PROF.streak.n}` : ''}`;
  if (st.lolToday >= 3) dayDone('lol');
  sendCar(true);
  return st;
}
setInterval(() => logged && computeStats(), 120000);

/* --- serie di giorni e sfida del giorno --- */
const CHALLENGES = [
  {id: 'urlo', t: 'Fai un vocale sopra i 90 dB', k: 'db90', n: 1},
  {id: 'giudice', t: 'Vota 5 sclero degli altri', k: 'votes', n: 5},
  {id: 'clacson', t: 'Suona il clacson a 2 automobilisti', k: 'honks', n: 2},
  {id: 'social', t: 'Condividi uno sclero con gli amici', k: 'shares', n: 1},
  {id: 'poeta', t: 'Manda 3 sclero oggi', k: 'sent', n: 3},
  {id: 'comico', t: 'Fatti dare 3 😂 dagli altri', k: 'lol', n: 3},
  {id: 'zen', t: 'Manda uno sclero zen (rabbia bassa)', k: 'calm', n: 1},
  {id: 'amico', t: 'Aggiungi un automobilista ai preferiti', k: 'favs', n: 1},
];
const todayCh = () => CHALLENGES[Math.floor(new Date(localDay()).getTime() / 864e5) % CHALLENGES.length];
function dayCounters(){ const d = store.get('scl.day', {}); return d.date === localDay() ? d : {date: localDay()}; }
function bumpDay(k, by = 1){ const d = dayCounters(); d[k] = (d[k] || 0) + by; store.set('scl.day', d); checkChallenge(d); }
function dayDone(k){ const d = dayCounters(); d[k] = Math.max(d[k] || 0, 99); store.set('scl.day', d); checkChallenge(d); }
function checkChallenge(d = dayCounters()){
  const c = todayCh(), day = localDay();
  if ((d[c.k] || 0) < c.n || PROF.ch?.[day]) return;
  PROF.ch = {...(PROF.ch || {}), [day]: c.id};
  if (online && logged) db.ref(`users/${ME.id}/ch/${day}`).set(c.id).catch(() => {});
  toast('🏅 Sfida del giorno completata! +30 punti'); burst('🏅');
  computeStats(); if (boardMode === 'me') loadMe();
}
function onSent({rage, db: dB, audio}){
  bumpDay('sent');
  if (audio && dB >= 90) bumpDay('db90');
  if (rage < .15) bumpDay('calm');
  const day = localDay(), yest = localDay(new Date(Date.now() - 864e5));
  const s = PROF.streak || {};
  if (s.last !== day) {
    const n = s.last === yest ? (s.n || 0) + 1 : 1;
    PROF.streak = {last: day, n, best: Math.max(s.best || 0, n)};
    if (online && logged) db.ref(`users/${ME.id}/streak`).set(PROF.streak).catch(() => {});
    if (n > 1) { toast(`🔥 ${n} giorni di fila! Non spezzare la serie`); burst('🔥'); }
  }
  computeStats();
}
function burst(e){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 14; i++) {
    const s = document.createElement('span'); s.className = 'burst'; s.textContent = e;
    s.style.left = 50 + (Math.random() - .5) * 40 + 'vw'; s.style.setProperty('--dx', (Math.random() - .5) * 300 + 'px');
    s.style.animationDelay = Math.random() * .3 + 's';
    document.body.append(s); setTimeout(() => s.remove(), 1800);
  }
}

/* --- inviti e sclero condivisi --- */
async function afterLogin(){
  const ref = store.get('scl.ref', null);
  if (ref && lc(ref) !== lc(ME.name) && !PROF.ref) {
    try {
      await db.ref(`refs/${lc(ref)}/${ME.id}`).set(TS);
      await db.ref(`users/${ME.id}/ref`).set(ref); PROF.ref = ref;
      toast(`🤝 ${gx(ME.sex, 'Sei entrato', 'Sei entrata')} grazie a ${ref}`);
    } catch {}
  }
  computeStats();
  if (SHARED) {
    try {
      const sn = await db.ref('msgs/' + SHARED).once('value');
      const m = sn.exists() && cleanMsg({...sn.val(), id: sn.val().uid, mid: sn.key});
      if (m) {
        const mm = msgsById.get(m.mid) || m; addFeed(mm);
        setTimeout(() => { lookAt([m.lat, m.lng], 15); showShared(mm); }, 1200);
      }
    } catch {}
  }
}
function showShared(m){
  L.popup({maxWidth: 280, offset: [0, -10]}).setLatLng([m.lat, m.lng]).setContent(() => {
    const d = document.createElement('div'); d.className = 'pop';
    d.innerHTML = `<div class="hd">${carSVG(m.model, m.color, m.rage)}<div><b></b><small>${esc(m.city || '')} · ${rageWord(m.rage, m.sex)}</small></div></div><div class="txt"></div>`;
    d.querySelector('b').textContent = m.name; d.querySelector('.txt').textContent = '“' + (m.text || 'Messaggio vocale') + '”';
    d.append(voteBar(m));
    if (m.audio) { const b = document.createElement('button'); b.className = 'tag'; b.textContent = '▶ Ascolta'; b.onclick = () => play(m); d.append(b); }
    return d;
  }).openOn(map);
}
// cartolina dello sclero, pronta per WhatsApp, Instagram e TikTok
async function sclerCard(m){
  const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const x = cv.getContext('2d');
  await document.fonts?.ready;
  const F = (w, s) => `${w} ${s}px Fredoka, system-ui, sans-serif`;
  x.fillStyle = '#ffd23f'; x.fillRect(0, 0, W, H);
  // strada in diagonale
  x.save(); x.translate(W / 2, H * .76); x.rotate(-.18);
  x.fillStyle = '#4a4858'; x.fillRect(-W, -150, W * 2, 300);
  x.fillStyle = '#fff'; for (let i = -W; i < W; i += 120) x.fillRect(i, -8, 70, 16);
  x.restore();
  // auto
  const svg = carSVG(m.model, m.color, m.rage).replace('<svg ', '<svg width="340" height="600" ');
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  await img.decode().catch(() => {});
  x.save(); x.translate(W / 2 + 200, H * .74); x.rotate(-.18); x.shadowColor = 'rgba(0,0,0,.3)'; x.shadowOffsetY = 18;
  try { x.drawImage(img, -150, -265, 300, 530); } catch {}
  x.restore();
  // nuvoletta
  const text = (m.text || '🎤 Messaggio vocale').trim();
  x.font = F(700, 64);
  const words = text.split(/\s+/), lines = [];
  let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > 820 && cur) { lines.push(cur); cur = w; } else cur = t; }
  if (cur) lines.push(cur);
  const shown = lines.slice(0, 4); if (lines.length > 4) shown[3] += '…';
  const bh = 80 + shown.length * 76, bx = 90, by = 150;
  const hot = m.rage > .75 ? '#ff4d3d' : '#ffffff';
  x.fillStyle = hot; x.strokeStyle = '#1d1b2e'; x.lineWidth = 10;
  x.beginPath(); x.roundRect(bx, by, W - 180, bh, 48); x.fill(); x.stroke();
  x.beginPath(); x.moveTo(W / 2 + 60, by + bh - 5); x.lineTo(W / 2 + 150, by + bh + 90); x.lineTo(W / 2 + 150, by + bh - 5); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = hot; x.fillRect(W / 2 + 62, by + bh - 14, 84, 14);
  x.fillStyle = m.rage > .75 ? '#fff' : '#1d1b2e'; x.textBaseline = 'top';
  shown.forEach((l, i) => x.fillText(l, bx + 50, by + 44 + i * 76));
  // chi, dove, quanto
  x.fillStyle = '#1d1b2e'; x.font = F(700, 52); x.fillText(m.name, 90, 60);
  x.font = F(500, 36); x.fillText([m.city, day(m.t)].filter(Boolean).join(' · '), 90, by + bh + 30);
  const mY = by + bh + 120;
  x.font = F(700, 40); x.fillText('Sclerometro: ' + rageWord(m.rage, m.sex).toUpperCase() + (m.db ? `  ${m.db} dB` : ''), 90, mY);
  x.fillStyle = '#fff'; x.strokeStyle = '#1d1b2e'; x.lineWidth = 8; x.beginPath(); x.roundRect(90, mY + 60, 520, 54, 27); x.fill(); x.stroke();
  const gr = x.createLinearGradient(90, 0, 610, 0); gr.addColorStop(0, '#7be07b'); gr.addColorStop(.5, '#ffd23f'); gr.addColorStop(1, '#ff1f0f');
  x.fillStyle = gr; x.beginPath(); x.roundRect(98, mY + 68, Math.max(40, 504 * m.rage), 38, 19); x.fill();
  // piede
  x.fillStyle = '#1d1b2e'; x.fillRect(0, H - 130, W, 130);
  x.fillStyle = '#ffd23f'; x.font = F(700, 50); x.fillText('😡 SCLEROMETRO', 60, H - 100);
  x.font = F(500, 32); x.fillStyle = '#fff'; x.fillText('Quanto sei sclerato al volante? Sfogati anche tu', 60, H - 44);
  return new Promise(ok => cv.toBlob(ok, 'image/png'));
}
let shareBlob = null, shareUrl = '';
async function shareSclero(m){
  shareUrl = `${BASE}?s=${encodeURIComponent(m.mid)}${logged ? '&ref=' + encodeURIComponent(ME.name) : ''}`;
  const text = `${m.name} ha sclerato${m.city ? ' a ' + m.city : ''}: “${m.text || 'vocale da ' + m.db + ' dB'}” 😡 Ascolta e rispondi sullo Sclerometro`;
  $('shareText').value = text + ' ' + shareUrl;
  $('share').classList.remove('hide'); $('shareImg').removeAttribute('src');
  shareBlob = await sclerCard(m);
  if (shareBlob) $('shareImg').src = URL.createObjectURL(shareBlob);
  $('shareWa').href = 'https://wa.me/?text=' + encodeURIComponent(text + ' ' + shareUrl);
  $('shareTg').href = 'https://t.me/share/url?url=' + encodeURIComponent(shareUrl) + '&text=' + encodeURIComponent(text);
  $('shareX').href = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(shareUrl);
  $('shareDl').href = shareBlob ? $('shareImg').src : '#';
}
$('shareNative').onclick = async () => {
  const file = shareBlob && new File([shareBlob], 'sclero.png', {type: 'image/png'});
  try {
    if (file && navigator.canShare?.({files: [file]})) await navigator.share({files: [file], text: $('shareText').value});
    else if (navigator.share) await navigator.share({text: $('shareText').value, url: shareUrl});
    else { await navigator.clipboard.writeText($('shareText').value); toast('Link copiato'); }
    bumpDay('shares');
  } catch {}
};
for (const id of ['shareWa', 'shareTg', 'shareX', 'shareDl']) $(id).addEventListener('click', () => bumpDay('shares'));
$('shareCopy').onclick = async () => { try { await navigator.clipboard.writeText($('shareText').value); toast('Link copiato'); bumpDay('shares'); } catch { $('shareText').select(); } };
$('shareClose').onclick = () => $('share').classList.add('hide');
$('share').onclick = e => { if (e.target.id === 'share') $('share').classList.add('hide'); };
async function invite(){
  const url = `${BASE}?ref=${encodeURIComponent(ME.name)}`, text = `Ti sfido sullo Sclerometro 😡🚗 Vediamo chi sclera di più nel traffico. Io sono ${ME.name}:`;
  try {
    if (navigator.share) await navigator.share({text, url});
    else { await navigator.clipboard.writeText(text + ' ' + url); toast('Link di invito copiato: incollalo su WhatsApp'); }
    bumpDay('shares');
  } catch {}
}

/* --- profilo --- */
async function loadMe(){
  if (!logged) { $('boardBody').innerHTML = '<div class="empty">Entra dal garage per vedere il tuo profilo.</div>'; return; }
  const st = await computeStats(), lv = levelOf(st.xp), next = LEVELS[lv + 1];
  const pct = next ? (st.xp - LEVELS[lv][0]) / (next[0] - LEVELS[lv][0]) * 100 : 100;
  const c = todayCh(), d = dayCounters(), done = !!PROF.ch?.[localDay()];
  const sn = PROF.streak?.last >= localDay(new Date(Date.now() - 864e5)) ? PROF.streak.n : 0;
  $('boardBody').innerHTML = `<div class="me-hd">${carSVG(ME.model, ME.color)}<div><b></b><div class="lvl">Livello ${lv + 1} · ${LEVELS[lv][1]}</div>
      <div class="xp"><i style="width:${pct}%"></i></div><small>${st.xp} punti${next ? ` · ${next[0] - st.xp} al livello ${lv + 2}` : ' · livello massimo!'}</small></div></div>
    <div class="stats"><div><b>${sn}</b>🔥 giorni di fila</div><div><b>${st.n}</b>sclero</div><div><b>${st.up + st.lol}</b>voti presi</div><div><b>${st.refs}</b>amici invitati</div></div>
    <div class="challenge ${done ? 'done' : ''}"><small>Sfida del giorno</small><b>${esc(c.t)}</b><div class="xp"><i style="width:${Math.min(100, (d[c.k] || 0) / c.n * 100)}%"></i></div><small>${done ? '✅ Completata, torna domani!' : `${Math.min(d[c.k] || 0, c.n)}/${c.n} · +30 punti`}</small></div>
    <button type="button" class="big" id="invBtn">🤝 Invita amici e sfidali (+100 punti a testa)</button>
    <h3>Badge</h3><div class="badges">${BADGES.map(([e, n, t, f]) => `<div class="badge ${f(st) ? 'on' : ''}" title="${t}"><span>${e}</span>${n}<small>${t}</small></div>`).join('')}</div>
    <h3>Impostazioni</h3>
    <button type="button" class="opt" id="notifBtn">🔔 Notifiche: ${window.Notification?.permission === 'granted' ? 'attive' : 'attivale'}</button>
    <button type="button" class="opt" id="hfBtn">🎙 Mani libere: ${handsFree ? 'attive' : 'spente'}</button>
    <h3>Utenti bloccati</h3>${Object.keys(blocks).length ? Object.entries(blocks).map(([u, n]) => `<div class="blk-row"><span>🚫 ${esc(n)}</span><button type="button" data-unblock="${esc(u)}">Sblocca</button></div>`).join('') : '<p class="fine">Nessuno. Tocca un’auto e poi 🚫 Blocca per non vederla più.</p>'}
    <h3>Regole e privacy</h3>
    <button type="button" class="opt" id="legalBtn">⚖️ Regole d’uso, privacy e contatti</button>
    <button type="button" class="opt danger" id="delAcc">🗑 Cancella il mio account</button>
    <p class="fine">Cancella pseudonimo, messaggi, vocali e dati. Non si può annullare.</p>`;
  $('boardBody').querySelector('.me-hd b').textContent = ME.name;
  $('invBtn').onclick = invite;
  $('notifBtn').onclick = async () => { if (!window.Notification) { toast('Questo browser non ha notifiche'); return; } await Notification.requestPermission(); loadMe(); };
  $('hfBtn').onclick = () => { toggleHandsFree(); setTimeout(loadMe, 300); };
}
$('meBtn').onclick = () => openBoard('me');

/* --- classifiche settimanali di autisti e città --- */
async function loadWeekBoard(tabs){
  let list = [];
  if (online && logged) {
    try {
      const snap = await db.ref('msgs').orderByChild('t').startAt(Date.now() - 7 * 864e5).limitToLast(1500).once('value');
      snap.forEach(s => { const m = cleanMsg({...s.val(), id: s.val().uid, mid: s.key}); if (m) list.push(m); });
    } catch {}
  } else list = feed.filter(m => !m.to);
  const by = new Map();
  for (const m of list) {
    const k = topTab === 'autisti' ? m.id : (m.city || 'Zona sconosciuta');
    const r = by.get(k) || {k, name: topTab === 'autisti' ? m.name : k, n: 0, votes: 0, rage: 0, lat: m.lat, lng: m.lng, sex: m.sex, people: new Set()};
    r.n++; r.votes += m.score || 0; r.rage += m.rage; r.people.add(m.id); by.set(k, r);
  }
  const rows = [...by.values()].map(r => ({...r, pts: Math.round(r.n * 10 + r.votes * 5 + r.rage * 10)})).sort((a, b) => b.pts - a.pts).slice(0, 20);
  weekRows = rows;
  $('boardBody').innerHTML = tabs + `<p class="lead">${topTab === 'autisti' ? 'Gli automobilisti più scatenati' : 'Le città più sclerate'} degli ultimi 7 giorni.</p>` +
    (rows.length ? rows.map((r, i) => `<div class="rank wk" data-w="${i}"><span class="pos">${['🥇', '🥈', '🥉'][i] || i + 1}</span><div><div class="txt">${esc(r.name)}</div>
      <div class="by">${r.pts} punti · ${r.n} sclero · ${r.votes} voti${topTab === 'citta' ? ` · ${r.people.size} autisti` : ''} · ${rageWord(r.rage / r.n, topTab === 'autisti' ? r.sex : 'm')}</div></div></div>`).join('')
    : '<div class="empty">Ancora nessuno sclero questa settimana.</div>');
}
let weekRows = [];
$('boardBody').addEventListener('click', e => { const w = e.target.closest('[data-w]'); if (w) { const r = weekRows[+w.dataset.w]; if (r) lookAt([r.lat, r.lng], topTab === 'citta' ? 12 : 16); } });

/* --- guida sicura: mani libere e blocco della tastiera --- */
let handsFree = false, hf = null, driving = false, passenger = store.get('scl.passenger', false);
async function toggleHandsFree(){
  if (handsFree) { handsFree = false; hf?.stream.getTracks().forEach(t => t.stop()); hf?.ctx.close(); hf = null; $('hfBadge').hidden = true; toast('Mani libere spente'); return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({audio: true});
    const ctx = new (window.AudioContext || window.webkitAudioContext)(), an = ctx.createAnalyser(); an.fftSize = 1024;
    ctx.createMediaStreamSource(stream).connect(an);
    hf = {stream, ctx, an, buf: new Float32Array(an.fftSize), loud: 0, last: 0};
    handsFree = true; $('hfBadge').hidden = false;
    toast('🎙 Mani libere: urla e lo sclero parte da solo');
    hfLoop();
  } catch { toast('Serve il permesso del microfono'); }
}
function hfLoop(){
  if (!handsFree || !hf) return;
  if (!rec) {
    hf.an.getFloatTimeDomainData(hf.buf);
    let s = 0; for (const v of hf.buf) s += v * v;
    hf.e = (hf.e || 0) * .92 + (s / hf.buf.length) * .08; // volume medio degli ultimi istanti: serve un urlo, non un colpo
    const dbfs = 10 * Math.log10(hf.e + 1e-12);
    hf.loud = dbfs > -24 ? hf.loud + 1 : 0;
    if (hf.loud > 6 && Date.now() - hf.last > 20000 && myPos) { hf.last = Date.now(); hf.loud = 0; startRec({auto: true}); }
  }
  requestAnimationFrame(hfLoop);
}
$('hfBadge').onclick = toggleHandsFree;
function setDriving(on){
  if (on === driving) return;
  driving = on;
  const lock = driving && !passenger;
  $('text').disabled = lock; $('send').disabled = lock;
  $('text').placeholder = lock ? 'Stai guidando: niente tastiera. Urla con le mani libere 🎙' : 'Scrivi cosa ne pensi del traffico…';
  $('drive').hidden = !lock;
}
$('driveHf').onclick = () => { if (!handsFree) toggleHandsFree(); $('drive').hidden = true; };
$('drivePass').onclick = () => { passenger = true; store.set('scl.passenger', true); setDriving(false); driving = true; toast('Ok passeggero, scrivi pure'); };


/* ================= TUTELE: regole, filtro, segnalazioni, blocchi, moderazione, privacy ================= */
const TERMS_V = window.SCLERO_TERMS_V || 1, TESTI = window.SCLERO_TESTI || {}, GEST = window.SCLERO_GESTORE || {};
const ADMIN_NAME = 'fringuello';           // chi possiede questo pseudonimo modera lo Sclerometro
const KEEP_MS = 30 * 864e5;                // messaggi, vocali e voti si cancellano dopo 30 giorni
const HIDE_AT = 3;                         // con 3 segnalazioni un messaggio si nasconde da solo
var isAdmin = false, banned = null, banWatched = false;

/* ---------- nessun filtro sul testo: ognuno risponde di quello che scrive ---------- */
const fold = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '');
// pseudonimo: niente nomi che sembrano del gestore
function badName(n){ return /(?:admin|moderat|gestore|staff|sclerometro)/.test(fold(n)); }
// messaggi in arrivo (anche da app modificate): copro e nascondo
function sanitizeIn(m){
  if (!m) return m;
  const fl = m.nfl || 0;
  if (fl >= HIDE_AT && !isAdmin) { m.text = '🚩 Nascosto: segnalato da più utenti, in verifica'; m.audio = null; m.hidden = true; }
  m.flags = fl;
  return m;
}

/* ---------- regole d'uso e privacy ---------- */
const termsOk = () => store.get('scl.terms', 0) >= TERMS_V;
$('terms').checked = termsOk();
if (termsOk()) $('termsBox').classList.add('ok');
$('terms').onchange = e => { store.set('scl.terms', e.target.checked ? TERMS_V : 0); $('termsBox').classList.toggle('ok', e.target.checked); if (e.target.checked) $('err').textContent = ''; };
function needTerms(){
  if (termsOk()) return false;
  $('err').textContent = 'Per entrare spunta la casella: hai 18 anni e accetti le regole.';
  $('termsBox').classList.add('shake'); setTimeout(() => $('termsBox').classList.remove('shake'), 600);
  return true;
}
async function saveTerms(){
  if (!online || !logged || !termsOk()) return;
  if ((PROF.terms?.v || 0) >= TERMS_V) return;
  try { await db.ref(`users/${ME.id}/terms`).set({v: TERMS_V, t: TS}); PROF.terms = {v: TERMS_V}; } catch {}
}
function openLegal(tab = 'regole'){
  $('legal').hidden = false;
  $('legalTabs').querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === tab));
  $('legalBody').innerHTML = TESTI[tab] || '';
  $('legalBody').scrollTop = 0;
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-legal]'); if (a) { e.preventDefault(); openLegal(a.dataset.legal); return; }
  const t = e.target.closest('#legalTabs [data-l]'); if (t) { openLegal(t.dataset.l); return; }
  const c = e.target.closest('[data-close]'); if (c) { $(c.dataset.close).hidden = true; return; }
  if (e.target.classList?.contains('modal')) e.target.hidden = true;
});
if (/^#(regole|privacy|contatti)$/.test(location.hash)) openLegal(location.hash.slice(1));

/* ---------- blocca utente ---------- */
var blocks = store.get('scl.blocks', {}); // uid -> pseudonimo
const isBlocked = id => !!id && !!blocks[id];
function saveBlocks(){ store.set('scl.blocks', blocks); if (online && logged) db.ref(`users/${ME.id}/blocks`).set(Object.keys(blocks).length ? blocks : null).catch(() => {}); }
function blockUser(id, name){
  if (!id || id === ME.id) return;
  blocks[id] = str(name, 20) || 'utente'; saveBlocks();
  removeCar(id);
  for (let i = feed.length - 1; i >= 0; i--) if (feed[i].id === id) feed.splice(i, 1);
  renderFeed(); toast(`🚫 ${name} bloccato: non lo vedrai più`);
}
function unblockUser(id){ const n = blocks[id]; delete blocks[id]; saveBlocks(); toast(`${n} sbloccato`); }

/* ---------- segnala ---------- */
let repTarget = null;
function openReport(t){ // t = {kind:'msg'|'dm'|'user', key, author, name, text, audio}
  if (!logged || !online) { toast('Entra con il tuo pseudonimo per segnalare'); return; }
  if (t.author === ME.id) { toast('Questo è tuo: non puoi segnalarlo'); return; }
  repTarget = t;
  $('repTitle').textContent = t.kind === 'user' ? `🚩 Segnala ${t.name}` : '🚩 Segnala questo messaggio';
  $('repWhat').textContent = t.kind === 'user' ? `Segnali l’utente ${t.name} (pseudonimo o comportamento).` : `${t.name}: “${String(t.text || (t.audio ? 'messaggio vocale' : '')).slice(0, 140)}”`;
  $('repBlock').checked = t.kind !== 'msg';
  $('report').hidden = false;
}
$('repReasons').onclick = async e => {
  const b = e.target.closest('[data-r]'); if (!b || !repTarget) return;
  const t = repTarget; repTarget = null; $('report').hidden = true;
  const key = t.kind === 'user' ? 'u_' + t.author : (t.kind === 'dm' ? 'd_' : '') + t.key;
  try {
    const rep = {kind: t.kind, reason: b.dataset.r, author: str(t.author, 128), name: str(t.name, 20),
      text: str(t.text, 280), audio: !!t.audio, mid: str(t.key || '', 64), by: ME.name, t: TS};
    if (t.kind === 'msg') {
      // segnalazione e contatore insieme: il contatore sale di uno per persona, e a quota 3 il messaggio si nasconde a tutti
      let done = false;
      for (let i = 0; i < 3 && !done; i++) {
        const cur = (await db.ref(`msgs/${t.key}/nfl`).once('value')).val() || 0;
        try { await db.ref().update({[`reports/${key}/${ME.id}`]: rep, [`msgs/${t.key}/nfl`]: cur + 1}); done = true; }
        catch (err) { if (i === 2) throw err; }
      }
    } else await db.ref(`reports/${key}/${ME.id}`).set(rep);
    if (t.kind === 'dm') db.ref(`dms/${ME.id}/${t.key}`).remove().catch(() => {});
    toast('🚩 Segnalazione inviata. Grazie!');
  } catch (err) { toast(/PERMISSION/.test(err?.code || err) ? 'Hai già segnalato questo contenuto' : 'Segnalazione non riuscita, riprova'); }
  if ($('repBlock').checked) blockUser(t.author, t.name);
};

/* ---------- sospensioni (ban) ---------- */
function watchBan(){
  if (banWatched) return; banWatched = true;
  db.ref('bans/' + ME.id).on('value', s => {
    const v = s.val(); banned = v;
    if (!v) { $('banned').hidden = true; return; }
    logged = false;
    try { db.ref('cars/' + ME.id).remove(); db.ref('cars/' + ME.id).onDisconnect().cancel(); } catch {}
    removeCar(ME.id);
    $('banWhy').textContent = `Il tuo account ${ME.name} è stato sospeso perché ha violato le regole d’uso` + (v.why ? `: ${str(v.why, 120)}.` : '.');
    $('banHow').innerHTML = `Se pensi sia un errore puoi contestare la decisione scrivendo a <a href="mailto:${esc(GEST.email || '')}">${esc(GEST.email || 'il gestore')}</a>, indicando il tuo pseudonimo.`;
    $('banned').hidden = false;
  });
}

/* ---------- pulizia automatica (dati più vecchi di 30 giorni) ---------- */
async function janitor(){
  if (Date.now() - store.get('scl.jan', 0) < 3600000) return;
  store.set('scl.jan', Date.now());
  const old = Date.now() - KEEP_MS;
  try {
    const s = await db.ref('msgs').orderByChild('t').endAt(old).limitToFirst(60).once('value');
    const ids = []; s.forEach(c => { ids.push(c.key); });
    for (const id of ids) { try { await db.ref('msgs/' + id).remove(); await db.ref('audio/' + id).remove(); await db.ref('votes/' + id).remove(); } catch {} }
    const d = await db.ref('dms/' + ME.id).orderByChild('t').endAt(old).limitToFirst(100).once('value');
    const rm = []; d.forEach(c => { rm.push(c.ref.remove()); }); await Promise.allSettled(rm);
    const cs = await db.ref('cars').orderByChild('t').endAt(Date.now() - 3600000).limitToFirst(50).once('value');
    const rc = []; cs.forEach(c => { rc.push(c.ref.remove()); }); await Promise.allSettled(rc);
  } catch (e) { console.warn('pulizia', e); }
}

/* ---------- cancella il mio account (diritto all'oblio) ---------- */
let delArmed = 0;
async function deleteAccount(btn){
  if (Date.now() - delArmed > 5000) { delArmed = Date.now(); btn.textContent = '⚠️ Tocca di nuovo per cancellare tutto, per sempre'; return; }
  btn.disabled = true; btn.textContent = 'Cancello…';
  const uid = ME.id, name = ME.name;
  try {
    const s = await db.ref('msgs').orderByChild('uid').equalTo(uid).once('value');
    const ids = []; s.forEach(c => { ids.push(c.key); });
    for (const id of ids) { await db.ref('msgs/' + id).remove(); await db.ref('audio/' + id).remove().catch(() => {}); await db.ref('votes/' + id).remove().catch(() => {}); }
    await db.ref('dms/' + uid).remove().catch(() => {});
    await db.ref('honks/' + uid).remove().catch(() => {});
    await db.ref('cars/' + uid).onDisconnect().cancel().catch(() => {});
    await db.ref('cars/' + uid).remove().catch(() => {});
    if (PROF.ref) await db.ref(`refs/${lc(PROF.ref)}/${uid}`).remove().catch(() => {});
    if (sessRef) sessRef.off();
    db.ref('bans/' + uid).off();
    await db.ref('users/' + uid).remove();
    await db.ref('names/' + lc(name)).remove();
    let authGone = true;
    try { await auth.currentUser.delete(); } catch { authGone = false; await auth.signOut(); }
    ['aa.me', 'aa.favs', 'scl.blocks', 'scl.day', 'scl.ref', 'scl.terms', 'scl.passenger'].forEach(k => localStorage.removeItem(k));
    logged = false;
    alertBox(authGone ? 'Account cancellato. Pseudonimo, messaggi, vocali e dati sono stati eliminati.'
      : 'Dati e messaggi cancellati. Per sicurezza Google chiede un accesso recente per chiudere anche il login: rientra e ripeti, oppure scrivi a ' + (GEST.email || 'il gestore') + '.');
  } catch (e) { btn.disabled = false; btn.textContent = '🗑 Cancella il mio account'; toast('Cancellazione non riuscita: ' + (e.code || e.message)); }
}
function alertBox(msg){ $('kicked').querySelector('b').textContent = 'Fatto'; $('kicked').querySelector('p').textContent = msg; $('kickBack').textContent = 'Ricomincia'; $('kicked').hidden = false; }

/* ---------- moderazione (solo il gestore) ---------- */
async function checkAdmin(){
  try { isAdmin = (await db.ref('names/' + ADMIN_NAME).once('value')).val() === ME.id; } catch { isAdmin = false; }
  $('modBtn').hidden = !isAdmin;
  if (!isAdmin) return;
  db.ref('reports').on('value', s => { const n = s.numChildren(); $('modCount').textContent = n || ''; $('modBtn').classList.toggle('alert', n > 0); if (boardMode === 'mod') renderMod(s.val() || {}); });
}
$('modBtn').onclick = () => openBoard('mod');
const REASONS = {minaccia: 'Minaccia', persona: 'Insulta persona reale', odio: 'Odio', sesso: 'Sessuale', dati: 'Dati personali', spam: 'Spam', altro: 'Altro'};
let modRows = [];
async function loadMod(){ const s = await db.ref('reports').once('value'); renderMod(s.val() || {}); }
async function renderMod(all){
  const yearAgo = Date.now() - 365 * 864e5;
  modRows = Object.entries(all).map(([key, by]) => {
    const list = Object.values(by || {}); const f = list[0] || {};
    return {key, kind: f.kind, author: f.author, name: f.name, text: f.text, audio: f.audio, mid: f.mid, n: list.length,
      t: Math.max(...list.map(x => x.t || 0)), reasons: [...new Set(list.map(x => REASONS[x.reason] || x.reason))], by: list.map(x => x.by).filter(Boolean)};
  }).sort((a, b) => b.n - a.n || b.t - a.t);
  for (const r of modRows) if (r.t && r.t < yearAgo) db.ref('reports/' + r.key).remove().catch(() => {}); // segnalazioni oltre 12 mesi
  let bans = {}; try { bans = (await db.ref('bans').once('value')).val() || {}; } catch {}
  $('boardBody').innerHTML = `<p class="fine">Segnalazioni da esaminare. “Cancella” toglie il contenuto, “Sospendi” blocca l’autore e cancella il contenuto. Tutto resta nel registro qui sotto finché non lo chiudi.</p>`
    + (modRows.length ? modRows.map((r, i) => `<div class="modrow" data-i="${i}">
      <div class="who"><b>${esc(r.name || '?')}</b><span>${r.kind === 'user' ? 'utente' : r.kind === 'dm' ? 'privato' : 'pubblico'} · ${r.n} 🚩 · ${r.t ? day(r.t) + ' ' + new Date(r.t).toLocaleTimeString('it-IT', {hour: '2-digit', minute: '2-digit'}) : ''}</span></div>
      <div class="txt">${esc(r.text || (r.audio ? '[messaggio vocale]' : r.kind === 'user' ? '[pseudonimo o comportamento]' : ''))}</div>
      <div class="by">${esc(r.reasons.join(', '))}${r.by.length ? ' · da ' + esc(r.by.slice(0, 4).join(', ')) : ''}</div>
      <div class="pop-row">${r.audio && r.kind === 'msg' ? '<button type="button" data-a="play">▶</button>' : ''}${r.kind === 'msg' ? '<button type="button" data-a="del">🗑 Cancella</button>' : ''}<button type="button" data-a="ban" class="danger">⛔ Sospendi</button><button type="button" data-a="ok">✓ Ignora</button></div></div>`).join('')
      : '<div class="empty">Nessuna segnalazione aperta 🎉</div>')
    + `<h3>Account sospesi</h3>` + (Object.keys(bans).length ? Object.entries(bans).map(([u, b]) => `<div class="modrow"><div class="who"><b>${esc(b.name || u)}</b><span>${b.t ? day(b.t) : ''}</span></div><div class="by">${esc(b.why || '')}</div><div class="pop-row"><button type="button" data-unban="${esc(u)}">Riattiva</button></div></div>`).join('') : '<div class="empty">Nessuno</div>');
}
async function modDelete(mid){ await db.ref('msgs/' + mid).remove(); await db.ref('audio/' + mid).remove().catch(() => {}); await db.ref('votes/' + mid).remove().catch(() => {}); }
async function modAct(r, a){
  try {
    if (a === 'play') { const m = msgsById.get(r.mid) || {mid: r.mid, audio: true}; play(m); return; }
    if (a === 'del' || a === 'ban') { if (r.kind === 'msg' && r.mid) await modDelete(r.mid); }
    if (a === 'ban') {
      await db.ref('bans/' + r.author).set({name: str(r.name, 20), why: r.reasons.join(', ').slice(0, 120), t: TS});
      await db.ref('cars/' + r.author).remove().catch(() => {});
      const s = await db.ref('msgs').orderByChild('uid').equalTo(r.author).limitToLast(50).once('value');
      const ids = []; s.forEach(c => { ids.push(c.key); }); for (const id of ids) await modDelete(id).catch(() => {});
    }
    await db.ref('reports/' + r.key).remove();
    toast(a === 'ban' ? `⛔ ${r.name} sospeso e contenuti rimossi` : a === 'del' ? '🗑 Contenuto rimosso' : 'Segnalazione chiusa');
  } catch (e) { toast('Azione non riuscita: ' + (e.code || e.message)); }
}

connect();
resume();
renderFavs();
}
