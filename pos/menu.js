/* IDS NEXT POS - Menu Master "Add menu" (3 ways in, 3 steps).
   Ways in: type items / photo or PDF of the menu (text is read on this device). The Excel-file way in was removed.
   Step 1 collects items in a waiting list (not in Menu Master). Step 2 maps default data (Kitchen, Menu Type, Cost %, flags, ...) to
   the ticked groups and sets an item code range for each group. Step 3 shows every field; Confirm adds the items to Menu Master.
   Menu Group / Touch Screen Group names come from the menu itself (missing ones are added to screens 7 and 9). Short Name = first 10 characters of the name.
   Honest scope: PDF import reads PDFs that contain real text; photos / scanned PDFs use the bundled tesseract.js OCR (English, on this device) which works on clear printed menus only. */
(function () {
'use strict';
const A = () => window.__idsApi;
const $ = (s, r) => (r || document).querySelector(s);
const esc = s => A().esc(s);
const m = () => A().BY.menu_master;
const ST = { x: null, page: 0, rpage: 0, step: 1, showErr: false, sel: new Set(), note: '', info: '', infoBad: false, busy: false, ocr: false, skipped: [], selG: null, created: null };   // x = parsed excel session
const norm = s => String(s == null ? '' : s).toLowerCase().replace(/#/g, 'no').replace(/%/g, 'pct').replace(/[^a-z0-9]/g, '');
const SYN = {
  B: ['outletcode', 'outlet', 'restaurant', 'rescod', 'rescode', 'restaurantcode', 'outletname'],
  C: ['itemcode', 'itmcod', 'code', 'itemno', 'itemnumber', 'plu', 'sku'],
  D: ['name', 'itemname', 'menuitem', 'item', 'dish', 'dishname', 'menuitemname', 'itemdescription'],
  E: ['shortname', 'shtnam', 'short', 'shortdescription'],
  F: ['menugroup', 'menugroupname', 'group'],
  G: ['kitchencode', 'kitchen'],
  H: ['touchscreengroup', 'touchgroup', 'touchscreen', 'screengroup'],
  I: ['cost', 'costpct', 'costpercent', 'costpercentage', 'foodcost'],
  J: ['menutype', 'type', 'itemtype'],
  K: ['defaultbill', 'bill', 'billno'],
  L: ['printorder', 'order', 'printseq'],
  M: ['discountflag', 'discount', 'discountallowed'],
  N: ['ncflag', 'nc', 'nonchargeable'],
  O: ['description', 'desc', 'portion', 'size', 'portionsize', 'quantity', 'qty', 'variant', 'serving'],
  P: ['uom', 'unit', 'unitofmeasure'],
  Q: ['currency', 'curr', 'ccy'],
  R: ['rate', 'price', 'mrp', 'amount', 'sellingprice', 'saleprice']
};
const CATSYN = ['category', 'menucategory', 'section', 'course', 'class', 'menusection', 'categoryname', 'cat'];
const MAXF = 25 * 1024 * 1024;

/* ---------- state helpers ---------- */
const mm = () => A().S.mm;
const colI = L => A().colIdx(m(), L);
const newRow = cat => { const r = { id: A().nid(), cat: cat || '', v: m().cols.map(() => '') }; if (mm().outlet) r.v[colI('B')] = mm().outlet; return r; };
function pushUndo(label) { const s = mm(); s.undo.push({ label, stage: JSON.stringify(s.stage), ranges: JSON.stringify(s.ranges) }); if (s.undo.length > 20) s.undo.shift(); }
function undo() {
  const s = mm(), u = s.undo.pop(); if (!u) return;
  s.stage = JSON.parse(u.stage); s.ranges = JSON.parse(u.ranges); A().saveSoon(); A().toast('Undone: ' + u.label); A().render();
}
const touch = () => { A().saveSoon(); };

/* ---------- .xlsx reader (local) ---------- */
const colIx = ref => /^[A-Z]+/i.exec(ref)[0].toUpperCase().split('').reduce((a, ch) => a * 26 + ch.charCodeAt(0) - 64, 0) - 1;
const kids = (el, name) => Array.from(el.getElementsByTagNameNS('*', name));
async function parseXlsx(buf) {
  const u8 = new Uint8Array(buf);
  if (u8[0] === 0xD0 && u8[1] === 0xCF) throw new Error('This looks like an old .xls file. Open it in Excel, choose Save As > Excel Workbook (.xlsx) and import that file.');
  if (!(u8[0] === 0x50 && u8[1] === 0x4B)) throw new Error('This is not an Excel .xlsx file.');
  let zip; try { zip = await JSZip.loadAsync(buf); } catch (e) { throw new Error('The file could not be opened. It may be damaged or password-protected.'); }
  const txt = async p => { const f = zip.file(p); return f ? f.async('string') : null; };
  const xml = s => new DOMParser().parseFromString(s, 'application/xml');
  const wbx = await txt('xl/workbook.xml'); if (!wbx) throw new Error('This file does not look like an Excel workbook.');
  const wb = xml(wbx), rels = xml((await txt('xl/_rels/workbook.xml.rels')) || '<r/>'), relMap = {};
  kids(rels, 'Relationship').forEach(r => { let t = r.getAttribute('Target') || ''; t = t.startsWith('/') ? t.slice(1) : 'xl/' + t.replace(/^\.\//, ''); relMap[r.getAttribute('Id')] = t; });
  const shared = []; const ssx = await txt('xl/sharedStrings.xml');
  if (ssx) kids(xml(ssx), 'si').forEach(si => { let t = ''; kids(si, 't').forEach(x => { const p = x.parentNode.localName; if (p === 'si' || p === 'r') t += x.textContent; }); shared.push(t); });
  const sheets = [];
  for (const sh of kids(wb, 'sheet')) {
    if (sh.getAttribute('state') === 'veryHidden') continue;
    const path = relMap[sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id') || sh.getAttribute('r:id')]; const sx = path && await txt(path); if (!sx) continue;
    const rows = [];
    kids(xml(sx), 'row').forEach(re => {
      const rn = +re.getAttribute('r') || (rows.length + 1); if (rn > 20000) return;
      const arr = rows[rn - 1] || (rows[rn - 1] = []);
      Array.from(re.children).forEach(ce => {
        if (ce.localName !== 'c') return;
        const t = ce.getAttribute('t') || 'n', ve = Array.from(ce.children).find(x => x.localName === 'v'), v = ve ? ve.textContent : '';
        let out = '';
        if (t === 's') out = shared[+v] != null ? shared[+v] : '';
        else if (t === 'str') out = v;
        else if (t === 'inlineStr') { const ie = Array.from(ce.children).find(x => x.localName === 'is'); out = ie ? kids(ie, 't').map(x => x.textContent).join('') : ''; }
        else if (t === 'b') out = v === '1' ? 'TRUE' : 'FALSE';
        else if (t === 'e') out = '';
        else if (v !== '') { const n = Number(v); out = (!isNaN(n) && /[.eE]/.test(v)) ? String(+n.toFixed(10)) : v; }
        arr[colIx(ce.getAttribute('r') || 'A1')] = out;
      });
    });
    for (let i = 0; i < rows.length; i++) if (!rows[i]) rows[i] = [];
    sheets.push({ name: sh.getAttribute('name'), rows });
  }
  if (!sheets.length) throw new Error('No worksheets were found in this file.');
  return sheets;
}
function guessHeader(rows) {
  for (let i = 0; i < Math.min(rows.length, 30); i++) {
    const c = (rows[i] || []).filter(x => String(x || '').trim() !== ''); if (c.length < 2) continue;
    if (c.filter(x => isNaN(+String(x).replace(/,/g, ''))).length / c.length >= 0.6) return i;
  }
  return 0;
}
function autoMap(headers) {
  const map = {}, used = new Set(), nh = headers.map(norm);
  const take = (key, syns) => { for (const s of syns) { const i = nh.findIndex((h, ix) => h === s && !used.has(ix)); if (i >= 0) { map[key] = i; used.add(i); return; } } };
  take('cat', CATSYN);
  Object.keys(SYN).forEach(L => take(L, SYN[L]));
  // second pass: a header that merely CONTAINS a clear keyword (e.g. "Price (INR)", "Dish name") for fields still unmapped
  const contain = (key, syns) => { if (map[key] != null) return; for (const sy of syns) { if (sy.length < 4) continue; const i = nh.findIndex((h, ix) => !used.has(ix) && h.includes(sy)); if (i >= 0) { map[key] = i; used.add(i); return; } } };
  contain('cat', CATSYN); ['D', 'R', 'O', 'E', 'P', 'Q', 'G', 'H', 'F', 'J', 'B', 'C'].forEach(L => contain(L, SYN[L]));
  return map;
}

/* ---------- PDF text reader ---------- */
let pdfLib = null;
async function loadPdfJs() {
  if (pdfLib) return pdfLib;
  try {
    await loadScript('./lib/pdf_bundle.js', 'x');
    const url = t => URL.createObjectURL(new Blob([t], { type: 'text/javascript' }));
    pdfLib = await import(url(window.__IDS_PDF.lib)); pdfLib.GlobalWorkerOptions.workerSrc = url(window.__IDS_PDF.worker); return pdfLib;
  } catch (e) { throw new Error('PDF reading is not available in this browser. Please use Chrome or Edge, or type the items.'); }
}
async function pdfLines(buf) {
  const lib = await loadPdfJs();
  const doc = await lib.getDocument({ data: new Uint8Array(buf) }).promise, lines = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const tc = await (await doc.getPage(p)).getTextContent(), rows = [];
    tc.items.forEach(it => { if (!String(it.str).trim()) return; const y = Math.round(it.transform[5]), x = it.transform[4]; let r = rows.find(r => Math.abs(r.y - y) <= 2); if (!r) rows.push(r = { y, parts: [] }); r.parts.push({ x, s: it.str }); });
    rows.sort((a, b) => b.y - a.y).forEach(r => lines.push(r.parts.sort((a, b) => a.x - b.x).map(q => q.s).join(' ').replace(/\s+/g, ' ').trim()));
  }
  return lines.filter(Boolean);
}

/* ---------- OCR (photo / scanned menu) — bundled tesseract.js, runs on this device, English only ---------- */
let ocrWorker = null, ocrBusy = false;
function ocrProgress(txt) { const e = document.querySelector('#mmOcrMsg'); if (e) e.textContent = txt; }
function loadScript(src, force) { return new Promise((ok, no) => { if (!force && window.Tesseract && /tesseract/.test(src)) return ok(); if (force && ((/pdf_bundle/.test(src) && window.__IDS_PDF) || (/ocr_bundle/.test(src) && window.__IDS_OCR))) return ok(); const t = document.createElement('script'); t.src = src; t.onload = ok; t.onerror = () => no(new Error('x')); document.head.appendChild(t); }); }
async function getOcr() {
  if (ocrWorker) return ocrWorker;
  try { await loadScript('./lib/ocr/tesseract.min.js'); await loadScript('./lib/ocr/ocr_bundle.js', 'x'); } catch (e) { throw new Error('Photo reading is not available in this browser. Please use Chrome or Edge, or type the items.'); }
  const B = window.__IDS_OCR; let last = 0;
  // everything is carried inside the page (no files are fetched), so this also works when index.html is opened by double-click
  ocrWorker = await window.Tesseract.createWorker('eng', 1, { langPath: 'lang', workerPath: URL.createObjectURL(new Blob([B.worker], { type: 'text/javascript' })), workerBlobURL: false, gzip: false, cacheMethod: 'none',
    logger: m => { if (m.status === 'recognizing text') { const p = Math.round(m.progress * 100); if (p !== last) { last = p; ocrProgress('Reading the menu… ' + p + '%'); } } else if (m.status) ocrProgress('Preparing the reader…'); } });
  return ocrWorker;
}
// make a clean grey, high-contrast copy at a size the reader likes (about 2000 px wide)
function prepCanvas(src, w, h) {
  const k = Math.min(3, Math.max(0.5, 2000 / w)), c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(src, 0, 0, c.width, c.height);
  const d = x.getImageData(0, 0, c.width, c.height), a = d.data; let lo = 255, hi = 0; const g = new Uint8Array(a.length / 4);
  for (let i = 0, j = 0; i < a.length; i += 4, j++) { const v = (a[i] * 0.3 + a[i + 1] * 0.59 + a[i + 2] * 0.11) | 0; g[j] = v; if (v < lo) lo = v; if (v > hi) hi = v; }
  const span = Math.max(1, hi - lo); let dark = 0; for (let j = 0; j < g.length; j += 7) if (g[j] < lo + span / 2) dark++;
  const invert = dark > g.length / 7 * 0.55;   // mostly dark background (light text): flip to dark text on light
  for (let i = 0, j = 0; i < a.length; i += 4, j++) { let v = (g[j] - lo) * 255 / span; if (invert) v = 255 - v; a[i] = a[i + 1] = a[i + 2] = v; }
  x.putImageData(d, 0, 0); return c;
}
let ocrLow = [];   // lines the reader was not sure about
const cleanOcr = l => l.replace(/[|_~`]+/g, ' ').replace(/\s+/g, ' ').trim();
async function ocrCanvas(c) { const w = await getOcr(); const r = await w.recognize(c), out = [];
  (r.data.lines || []).forEach(l => { const t = cleanOcr(l.text || ''); if (t.length > 1) { out.push(t); if ((l.confidence || 0) < 88 || (l.words || []).some(x => x.confidence < 70 && /\d|[A-Za-z]{3,}/.test(x.text))) ocrLow.push(t); } });
  return out.length ? out : (r.data.text || '').split('\n').map(cleanOcr).filter(l => l.length > 1); }
async function ocrImageFile(f) {
  const bmp = await createImageBitmap(f); const c = prepCanvas(bmp, bmp.width, bmp.height); return ocrCanvas(c);
}
async function ocrPdfBuf(buf) {
  const lib = await loadPdfJs(), doc = await lib.getDocument({ data: new Uint8Array(buf) }).promise, out = [];
  for (let p = 1; p <= Math.min(doc.numPages, 12); p++) {
    ocrProgress(`Page ${p} of ${Math.min(doc.numPages, 12)}…`);
    const pg = await doc.getPage(p), vp = pg.getViewport({ scale: 2.5 }), c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
    await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise; out.push(...await ocrCanvas(prepCanvas(c, c.width, c.height)));
  }
  return out;
}
const PRICE_END = /(?:₹|Rs\.?|INR|\$)?\s*(\d{1,6}(?:[.,]\d{1,2})?)\s*(?:\/-|\*)?\s*$/i;
function parseMenuLines(lines) {
  const items = [], skipped = []; let cat = '', last = null, longDesc = 0;
  const priceTokens = s => (s.match(/(?:₹|Rs\.?|INR|\$)?\s*\d{1,6}(?:[.,]\d{1,2})?(?:\/-)?/gi) || []);
  lines.forEach(line => {
    const t = line.replace(/\.{2,}/g, ' ').replace(/\s+/g, ' ').trim(); if (!t) return;
    const mm_ = PRICE_END.exec(t);
    if (mm_ && /[A-Za-z]{2,}/.test(t.slice(0, mm_.index))) {
      const head = t.slice(0, mm_.index).trim(), prices = priceTokens(t.slice(Math.max(0, head.length - 0)));
      if (priceTokens(head).length && /\d{2,}\s*[\/|]\s*\d{2,}|\d{2,}\s+\d{2,}\s*$/.test(t)) { skipped.push({ line: t, why: 'More than one price on the line (portions). Add these items by hand or in Excel.' }); last = null; return; }
      const name = head.replace(/[-–—:|,]+$/, '').trim(); if (!name) { skipped.push({ line: t, why: 'No item name found.' }); return; }
      const it = { cat, name, price: mm_[1].replace(',', '.'), desc: '' }; items.push(it); last = it; return;
    }
    if (last && !last.desc && t.length <= 10 && !/^[A-Z0-9\s&-]+$/.test(t)) { last.desc = t; last = null; return; }
    if (last && !mm_ && t.length > 10 && t.length < 160 && /[a-z]/.test(t) && !/^[A-Z0-9\s&'-]+$/.test(t)) { longDesc++; last = null; return; }
    if (t.length <= 45 && !mm_) { cat = t.replace(/[:\-–—]+$/, '').trim(); last = null; return; }
    skipped.push({ line: t, why: 'Could not tell if this is an item or a heading.' });
  });
  return { items, skipped, longDesc };
}

/* ---------- value conversion for imports ---------- */
function cleanValue(L, raw) {
  const c = m().cols[colI(L)]; let v = String(raw == null ? '' : raw).trim(); if (v === '') return '';
  if (L === 'R') v = v.replace(/[^\d.\-]/g, '');
  else if (L === 'I') v = v.replace('%', '').trim();
  else if (c.k === 'list' && c.opts) {
    const hit = c.opts.find(o => o.toLowerCase() === v.toLowerCase());
    if (hit) v = hit; else if (L === 'J') { const h2 = c.opts.find(o => o.toLowerCase() === v.toLowerCase().replace(/s$/, '')); if (h2) v = h2; } else if (L === 'M' || L === 'N') { if (/^(y|yes|true|1)$/i.test(v)) v = 'Yes'; else if (/^(n|no|false|0)$/i.test(v)) v = 'No'; }
  } else if (c.k === 'list') { const hit = A().optsOf(m(), c, { v: m().cols.map(() => '') }).find(o => o.toLowerCase() === v.toLowerCase()); if (hit) v = hit; }
  else if (c.k === 'int' && /^\d+\.0+$/.test(v)) v = v.replace(/\.0+$/, '');
  return v;
}

/* ---------- validation of the waiting list ---------- */
function stageErrors() {
  const M = m(), E = A().ent(M), map = new Map(), list = [];
  const push = (r, ci, msg) => { const k = r.id + ':' + ci; if (!map.has(k)) { map.set(k, msg); list.push({ r, ci, msg }); } };
  const existing = A().rowsOf(M), keyOf = (v) => [v[colI('B')], v[colI('C')], v[colI('O')]].map(x => String(x || '').trim().toLowerCase()).join('|');
  const seen = new Map(); existing.forEach(r => seen.set(keyOf(r.v), String(r.v[colI('D')] || '').trim().toLowerCase()));
  const codeName = new Map(); existing.forEach(r => { const k = String(r.v[colI('B')]).trim() + '|' + String(r.v[colI('C')]).trim(); if (!codeName.has(k)) codeName.set(k, String(r.v[colI('D')]).trim().toLowerCase()); });
  mm().stage.forEach(r => {
    E.forEach(ci => { const c = M.cols[ci], val = String(r.v[ci] || '').trim(); if (val === '') { if (c.req) push(r, ci, 'Mandatory.'); return; } const msg = A().cellMsg(M, c, val, r); if (msg) push(r, ci, msg); });
    const k = keyOf(r.v);
    if (String(r.v[colI('C')]).trim()) {
      if (seen.has(k)) push(r, colI('C'), 'Duplicate item code for this outlet and description (already in Menu Master or earlier in this list).'); else seen.set(k, String(r.v[colI('D')]).trim().toLowerCase());
      const ck = String(r.v[colI('B')]).trim() + '|' + String(r.v[colI('C')]).trim(), nm = String(r.v[colI('D')]).trim().toLowerCase();
      if (codeName.has(ck) && codeName.get(ck) !== nm) push(r, colI('C'), `Item code ${r.v[colI('C')]} is already used for "${codeName.get(ck)}" in this outlet.`); else if (!codeName.has(ck)) codeName.set(ck, nm);
    }
  });
  return { map, list };
}
const missingReport = () => {
  const M = m(), rep = M.cols.map(() => 0);
  mm().stage.forEach(r => M.cols.forEach((c, ci) => { if (c.req && String(r.v[ci] || '').trim() === '') rep[ci]++; }));
  return rep;
};


/* ---------- helpers for the 3-step flow ---------- */
const BLANKROW = () => ({ v: m().cols.map(() => '') });
const grpOpts = () => A().optsOf(m(), m().cols[colI('F')], BLANKROW());
const grpOf = r => String(r.v[colI('F')] || '').trim();
const DEF_FIELDS = ['G', 'I', 'L', 'K', 'M', 'N', 'P', 'Q'];      // Kitchen, Cost %, Print Order, Default Bill, Discount, NC, UOM, Currency (Menu Type is detected from the menu)
const NEED_FIELDS = DEF_FIELDS.slice();
const baseDefs = () => ({ K: '1', L: '1', M: 'Yes', N: 'Yes', P: 'Portions', Q: 'INR' });
const defsOf = () => { const s = mm(); if (!s.defs) s.defs = baseDefs(); return s.defs; };
const autoShort = n => String(n || '').trim().slice(0, 10).trim();             // Short Name = first 10 characters of the item name
function groupsInUse() { const seen = new Set(), out = []; mm().stage.forEach(r => { const g = grpOf(r); if (g && !seen.has(g)) { seen.add(g); out.push(g); } }); return out; }
/* Menu Type is detected from the group and item name: Food (default), Soft Drink, Liquor, Tobacco. The customer can change it for any item. */
const T_TOB = /\b(cigarettes?|cigars?|tobacco|hookah|shisha)\b/i, T_NONALC = /non[\s-]?alcoholic|mocktails?|virgin/i;
const T_LIQ = /\b(whisk(?:e)?y|vodka|rum|gin|brandy|beers?|lager|wines?|scotch|cognac|tequila|liquors?|liqueurs?|champagne|cocktails?|bourbon|breezers?|sangria|cider|spirits?|single malt|stout|draught|draft|vermouth|prosecco|sake|ipa|alcohol(?:ic)?)\b/i;
const T_FOODG = /\b(starters?|soups?|salads?|main|mains|curry|curries|rice|biryani|breads?|roti|naan|desserts?|sweets?|snacks?|breakfast|lunch|dinner|pizzas?|pasta|burgers?|sandwich(?:es)?|noodles?|chinese|tandoor|tandoori|kebabs?|appetizers?|appetisers?|sizzlers?|thali|combo|veg|non[\s-]?veg|chicken|mutton|fish|seafood|egg|eggs|ice ?cream|fast food|continental|italian|south indian|north indian|food)\b/i;
const T_SOFT = /\b(soft ?drinks?|soda|cola|coke|pepsi|sprite|fanta|thums ?up|limca|mirinda|7 ?up|juices?|water|aerated|shakes?|milk ?shakes?|lassi|lemonade|nimbu|energy drinks?|red bull|tonic|squash|smoothies?|cold coffee|iced tea|tea|coffee|beverages?|drinks?)\b/i;
function detectType(group, name) {
  const g = String(group || ''), n = String(name || ''), both = g + ' ' + n;
  if (T_TOB.test(both)) return 'Tobacco';
  if (T_NONALC.test(both)) return 'Soft Drink';
  if (T_LIQ.test(g)) return 'Liquor';
  if (T_FOODG.test(g)) return 'Food';
  if (T_SOFT.test(g)) return T_LIQ.test(n) ? 'Liquor' : 'Soft Drink';
  if (T_LIQ.test(n)) return 'Liquor';
  if (T_SOFT.test(n)) return 'Soft Drink';
  return 'Food';
}
function retype(r, P) {     // re-detect the Menu Type of a row (unless the customer chose it by hand) and update the box on screen
  if (r.jm) return; const J = colI('J'); r.v[J] = detectType(grpOf(r), r.v[colI('D')]);
  const el = P && P.querySelector(`tr[data-sid="${r.id}"] select[data-sci="${J}"]`); if (el) el.value = r.v[J];
}
function mkRow(group, name, rate) {
  const r = { id: A().nid(), cat: '', v: m().cols.map(() => '') }, s = mm();
  if (s.outlet) r.v[colI('B')] = s.outlet;
  r.v[colI('F')] = String(group || '').trim(); r.v[colI('D')] = String(name || '').trim(); r.v[colI('E')] = autoShort(name); r.v[colI('R')] = rate == null ? '' : String(rate); r.v[colI('J')] = detectType(group, name);
  return r;
}
// same group typed with different capital letters becomes one group (the first spelling wins)
function unifyGroups() {
  const first = new Map(); mm().stage.forEach(r => { const g = grpOf(r); if (g && !first.has(g.toLowerCase())) first.set(g.toLowerCase(), g); });
  mm().stage.forEach(r => { const g = grpOf(r); if (g) r.v[colI('F')] = first.get(g.toLowerCase()); });
}

/* ---------- item code ranges (per Menu Group) ---------- */
function rangeProblems() {
  const gs = groupsInUse(), R = mm().ranges, probs = [], iv = [];
  gs.forEach(c => {
    const r = R[c]; if (!r || ((r.from === '' || r.from == null) && (r.to === '' || r.to == null))) return;
    const a = +r.from, b = +r.to;
    if (!/^\d+$/.test(String(r.from)) || !/^\d+$/.test(String(r.to))) { probs.push(`${c}: enter whole numbers for From and To.`); return; }
    if (a < 1 || b > 9999) probs.push(`${c}: codes must be between 1 and 9999.`);
    if (a > b) probs.push(`${c}: "From" cannot be higher than "To".`);
    iv.push({ c, a, b });
  });
  for (let i = 0; i < iv.length; i++) for (let j = i + 1; j < iv.length; j++) if (iv[i].a <= iv[j].b && iv[j].a <= iv[i].b) probs.push(`Ranges overlap: ${iv[i].c} (${iv[i].a}–${iv[i].b}) and ${iv[j].c} (${iv[j].a}–${iv[j].b}).`);
  return probs;
}
function autoRanges(start, size) {
  const gs = groupsInUse(); if (!gs.length) return 'Add items with a Menu Group first.';
  if (!/^\d+$/.test(start) || !/^\d+$/.test(size) || +start < 1 || +size < 1) return 'Enter a start number and a range size (whole numbers).';
  let n = +start; const R = mm().ranges;
  for (const g of gs) { const a = n, b = n + +size - 1; if (b > 9999) return 'Codes cannot go above 9999. Use a smaller start or size.'; R[g] = { from: String(a), to: String(b) }; n = b + 1; }
  return '';
}
function assignCodes() {      // returns '' on success or a message; nothing is assigned when a message is returned
  const gs = groupsInUse(), R = mm().ranges, M = m(), ci = colI('C');
  const probs = rangeProblems(); if (probs.length) return probs.join(' ');
  const used = new Set(); A().rowsOf(M).forEach(r => { const c = String(r.v[ci]).trim(); if (c) used.add(+c); });
  mm().stage.forEach(r => { const c = String(r.v[ci]).trim(); if (c) used.add(+c); });
  const plan = [], msgs = [];
  for (const g of gs) {
    const its = mm().stage.filter(r => grpOf(r) === g && !String(r.v[ci]).trim()); if (!its.length) continue;
    const r = R[g]; if (!r || r.from === '' || r.to === '' || r.from == null) { msgs.push(`${g}: set an Item Code From and To (${its.length} item(s) need codes).`); continue; }
    const free = []; for (let n = +r.from; n <= +r.to && free.length < its.length; n++) if (!used.has(n)) free.push(n);
    if (free.length < its.length) { msgs.push(`${g}: range ${r.from}–${r.to} has room for only ${free.length} more code(s) but ${its.length} item(s) need one.`); continue; }
    its.forEach((it, k) => { plan.push([it, free[k]]); used.add(free[k]); });
  }
  if (msgs.length) return msgs.join(' ');
  plan.forEach(([it, n]) => { it.v[ci] = String(n); mm().auto.add(it.id + ':' + ci); });
  return '';
}
function ensureRanges() {      // a group without a range gets a block of 100 (or more) codes, after the highest range already used, starting at 1001
  const s = mm(), gs = groupsInUse(), ci = colI('C');
  const need = gs.filter(g => { const r = s.ranges[g]; return !(r && /^\d+$/.test(String(r.from)) && /^\d+$/.test(String(r.to))) && s.stage.some(x => grpOf(x) === g && !String(x.v[ci]).trim()); });
  if (!need.length) return '';
  let n = 1001; Object.values(s.ranges).forEach(r => { if (r && /^\d+$/.test(String(r.to))) n = Math.max(n, +r.to + 1); });
  for (const g of need) { const cnt = s.stage.filter(x => grpOf(x) === g).length, size = Math.max(100, Math.ceil(cnt / 100) * 100), a = n, b = n + size - 1; if (b > 9999) return 'Item codes cannot go above 9999; please set smaller ranges.'; s.ranges[g] = { from: String(a), to: String(b) }; n = b + 1; }
  return '';
}

/* ---------- Menu Group / Touch Screen Group: made from the menu's own group names ---------- */
function addSetupRows(id, rows) {
  const mod = A().BY[id], d = A().S.data[id];
  while (d.rows.length && !A().isUsed(mod, d.rows[d.rows.length - 1].v)) d.rows.pop();
  rows.forEach(v => d.rows.push({ id: A().nid(), v }));
}
function ensureGroups() {      // returns { made: [...], err }. Group names are checked first, so nothing is added when there is an error.
  const s = mm(), plan = [];
  for (const [id, L] of [['menu_groups', 'F'], ['touch_screen_groups', 'H']]) {
    const mod = A().BY[id], ci = colI(L), K = A().colIdx(mod, 'K'), D = A().colIdx(mod, 'L');
    const have = new Set(A().rowsOf(mod).map(r => String(r.v[D]).trim().toLowerCase())), used = new Set(A().rowsOf(mod).map(r => +r.v[K]).filter(n => n > 0));
    const names = []; s.stage.forEach(r => { const g = String(r.v[ci] || '').trim(); if (g && !have.has(g.toLowerCase()) && !names.some(n => n.toLowerCase() === g.toLowerCase())) names.push(g); });
    if (!names.length) continue;
    if (A().rowsOf(mod).length + names.length > mod.max) return { made: [], err: `The ${mod.sheet || id} screen has room for only ${mod.max - A().rowsOf(mod).length} more group(s).` };
    const rows = []; let n = 0;
    for (const g of names) {
      if (g.length < 3 || g.length > 30) return { made: [], err: `The group name "${g}" must be 3 to 30 characters long. Change it in step 1.` };
      do { n++; } while (used.has(n)); if (n > 999) return { made: [], err: 'No free group code is left (maximum 999).' };
      used.add(n); rows.push([String(n), g, g.slice(0, 10).trim()]);
    }
    plan.push([id, rows]);
  }
  plan.forEach(([id, rows]) => addSetupRows(id, rows));
  return { made: plan.map(([id, rows]) => ({ id, names: rows.map(r => r[1]) })), err: '' };
}

/* ---------- step 2: map default data to the ticked groups ---------- */
const isTicked = g => !ST.selG || ST.selG.has(g);
function groupMissing(g) {
  const M = m(), rows = mm().stage.filter(r => grpOf(r) === g);
  return NEED_FIELDS.filter(L => rows.some(r => !String(r.v[colI(L)] || '').trim())).map(L => M.cols[colI(L)].h);
}
function applyDefaults() {      // returns { ok, msg }
  const s = mm(), M = m(), d = defsOf(), gs = groupsInUse().filter(isTicked);
  if (!gs.length) return { ok: false, msg: 'Tick at least one group.' };
  const filled = DEF_FIELDS.filter(L => String(d[L] || '').trim() !== ''); if (!filled.length) return { ok: false, msg: 'Choose at least one value first.' };
  const probs = []; filled.forEach(L => { const c = M.cols[colI(L)], msg = A().cellMsg(M, c, String(d[L]).trim(), BLANKROW()); if (msg) probs.push(`${c.h}: ${msg}`); });
  if (probs.length) return { ok: false, msg: probs.join(' ') };
  pushUndo('Map default data'); s.auto = s.auto || new Set(); let n = 0;
  s.stage.forEach(r => { if (!gs.includes(grpOf(r))) return; filled.forEach(L => { const ci = colI(L); r.v[ci] = String(d[L]).trim(); s.auto.add(r.id + ':' + ci); }); n++; });
  touch(); return { ok: true, msg: `Default data mapped to ${n} item(s) in: ${gs.join(', ')}.` };
}
const dropEmpty = () => { const D = colI('D'), R = colI('R'); mm().stage = mm().stage.filter(r => String(r.v[D] || '').trim() || String(r.v[R] || '').trim()); };   // an empty row typed by mistake is dropped
function itemProblems() {       // step 1 checks: group, name, short name, rate
  const M = m(), out = new Map(); const E = stageErrors().map;
  mm().stage.forEach(r => {
    ['D', 'E', 'R'].forEach(L => { const e = E.get(r.id + ':' + colI(L)); if (e) out.set(r.id + ':' + colI(L), e); });
    const g = grpOf(r); if (!g) out.set(r.id + ':' + colI('F'), 'Mandatory.'); else if (g.length < 3 || g.length > 30) out.set(r.id + ':' + colI('F'), 'Group name must be 3 to 30 characters.');
    const th = String(r.v[colI('H')] || '').trim(); if (th && (th.length < 3 || th.length > 30)) out.set(r.id + ':' + colI('H'), 'Touch Screen Group name must be 3 to 30 characters.');
    if (!String(r.v[colI('J')] || '').trim()) out.set(r.id + ':' + colI('J'), 'Choose a Menu Type.');
  });
  return out;
}
/* "Review menu": fills everything that is still empty, makes the groups and the item codes. Returns '' when the review can open. */
function prepareFinal() {
  const M = m(), s = mm(); dropEmpty(); if (!s.stage.length) return 'Add items first.';
  s.auto = s.auto || new Set();
  const noG = s.stage.filter(r => !grpOf(r)).length; if (noG) return `${noG} item(s) have no Menu Group. Type a group in step 1.`;
  const outs = A().optsOf(M, M.cols[colI('B')], BLANKROW()); if (!s.outlet && outs.length === 1) s.outlet = outs[0];
  if (!s.outlet && s.stage.some(r => !String(r.v[colI('B')]).trim())) return 'Choose the Outlet first.';
  unifyGroups();
  const miss = groupsInUse().map(g => { const f = groupMissing(g); return f.length ? `${g} (${f.join(', ')})` : ''; }).filter(Boolean);
  if (miss.length) return 'Default data is still missing for: ' + miss.join('; ') + '. Choose the values, tick the groups and press "Map default data to menu".';
  const probs = rangeProblems(); if (probs.length) return probs.join(' ');
  pushUndo('Review menu'); const mark = (r, ci) => s.auto.add(r.id + ':' + ci);
  s.stage.forEach(r => { const H = colI('H'); if (!String(r.v[H]).trim()) { r.v[H] = grpOf(r); mark(r, H); } });   // Touch Screen Group = Menu Group
  s.stage.forEach(r => {
    const B = colI('B'); if (!String(r.v[B]).trim() && s.outlet) { r.v[B] = s.outlet; mark(r, B); }
    const E = colI('E'), D = colI('D'); if (!String(r.v[E]).trim() && String(r.v[D]).trim()) { r.v[E] = autoShort(r.v[D]); mark(r, E); }
  });
  const cm = assignCodes(); if (cm) return cm;
  const g = ensureGroups(); if (g.err) return g.err;      // the groups are created only when the codes could be given
  ST.created = g.made;
  touch(); return '';
}

/* ---------- rendering ---------- */
function selCell(c, ci, r, val) {
  const a = `data-sid="${r.id}" data-sci="${ci}"`;
  if (c.k === 'list') {
    const o = c.opts ? c.opts : A().optsOf(m(), c, r), oo = (val && !o.includes(val)) ? o.concat([val]) : o;
    return `<select ${a}><option value=""></option>${oo.map(x => `<option${x === val ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>`;
  }
  return `<input type="text" ${a} value="${esc(val)}" autocomplete="off" inputmode="${c.k === 'int' ? 'numeric' : c.k === 'dec' ? 'decimal' : 'text'}">`;
}
function stepper() {
  const t = ['Add items', 'Default data', 'Item code range', 'Review & confirm'];
  return `<ol class="mm-steps">${t.map((x, i) => `<li class="${ST.step === i + 1 ? 'on' : ST.step > i + 1 ? 'done' : ''}"><button type="button" data-step="${i + 1}" ${i + 1 >= ST.step ? 'disabled' : ''}><b>${ST.step > i + 1 ? '✓' : i + 1}</b> ${esc(x)}</button></li>`).join('')}</ol>`;
}
function newGroupsInfo() {
  const s = mm(), names = (id, L) => new Set(A().rowsOf(A().BY[id]).map(r => String(r.v[A().colIdx(A().BY[id], L)] || '').trim().toLowerCase()));
  const hm = names('menu_groups', 'L'), ht = names('touch_screen_groups', 'L'), nm = [], nt = [], seenM = new Set(), seenT = new Set(); let om = 0, ot = 0;
  s.stage.forEach(r => { const g = grpOf(r), t = String(r.v[colI('H')] || '').trim() || g;
    if (g && !seenM.has(g.toLowerCase())) { seenM.add(g.toLowerCase()); hm.has(g.toLowerCase()) ? om++ : nm.push(g); }
    if (t && !seenT.has(t.toLowerCase())) { seenT.add(t.toLowerCase()); ht.has(t.toLowerCase()) ? ot++ : nt.push(t); } });
  return `<div class="info">The software will create these in the next steps. <b>Menu Groups</b> (screen 7): ${nm.length ? 'new — ' + esc(nm.join(', ')) : 'none new'}${om ? ` (${om} already exist)` : ''}. <b>Touch Screen Groups</b> (screen 9): ${nt.length ? 'new — ' + esc(nt.join(', ')) : 'none new'}${ot ? ` (${ot} already exist)` : ''}.</div>`;
}
function itemsGridHtml() {
  const s = mm(), per = 25, pages = Math.max(1, Math.ceil(s.stage.length / per)); if (ST.page >= pages) ST.page = pages - 1;
  const P = ST.showErr ? itemProblems() : new Map(), gl = [...new Set(grpOpts().concat(groupsInUse()))];
  const tl = [...new Set(A().rowsOf(A().BY.touch_screen_groups).map(r => String(r.v[A().colIdx(A().BY.touch_screen_groups, 'L')] || '').trim()).filter(Boolean).concat(s.stage.map(r => String(r.v[colI('H')] || '').trim()).filter(Boolean)))];
  const err = (r, ci) => { const e = P.get(r.id + ':' + ci); return e ? `<div class="msg e">${esc(e)}</div>` : ''; };
  const cell = (r, L) => { const ci = colI(L); return `<td><input type="text" data-sid="${r.id}" data-sci="${ci}" value="${esc(r.v[ci])}" autocomplete="off" ${L === 'F' ? 'list="mmGrpDL" placeholder="e.g. Starters"' : ''} ${L === 'H' ? `list="mmTsgDL" placeholder="${esc(grpOf(r) || 'same as Menu Group')}"` : ''} ${L === 'R' ? 'inputmode="decimal"' : ''}>${err(r, ci)}</td>`; };
  const typeCell = r => { const ci = colI('J'), c = m().cols[ci], v = r.v[ci] || ''; return `<td><select data-sid="${r.id}" data-sci="${ci}"><option value=""></option>${c.opts.map(x => `<option${x === v ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>${err(r, ci)}</td>`; };
  let h = `<datalist id="mmGrpDL">${gl.map(g => `<option value="${esc(g)}">`).join('')}</datalist><datalist id="mmTsgDL">${tl.map(g => `<option value="${esc(g)}">`).join('')}</datalist><div class="tablewrap"><table class="mm-t" id="mmGrid"><thead><tr><th>#</th><th>Menu Group <span class="req">*</span></th><th>Touch Screen Group <small>(blank = same as Menu Group)</small></th><th>Item Name <span class="req">*</span></th><th>Short Name <small>(automatic)</small></th><th>Menu Type <small>(automatic)</small></th><th>Rate <span class="req">*</span></th><th></th></tr></thead><tbody>`;
  s.stage.slice(ST.page * per, ST.page * per + per).forEach((r, k) => {
    h += `<tr data-sid="${r.id}" class="${r.low ? 'mm-low' : ''}"><td>${r.low ? '<span title="The reader was not sure about this line">⚠</span> ' : ''}${ST.page * per + k + 1}</td>${cell(r, 'F')}${cell(r, 'H')}${cell(r, 'D')}${cell(r, 'E')}${typeCell(r)}${cell(r, 'R')}<td><button class="btn sm danger" type="button" data-sdel="${r.id}" aria-label="Remove item">✕</button></td></tr>`;
  });
  h += `</tbody></table></div>`;
  if (pages > 1) h += `<div class="pager"><button class="btn sm" data-spg="${ST.page - 1}" ${ST.page ? '' : 'disabled'}>‹ Prev</button><span class="count"> Page ${ST.page + 1} of ${pages} </span><button class="btn sm" data-spg="${ST.page + 1}" ${ST.page < pages - 1 ? '' : 'disabled'}>Next ›</button></div>`;
  return h + newGroupsInfo();
}
function step1() {
  const s = mm(); let h = `<div class="mm-card"><h3>1. Add your menu items <small>(menu group, touch screen group, item name, menu type and rate)</small></h3>
  <div class="mm-methods big"><button class="btn" id="mmManual" type="button">✍ Type items</button>
    <label class="btn" for="mmPhoto">🖼 Photo or PDF of the menu</label><input id="mmPhoto" type="file" accept="image/*,.pdf,application/pdf" multiple hidden></div>
  <p class="count">Choose one way. <b>Photo or PDF:</b> the menu groups, touch screen groups, item names and rates are read from your menu book (you can choose several pages at once; clear printed English menus only). Menu Type (Food / Soft Drink / Liquor) is detected from the group and item name; change it if it is wrong. Everything stays on this device.</p>`;
  if (ST.busy) h += `<div class="info" id="mmOcrMsg">Reading your menu…</div>`;
  if (ST.note) h += `<div class="info">${esc(ST.note)}</div>`;
  if (ST.ocr && s.stage.length && !ST.busy) h += `<div class="info">Read from a picture: names and prices can be wrong (for example 8 and 3, 0 and O). <b>Check every line against your menu.</b> ⚠ marks lines the reader was less sure about, but a line without ⚠ can also be wrong.</div>`;
  if (ST.skipped && ST.skipped.length) h += `<details class="mm-skip"><summary>${ST.skipped.length} line(s) could not be understood and were not added</summary><ul>${ST.skipped.slice(0, 60).map(x => `<li>${esc(x.line)}</li>`).join('')}</ul></details>`;
  if (!s.stage.length) h += `<p class="count">No items yet. Choose one of the two ways above.</p>`;
  else h += itemsGridHtml() + `<div class="bar"><button class="btn sm" id="mmAddRow" type="button">+ Add item</button><button class="btn sm" id="bkUndo" type="button" ${s.undo.length ? '' : 'disabled'}>Undo${s.undo.length ? ': ' + esc(s.undo[s.undo.length - 1].label) : ''}</button><button class="btn sm danger" id="mmClear" type="button">Remove all</button><span class="grow"></span><button class="btn primary" id="mmNext1" type="button">Confirm items, next: default data (${s.stage.length} items) ›</button></div>`;
  return h + `</div>`;
}
function step2() {
  const M = m(), s = mm(), d = defsOf(), gs = groupsInUse();
  const outs = A().optsOf(M, M.cols[colI('B')], BLANKROW()); if (!s.outlet && outs.length === 1) s.outlet = outs[0];
  const fld = L => { const c = M.cols[colI(L)], o = c.opts ? c.opts : (c.k === 'list' ? A().optsOf(M, c, BLANKROW()) : null), v = d[L] || '', a = `data-df="${L}"`;
    const inp = o ? `<select ${a}><option value=""></option>${(v && !o.includes(v) ? o.concat([v]) : o).map(x => `<option${x === v ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>` : `<input type="text" ${a} value="${esc(v)}" autocomplete="off" inputmode="${c.k === 'int' || c.k === 'dec' ? 'decimal' : 'text'}">`;
    return `<label>${esc(c.h)}${inp}</label>`; };
  const lack = ['G'].filter(L => !A().optsOf(M, M.cols[colI(L)], BLANKROW()).length);
  let h = `<div class="mm-card"><h3>2. Default data <small>(choose once, apply to the groups you tick)</small></h3>`;
  if (lack.length) h += `<div class="info na-banner">There is no Kitchen yet. Fill the <b>Kitchens</b> screen (11) first, then come back.</div>`;
  h += `<p class="count"><label>Outlet for these items <select id="mmOutlet"><option value="">${outs.length ? 'Select outlet' : 'Add outlets first (screen 1)'}</option>${outs.map(o => `<option${o === s.outlet ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></label></p>`;
  h += `<div class="mm-defs">${DEF_FIELDS.map(fld).join('')}</div>`;
  h += `<p class="count">Tick the groups these values are for, then press <b>Map default data to menu</b>. You can do it again with other values for other groups.</p>`;
  h += `<div class="tablewrap fit-columns"><table class="mm-t" id="mmGroups"><thead><tr><th><input type="checkbox" id="gtAll" ${gs.every(isTicked) ? 'checked' : ''} aria-label="Tick all groups"></th><th>Menu Group</th><th>Items</th><th>Default data</th></tr></thead><tbody>`;
  gs.forEach(g => { const n = s.stage.filter(x => grpOf(x) === g).length, miss = groupMissing(g);
    h += `<tr><td><input type="checkbox" data-gt="${esc(g)}" ${isTicked(g) ? 'checked' : ''}></td><td>${esc(g)}</td><td>${n}</td><td>${miss.length ? `<span class="chip miss">missing: ${esc(miss.join(', '))}</span>` : '<span class="chip ok">complete</span>'}</td></tr>`; });
  h += `</tbody></table></div>`;
  h += `<div class="bar"><button class="btn primary" id="mmApply" type="button">Map default data to menu</button></div>`;
  if (ST.info) h += `<div class="info ${ST.infoBad ? 'na-banner' : ''}">${esc(ST.info)}</div>`;
  h += `<div class="bar"><button class="btn" id="mmBack2" type="button">‹ Back to items</button><span class="grow"></span><button class="btn primary" id="mmNext2" type="button">Confirm default data, next: item code range ›</button></div></div>`;
  return h;
}
function step2Check() {      // '' when every group has its default data
  const M = m(), s = mm(); dropEmpty(); if (!s.stage.length) return 'Add items first.';
  const outs = A().optsOf(M, M.cols[colI('B')], BLANKROW()); if (!s.outlet && outs.length === 1) s.outlet = outs[0];
  if (!s.outlet && s.stage.some(r => !String(r.v[colI('B')]).trim())) return 'Choose the Outlet first.';
  unifyGroups();
  const miss = groupsInUse().map(g => { const f = groupMissing(g); return f.length ? `${g} (${f.join(', ')})` : ''; }).filter(Boolean);
  return miss.length ? 'Default data is still missing for: ' + miss.join('; ') + '. Choose the values, tick the groups and press "Map default data to menu".' : '';
}
function stepR() {
  const s = mm(), gs = groupsInUse(), probs = rangeProblems(), ci = colI('C');
  let h = `<div class="mm-card"><h3>3. Item code range <small>(you decide the item codes of each menu group)</small></h3>
  <p class="count">Each menu group gets its own block of item codes, in the order the groups appear in your menu. <b>You decide</b> the item code <b>From</b> and <b>To</b> of every group (for example 1 to 99, or 101 to 199, or 2001 to 2100) — nothing is filled in for you. Codes are whole numbers from 1 to 9999 and the blocks must not overlap. Items get their codes one by one, in menu order, when you press <b>Review menu</b>.</p>`;
  h += `<div class="tablewrap fit-columns"><table class="mm-t" id="mmRanges"><thead><tr><th>Menu Group</th><th>Items</th><th>Item code from</th><th>to</th><th>Codes that will be used</th></tr></thead><tbody>`;
  gs.forEach(g => { const r = s.ranges[g] || {}, n = s.stage.filter(x => grpOf(x) === g && !String(x.v[ci]).trim()).length, a = +r.from, b = +r.to, ok = /^\d+$/.test(String(r.from)) && /^\d+$/.test(String(r.to)) && b >= a;
    const use = n === 0 ? '<span class="chip ok">codes already given</span>' : !ok ? '<span class="chip miss">set From and To</span>' : (b - a + 1 < n ? `<span class="chip miss">needs ${n}, range holds ${b - a + 1}</span>` : `<span class="chip ok">${a} – ${a + n - 1}</span> <small>(${b - a + 1 - n} spare)</small>`);
    h += `<tr><td>${esc(g)}</td><td>${n}</td><td><input type="text" inputmode="numeric" data-rc="${esc(g)}" data-rf="from" value="${esc(r.from == null ? '' : r.from)}" placeholder="From"></td><td><input type="text" inputmode="numeric" data-rc="${esc(g)}" data-rf="to" value="${esc(r.to == null ? '' : r.to)}" placeholder="To"></td><td>${use}</td></tr>`; });
  h += `</tbody></table></div>`;
  if (probs.length) h += `<div class="info na-banner bad-banner">${probs.map(esc).join('<br>')}</div>`;
  h += `<div class="bar"><span class="mm-bulk"><small>Optional shortcut:</small> <label>start at <input id="arStart" type="text" inputmode="numeric" placeholder="e.g. 1" style="width:72px"></label><label>codes per group <input id="arSize" type="text" inputmode="numeric" placeholder="e.g. 50" style="width:64px"></label><button class="btn sm" id="arGo" type="button">Fill all groups</button></span></div>`;
  if (ST.info) h += `<div class="info ${ST.infoBad ? 'na-banner' : ''}">${esc(ST.info)}</div>`;
  h += `<div class="bar"><button class="btn" id="mmBackR" type="button">‹ Back to default data</button><span class="grow"></span><button class="btn primary" id="mmNextR" type="button">Review menu ›</button></div></div>`;
  return h;
}
function reviewHtml() {
  const M = m(), s = mm(), errs = stageErrors(), per = 25, pages = Math.ceil(s.stage.length / per); if (ST.rpage >= pages) ST.rpage = pages - 1; if (ST.rpage < 0) ST.rpage = 0;
  const slice = s.stage.slice(ST.rpage * per, ST.rpage * per + per);
  let h = `<p class="count">This is exactly what goes into Menu Master. <span class="chip ok">Shaded cells were filled automatically</span> from your default data and code ranges. Any cell can still be changed.</p>`;
  h += `<div class="tablewrap"><table class="mm-t mm-review"><thead><tr><th><input type="checkbox" id="rvAll" aria-label="Select this page"></th><th>#</th>${M.cols.map(c => `<th>${esc(c.h)}${c.req ? ' <span class="req">*</span>' : ''}</th>`).join('')}<th></th></tr></thead><tbody>`;
  slice.forEach((r, k) => {
    h += `<tr data-sid="${r.id}"><td><input type="checkbox" data-sel="${r.id}" ${ST.sel.has(r.id) ? 'checked' : ''}></td><td>${ST.rpage * per + k + 1}</td>`;
    M.cols.forEach((c, ci) => { const e = errs.map.get(r.id + ':' + ci), au = s.auto.has(r.id + ':' + ci); h += `<td class="${au ? 'mm-auto' : ''}">${selCell(c, ci, r, r.v[ci])}<div class="msg ${ST.showErr && e ? 'e' : ''}">${ST.showErr && e ? esc(e) : ''}</div></td>`; });
    h += `<td><button class="btn sm danger" type="button" data-sdel="${r.id}" aria-label="Remove item">✕</button></td></tr>`;
  });
  h += `</tbody></table></div>`;
  if (pages > 1) h += `<div class="pager"><button class="btn sm" data-rpg="${ST.rpage - 1}" ${ST.rpage ? '' : 'disabled'}>‹ Prev</button><span class="count"> Page ${ST.rpage + 1} of ${pages} </span><button class="btn sm" data-rpg="${ST.rpage + 1}" ${ST.rpage < pages - 1 ? '' : 'disabled'}>Next ›</button></div>`;
  h += `<div class="bar"><button class="btn sm" id="mmCheck" type="button">Check items (${errs.list.length} issue${errs.list.length === 1 ? '' : 's'})</button><button class="btn sm danger" id="mmDelSel" type="button" ${ST.sel.size ? '' : 'disabled'}>Remove selected (${ST.sel.size})</button><button class="btn" id="mmBack3" type="button">‹ Back to item code range</button><span class="grow"></span><button class="btn primary" id="mmConfirm" type="button">Confirm &amp; update Menu Master (${s.stage.length} items)</button></div>`;
  return h;
}
function step3() {
  let h = `<div class="mm-card"><h3>4. Review and confirm</h3>`;
  if (ST.created && ST.created.length) h += `<div class="info">New groups were added for you: ${ST.created.map(c => `<b>${c.id === 'menu_groups' ? 'Menu Groups (screen 7)' : 'Touch Screen Groups (screen 9)'}</b>: ${esc(c.names.join(', '))}`).join(' · ')}.</div>`;
  return h + reviewHtml() + `</div>`;
}
function render() {
  const s = mm(); s.auto = s.auto || new Set(); defsOf();
  if (!s.stage.length) ST.step = 1; if (!ST.step) ST.step = 1;
  return `<div class="mm">${stepper()}${ST.step === 1 ? step1() : ST.step === 2 ? step2() : ST.step === 3 ? stepR() : step3()}</div>`;
}

/* ---------- binding ---------- */
function bind() {
  const M = m(), s = mm(), P = $('#panel'), rerender = () => A().render();
  const room = () => M.max - s.stage.length;
  P.querySelectorAll('[data-step]').forEach(b => b.onclick = () => { ST.step = +b.dataset.step; ST.info = ''; ST.infoBad = false; ST.showErr = false; rerender(); });
  const fileOk = f => { if (f.size > MAXF) { ST.note = `${f.name} is larger than 25 MB.`; return false; } return true; };
  const add = (rows, label) => { if (rows.length > room()) { ST.note = `The list can hold at most ${M.max} items.`; return false; } pushUndo(label); rows.forEach(r => s.stage.push(r)); ST.prepared = false; touch(); return true; };
  if (ST.step === 1) {
    $('#mmPhoto', P).onchange = async () => {
      const files = Array.from($('#mmPhoto', P).files); $('#mmPhoto', P).value = ''; if (!files.length || ocrBusy) return;
      if (!files.every(fileOk)) { rerender(); return; }
      ocrBusy = true; ST.busy = true; ST.note = ''; ST.skipped = []; ocrLow = []; rerender();
      let usedOcr = false;
      try {
        const lines = [];
        for (const f of files) {
          if (/pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)) { const buf = await f.arrayBuffer(); let l = await pdfLines(buf.slice(0)); if (!l.length) { usedOcr = true; l = await ocrPdfBuf(buf); } lines.push(...l); }
          else { usedOcr = true; lines.push(...await ocrImageFile(f)); }
        }
        if (!lines.length) throw new Error('No readable text was found. Try a clearer, straighter, brighter photo, or type the items.');
        const res = parseMenuLines(lines);
        const tidyG = g => { g = String(g || '').trim(); return usedOcr || g === g.toUpperCase() ? g.toLowerCase().replace(/(^|[\s&\/-])([a-z])/g, (m0, a, b) => a + b.toUpperCase()) : g; };
        const tidyN = n => usedOcr ? String(n || '').replace(/[\s\-–—_.:,|]+$/, '').trim() : n;
        const rows = res.items.map(i => { const r = mkRow(/[a-z]/.test(i.cat) && !usedOcr ? i.cat : tidyG(i.cat), tidyN(i.name), cleanValue('R', i.price)); if (usedOcr) r.low = ocrLow.some(l => l.includes(i.name.slice(0, 14)) && l.replace(/\D/g, '').endsWith(String(i.price).replace(/\D/g, ''))); return r; });
        ST.busy = false;
        if (!rows.length) ST.note = 'Text was read but no item with a price was found. Try a clearer photo, or type the items.';
        else if (add(rows, 'Photo / PDF')) { ST.note = `${rows.length} item(s) read from ${files.length} file(s). Check each line, and type a Menu Group where it is empty.`; ST.ocr = usedOcr; ST.skipped = res.skipped; unifyGroups(); }
      } catch (e) { ST.busy = false; ST.note = e.message || 'The menu could not be read.'; }
      ST.busy = false; ocrBusy = false; rerender();
    };
    const focusRow = (r, L) => { const el = P.querySelector(`tr[data-sid="${r.id}"] [data-sci="${colI(L)}"]`); if (el) { el.scrollIntoView({ block: 'center' }); el.focus(); } };
    const addManual = () => { const prev = s.stage[s.stage.length - 1], r = mkRow(prev ? grpOf(prev) : '', '', ''); if (!add([r], 'Add item')) { rerender(); return; } ST.page = Math.floor((s.stage.length - 1) / 25); ST.step = 1; rerender(); focusRow(r, r.v[colI('F')] ? 'D' : 'F'); };
    $('#mmManual', P).onclick = addManual; const am = $('#mmAddRow', P); if (am) am.onclick = addManual;
    // item grid cells
    P.querySelectorAll('input[data-sid][data-sci]').forEach(inp => {
      inp.addEventListener('input', () => {
        const r = s.stage.find(x => x.id === inp.dataset.sid); if (!r) return; const ci = +inp.dataset.sci, D = colI('D'), E = colI('E');
        if (ci === D) { const old = autoShort(r.v[D]); if (!String(r.v[E]).trim() || String(r.v[E]).trim() === old) { r.v[E] = autoShort(inp.value); const ee = P.querySelector(`tr[data-sid="${r.id}"] [data-sci="${E}"]`); if (ee) ee.value = r.v[E]; } }
        r.v[ci] = inp.value; if (ci === D || ci === colI('F')) retype(r, P); if (r.low) { r.low = false; const tr = inp.closest('tr'); tr && tr.classList.remove('mm-low'); } touch();
      });
      inp.addEventListener('change', () => { const r = s.stage.find(x => x.id === inp.dataset.sid); if (r && +inp.dataset.sci === colI('F')) { r.v[colI('F')] = inp.value.trim(); retype(r, P); } });
      if (+inp.dataset.sci === colI('R')) inp.addEventListener('keydown', e => { if (e.key !== 'Enter') return; e.preventDefault(); const r = s.stage.find(x => x.id === inp.dataset.sid); if (r && s.stage[s.stage.length - 1] === r && String(r.v[colI('D')]).trim()) addManual(); });
    });
    P.querySelectorAll('select[data-sid][data-sci]').forEach(sel => sel.addEventListener('change', () => { const r = s.stage.find(x => x.id === sel.dataset.sid); if (!r) return; r.v[+sel.dataset.sci] = sel.value; if (+sel.dataset.sci === colI('J')) r.jm = true; touch(); }));
    P.querySelectorAll('[data-sdel]').forEach(b => b.onclick = () => { pushUndo('Remove item'); s.stage = s.stage.filter(r => r.id !== b.dataset.sdel); touch(); rerender(); });
    P.querySelectorAll('[data-spg]').forEach(b => b.onclick = () => { ST.page = +b.dataset.spg; rerender(); });
    const bu = $('#bkUndo', P); if (bu) bu.onclick = undo;
    const mc = $('#mmClear', P); if (mc) mc.onclick = () => { if (!confirm('Remove all items from this list? Menu Master itself is not changed.')) return; pushUndo('Remove all'); s.stage = []; ST.note = ''; ST.skipped = []; ST.ocr = false; touch(); rerender(); };
    const n1 = $('#mmNext1', P); if (n1) n1.onclick = () => {
      dropEmpty(); unifyGroups(); s.stage.forEach(r => { if (!String(r.v[colI('J')] || '').trim()) r.v[colI('J')] = detectType(grpOf(r), r.v[colI('D')]); }); ST.showErr = true; const p = itemProblems();
      if (p.size) { A().toast(`${p.size} problem(s) in the list. They are marked in red.`); rerender(); return; }
      ST.showErr = false; ST.step = 2; ST.info = ''; ST.infoBad = false; touch(); rerender(); window.scrollTo({ top: 0 });
    };
  }
  if (ST.step === 2) {
    const ob = $('#mmOutlet', P); if (ob) ob.onchange = () => { s.outlet = ob.value; if (s.outlet) s.stage.forEach(r => { if (!String(r.v[colI('B')]).trim()) r.v[colI('B')] = s.outlet; }); touch(); };
    P.querySelectorAll('[data-df]').forEach(el => el.onchange = () => { defsOf()[el.dataset.df] = el.value.trim(); touch(); });
    P.querySelectorAll('[data-gt]').forEach(cb => cb.onchange = () => { const all = groupsInUse(); ST.selG = ST.selG || new Set(all); cb.checked ? ST.selG.add(cb.dataset.gt) : ST.selG.delete(cb.dataset.gt); rerender(); });
    const ga = $('#gtAll', P); if (ga) ga.onchange = () => { ST.selG = ga.checked ? null : new Set(); rerender(); };
    $('#mmApply', P).onclick = () => { const r = applyDefaults(); ST.info = r.msg; ST.infoBad = !r.ok; rerender(); };
    $('#mmBack2', P).onclick = () => { ST.step = 1; ST.info = ''; rerender(); };
    $('#mmNext2', P).onclick = () => { ST.info = step2Check(); ST.infoBad = !!ST.info; if (!ST.info) { ST.step = 3; ST.showErr = false; touch(); } rerender(); window.scrollTo({ top: 0 }); };
  }
  if (ST.step === 3) {
    P.querySelectorAll('[data-rc]').forEach(inp => inp.onchange = () => { const c = inp.dataset.rc; (s.ranges[c] = s.ranges[c] || {})[inp.dataset.rf] = inp.value.trim(); touch(); rerender(); });
    $('#arGo', P).onclick = () => { const msg = autoRanges($('#arStart', P).value.trim(), $('#arSize', P).value.trim()); if (msg) A().toast(msg); touch(); rerender(); };
    $('#mmBackR', P).onclick = () => { ST.step = 2; ST.info = ''; ST.infoBad = false; rerender(); };
    $('#mmNextR', P).onclick = () => { ST.info = prepareFinal(); ST.infoBad = !!ST.info; if (!ST.info) { ST.step = 4; ST.showErr = false; ST.rpage = 0; A().renderSide(); } rerender(); window.scrollTo({ top: 0 }); };
  }
  if (ST.step === 4) {
    P.querySelectorAll('[data-sid][data-sci]').forEach(inp => { const apply = () => { const r = s.stage.find(x => x.id === inp.dataset.sid); if (!r) return; r.v[+inp.dataset.sci] = inp.value; s.auto.delete(r.id + ':' + inp.dataset.sci); touch(); }; inp.addEventListener('input', apply); inp.addEventListener('change', apply); });
    P.querySelectorAll('[data-sdel]').forEach(b => b.onclick = () => { pushUndo('Remove item'); s.stage = s.stage.filter(r => r.id !== b.dataset.sdel); ST.sel.delete(b.dataset.sdel); touch(); rerender(); });
    P.querySelectorAll('[data-rpg]').forEach(b => b.onclick = () => { ST.rpage = +b.dataset.rpg; rerender(); });
    P.querySelectorAll('[data-sel]').forEach(cb => cb.onchange = () => { cb.checked ? ST.sel.add(cb.dataset.sel) : ST.sel.delete(cb.dataset.sel); rerender(); });
    const rva = $('#rvAll', P); if (rva) rva.onchange = () => { P.querySelectorAll('[data-sel]').forEach(cb => rva.checked ? ST.sel.add(cb.dataset.sel) : ST.sel.delete(cb.dataset.sel)); rerender(); };
    const dsel = $('#mmDelSel', P); if (dsel) dsel.onclick = () => { if (!confirm(`Remove ${ST.sel.size} selected item(s) from the list?`)) return; pushUndo('Remove selected'); s.stage = s.stage.filter(r => !ST.sel.has(r.id)); ST.sel.clear(); touch(); rerender(); };
    $('#mmBack3', P).onclick = () => { ST.step = 3; ST.info = ''; ST.infoBad = false; rerender(); };
    const chk = $('#mmCheck', P); if (chk) chk.onclick = () => { ST.showErr = true; rerender(); };
    $('#mmConfirm', P).onclick = () => {
      ST.showErr = true; const e = stageErrors(), left = M.max - A().rowsOf(M).length;
      if (e.list.length) { A().toast(`${e.list.length} issue(s) must be fixed before the items can be added. They are marked in red.`); const idx = s.stage.findIndex(r => r.id === e.list[0].r.id); ST.rpage = Math.floor(idx / 25); rerender(); return; }
      if (s.stage.length > left) { A().toast(`Menu Master has room for only ${left} more item(s).`); return; }
      if (!confirm(`Add ${s.stage.length} reviewed item(s) to Menu Master?`)) return;
      const d = A().S.data.menu_master; d.rows = d.rows.filter(x => A().isUsed(M, x.v));   // no empty row is left in Menu Master
      const n = s.stage.length; s.stage.forEach(r => d.rows.push({ id: A().nid(), v: r.v.slice() }));
      s.stage = []; s.undo = []; s.auto = new Set(); ST.sel.clear(); ST.showErr = false; ST.step = 1; ST.note = ''; ST.info = ''; ST.created = null; ST.selG = null; ST.ocr = false; ST.skipped = [];
      d.page = Math.floor((d.rows.length - 1) / 20); window.__ids.UI.mmView = 'table'; window.__ids.UI.showAll.menu_master = true;
      A().save(); A().render(); A().renderSide(); A().toast(`${n} item(s) added to Menu Master.`);
    };
  }
}
window.IDS_MENU = { render, bind, _parseMenuLines: parseMenuLines, _stageErrors: stageErrors, _autoMap: autoMap, _prepare: prepareFinal, _detectType: detectType };
})();
