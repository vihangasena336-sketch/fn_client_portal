/* IDS NEXT - Smart Excel Import & Convert to IDS Format.
   Additive feature: reads a customer's .xlsx locally (JSZip, already bundled), maps its columns to the IDS fields of the
   selected module, validates with the app's own rules and hands the converted rows to the EXISTING "Paste from Excel" dialog.
   Nothing is written to the data grid until the user presses "Add rows" in that dialog. No file leaves the device. */
(function () {
'use strict';
const A = () => window.__idsApi;
const $ = (s, r) => (r || document).querySelector(s);
const SUPPORTED = ['room_master', 'room_rate_master', 'plan_rate_master'];   // add module ids here to support more modules
const MAX_FILE = 25 * 1024 * 1024, MAX_ROWS = 100000;

/* ---------- column-name matching ---------- */
const norm = s => String(s == null ? '' : s).toLowerCase().replace(/#/g, 'no').replace(/%/g, 'pct').replace(/[^a-z0-9]/g, '');
// s = strong synonyms (auto "Matched"), w = weak synonyms (auto-proposed but "Needs Review"). Normalised: lower-case, letters+digits only.
const G = {
  roomNo: { s: ['roomno', 'roomnumber', 'roomnum', 'roomnbr', 'rmno', 'rmnumber'], w: ['room', 'roomid'] },
  roomType: { s: ['roomtype', 'roomcategory', 'roomcat', 'roomtypecode', 'roomcategorycode', 'roomclass', 'category'], w: ['type'] },
  block: { s: ['block', 'blockname', 'blockdetails', 'blockcode'], w: ['wing', 'building', 'tower'] },
  floor: { s: ['floor', 'floorname', 'floorno', 'floornumber'], w: ['level'] },
  maxPax: { s: ['maxpax', 'maximumpax', 'maxoccupancy', 'maximumoccupancy', 'maxpersons', 'maxguests', 'maxguest'], w: ['capacity', 'adultcapacity', 'maxadults', 'maxadult', 'occupancy', 'pax'] },
  rateCode: { s: ['ratecode', 'rateid', 'ratecodeno', 'ratecodenumber'], w: ['code'] },
  rateType: { s: ['ratetype', 'typeofrate'], w: ['ratecategory'] },
  desc: { s: ['description', 'ratedescription', 'ratecodedescription', 'ratename'], w: ['name', 'rateplan', 'rateplandescription'] },
  from: { s: ['applicablefrom', 'validfrom', 'datefrom', 'startdate', 'fromdate', 'effectivefrom', 'validityfrom', 'validitystart'], w: ['from', 'start'] },
  to: { s: ['applicableto', 'validto', 'dateto', 'enddate', 'todate', 'effectiveto', 'validityto', 'validityend', 'validuntil', 'validtill'], w: ['to', 'end'] },
  curr: { s: ['currencycode', 'currency', 'ccy'], w: ['curr'] },
  meal: { s: ['mealplan', 'mealplancode', 'plancode'], w: ['plan', 'board', 'boardtype', 'mealtype'] },
  sgl: { s: ['singlerate', 'sglrate', 'singleroomrate'], w: ['single', 'sgl', 'singleoccupancy', 'singleocc'] },
  dbl: { s: ['doublerate', 'dblrate', 'doubleroomrate'], w: ['double', 'dbl', 'doubleoccupancy', 'doubleocc'] },
  tpl: { s: ['triplerate', 'tplrate', 'tripleroomrate'], w: ['triple', 'tpl', 'tripleoccupancy', 'tripleocc'] },
  quad: { s: ['quadrate', 'quadraplerate', 'quadruplerate', 'quadrupleroomrate', 'qdplrate', 'quardaplerate'], w: ['quad', 'quadruple', 'quadrapleoccupancy', 'quadoccupancy'] },
  exA: { s: ['extraadult', 'extraadultrate', 'extrabedadult', 'extrabedadultrate', 'extraadultbed'], w: [] },
  exC: { s: ['extrachild', 'extrachildrate', 'extrabedchild', 'extrabedchildrate', 'extrachildbed'], w: [] }
};
const SYN = {
  room_master: { P: G.roomNo, Q: G.roomType, R: G.block, S: G.floor, T: G.maxPax },
  room_rate_master: { D: G.rateCode, E: G.rateType, F: G.desc, G: G.from, H: G.to, I: G.curr, J: G.roomType, K: G.meal, L: G.sgl, M: G.dbl, N: G.tpl, O: G.quad, P: G.exA, Q: G.exC },
  plan_rate_master: { E: G.meal, F: G.curr, G: G.sgl, H: G.dbl, I: G.tpl, J: G.quad, K: G.exA, L: G.exC }
};
// IDS fields that live on a different IDS sheet; shown as a note instead of being guessed into another field.
const NOTES = {
  room_master: [[/connect|opposite/i, 'Connecting / Opposite room references belong to the separate IDS sheet "Connecting-Opposite Rooms", not Room Master, so they are not imported here.'],
    [/child/i, 'Room Master has no separate child-capacity field, so this column is not imported.']]
};

/* ---------- .xlsx reader (local, JSZip) ---------- */
const NS_R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const colIx = ref => { const L = /^[A-Z]+/i.exec(ref)[0].toUpperCase(); return L.split('').reduce((a, ch) => a * 26 + ch.charCodeAt(0) - 64, 0) - 1; };
const kids = (el, name) => Array.from(el.getElementsByTagNameNS('*', name));
function serialISO(n, d1904) { const t = Math.floor(n) + (d1904 ? 1462 : 0), d = new Date((t - 25569) * 864e5); return isNaN(d) ? '' : d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0'); }
function serialTime(n) { let m = Math.round((n - Math.floor(n)) * 1440); if (m >= 1440) m = 0; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }
function dateFmt(id, codes) {
  if ((id >= 14 && id <= 22) || (id >= 27 && id <= 36) || (id >= 45 && id <= 47) || (id >= 50 && id <= 58)) return true;
  const c = codes.get(id); return !!c && /[dmyh]/i.test(c.replace(/"[^"]*"|\[[^\]]*\]|General|\\./g, '')) && !/^[0#.,%\s]+$/.test(c);
}
async function parseXlsx(buf) {
  const u8 = new Uint8Array(buf);
  if (u8[0] === 0xD0 && u8[1] === 0xCF && u8[2] === 0x11 && u8[3] === 0xE0) throw new Error('This looks like an old .xls file. Please open it in Excel and use Save As > Excel Workbook (.xlsx), then import that file.');
  if (!(u8[0] === 0x50 && u8[1] === 0x4B)) throw new Error('This is not an Excel .xlsx file. Please choose an .xlsx workbook.');
  let zip; try { zip = await JSZip.loadAsync(buf); } catch (e) { throw new Error('The file could not be opened. It may be damaged or password-protected.'); }
  const txt = async p => { const f = zip.file(p); return f ? f.async('string') : null; };
  const xml = s => new DOMParser().parseFromString(s, 'application/xml');
  const wbx = await txt('xl/workbook.xml'); if (!wbx) throw new Error('This file does not look like an Excel workbook.');
  const wb = xml(wbx), rels = xml((await txt('xl/_rels/workbook.xml.rels')) || '<r/>'), relMap = {};
  kids(rels, 'Relationship').forEach(r => { let t = r.getAttribute('Target') || ''; t = t.startsWith('/') ? t.slice(1) : 'xl/' + t.replace(/^\.\//, ''); relMap[r.getAttribute('Id')] = t; });
  const wp = kids(wb, 'workbookPr')[0], d1904 = !!wp && /^(1|true)$/i.test(wp.getAttribute('date1904') || '');
  const shared = []; const ssx = await txt('xl/sharedStrings.xml');
  if (ssx) kids(xml(ssx), 'si').forEach(si => { let t = ''; kids(si, 't').forEach(x => { const p = x.parentNode.localName; if (p === 'si' || p === 'r') t += x.textContent; }); shared.push(t); });
  const codes = new Map(), xfDate = []; const stx = await txt('xl/styles.xml');
  if (stx) { const sd = xml(stx); kids(sd, 'numFmt').forEach(e => codes.set(+e.getAttribute('numFmtId'), e.getAttribute('formatCode'))); const cx = kids(sd, 'cellXfs')[0]; if (cx) Array.from(cx.children).forEach(x => xfDate.push(dateFmt(+(x.getAttribute('numFmtId') || 0), codes))); }
  const sheets = [];
  for (const sh of kids(wb, 'sheet')) {
    const state = sh.getAttribute('state'); if (state === 'veryHidden') continue;
    const path = relMap[sh.getAttributeNS(NS_R, 'id') || sh.getAttribute('r:id')]; const sx = path && await txt(path); if (!sx) continue;
    const rows = []; let truncated = false;
    kids(xml(sx), 'row').forEach(re => {
      const rn = +re.getAttribute('r') || (rows.length + 1); if (rn > MAX_ROWS) { truncated = true; return; }
      const arr = rows[rn - 1] || (rows[rn - 1] = []);
      Array.from(re.children).forEach(ce => {
        if (ce.localName !== 'c') return;
        const t = ce.getAttribute('t') || 'n', s = +(ce.getAttribute('s') || 0), ve = Array.from(ce.children).find(x => x.localName === 'v'), v = ve ? ve.textContent : '';
        let out = '';
        if (t === 's') out = shared[+v] != null ? shared[+v] : '';
        else if (t === 'str') out = v;
        else if (t === 'inlineStr') { const ie = Array.from(ce.children).find(x => x.localName === 'is'); out = ie ? kids(ie, 't').map(x => x.textContent).join('') : ''; }
        else if (t === 'b') out = v === '1' ? 'TRUE' : 'FALSE';
        else if (t === 'e') out = '';
        else if (t === 'd') out = v.slice(0, 10);
        else if (v !== '') {
          const n = Number(v);
          if (!isNaN(n) && xfDate[s]) out = n >= 1 ? serialISO(n, d1904) : serialTime(n);
          else if (!isNaN(n) && /[.eE]/.test(v)) out = String(+n.toFixed(10)); else out = v;
        }
        arr[colIx(ce.getAttribute('r') || 'A1')] = out;
      });
    });
    for (let i = 0; i < rows.length; i++) if (!rows[i]) rows[i] = [];
    sheets.push({ name: sh.getAttribute('name') + (state === 'hidden' ? ' (hidden)' : ''), rows, truncated });
  }
  if (!sheets.length) throw new Error('No worksheets were found in this file.');
  return sheets;
}

/* ---------- source table (header row + data) ---------- */
function guessHeader(rows) {
  for (let i = 0; i < Math.min(rows.length, 30); i++) {
    const c = (rows[i] || []).filter(x => String(x || '').trim() !== ''); if (c.length < 2) continue;
    if (c.filter(x => isNaN(+String(x).replace(/,/g, ''))).length / c.length >= 0.6) return i;
  }
  return 0;
}
function srcTable(sheet, hdr) {
  const hr = sheet.rows[hdr] || [], w = Math.max(hr.length, ...sheet.rows.slice(hdr + 1, hdr + 2000).map(r => (r || []).length), 0);
  const data = []; for (let i = hdr + 1; i < sheet.rows.length; i++) { const r = (sheet.rows[i] || []).map(x => String(x == null ? '' : x).trim()); if (r.some(x => x !== '')) data.push({ n: i + 1, cells: r }); }
  const cols = [];
  for (let j = 0; j < w; j++) {
    const h = String(hr[j] == null ? '' : hr[j]).trim(), vals = data.map(r => r.cells[j] || '');
    if (!h && !vals.some(Boolean)) continue;
    cols.push({ j, h: h || `(column ${colName(j)})`, vals });
  }
  return { cols, data };
}
const colName = j => { let s = ''; for (j++; j > 0; j = Math.floor((j - 1) / 26)) s = String.fromCharCode(65 + (j - 1) % 26) + s; return s; };

/* ---------- mapping engine ---------- */
const targetsOf = m => A().ent(m).filter(i => !A().hasDerived(m, m.cols[i]));
function aliasMap(c) {       // other text columns of the referenced master (e.g. Room Type Name/Short Name) -> its code
  if (!c.ref) return null; const a = A(), rm = a.BY[c.ref[0]], ri = a.colIdx(rm, c.ref[1]), out = new Map(), dup = new Set();
  a.rowsOf(rm).forEach(r => {
    const code = String(r.v[ri] || '').trim(); if (!code) return;
    a.ent(rm).forEach(j => { if (j === ri || rm.cols[j].k !== 'text') return; const t = String(r.v[j] || '').trim().toLowerCase(); if (!t) return; if (out.has(t) && out.get(t) !== code) dup.add(t); else out.set(t, code); });
  });
  dup.forEach(t => out.delete(t)); return out;
}
const parseNum = s => { const t = String(s).replace(/[,\s]/g, ''); return /^-?\d+(\.\d+)?$/.test(t) ? +t : NaN; };
function compat(c, vals) {
  const nb = vals.filter(Boolean).slice(0, 200); if (!nb.length) return true;
  const frac = f => nb.filter(f).length / nb.length;
  if (c.k === 'int' || c.k === 'dec') return frac(v => !isNaN(parseNum(v))) >= 0.8;
  if (c.k === 'date') return frac(v => !isNaN(A().isoToSerial(A().looseDate(v)))) >= 0.8;
  return true;
}
function autoMap(m, cols) {
  const a = A(), T = targetsOf(m), cand = [];
  T.forEach(ti => {
    const c = m.cols[ti], g = (SYN[m.id] || {})[c.c], own = [norm(c.h || c.c), norm(a.dyn(m, ti))];
    let opts = null, al = null;
    if (c.k === 'list') { opts = a.optsOf(m, c).map(o => o.toLowerCase()); al = aliasMap(c); }
    cols.forEach(sc => {
      const n = norm(sc.h); let s = 0, via = '';
      if (n) { if (own.includes(n)) { s = 100; via = 'name'; } else if (g && g.s.includes(n)) { s = 90; via = 'name'; } else if (g && g.w.includes(n)) { s = 60; via = 'name'; } }
      if (s < 90 && opts && opts.length) {
        const nb = sc.vals.filter(Boolean).slice(0, 300);
        if (nb.length && nb.filter(v => opts.includes(v.toLowerCase()) || (al && al.has(v.toLowerCase()))).length / nb.length >= 0.8 && 50 > s) { s = 50; via = 'values'; }
      }
      if (!s) return;
      let note = via === 'values' ? 'Proposed from matching values, not the column name.' : s === 60 ? 'Similar meaning, please confirm.' : '';
      if (!compat(c, sc.vals)) { s = Math.min(s, 55); note = 'Values do not look like ' + (c.k === 'date' ? 'dates' : 'numbers') + '.'; }
      cand.push({ ti, j: sc.j, s, note });
    });
  });
  cand.sort((x, y) => y.s - x.s);
  const sel = {}, stat = {}, note = {}, usedT = new Set();
  cand.forEach(x => { if (usedT.has(x.ti) || sel[x.j] != null) return; usedT.add(x.ti); sel[x.j] = x.ti; stat[x.j] = x.s >= 90 ? 'Matched' : 'Needs Review'; note[x.j] = x.note; });
  return { sel, stat, note };
}

/* ---------- conversion + validation ---------- */
const clip = (s, n) => { s = String(s); return s.length > (n || 40) ? s.slice(0, (n || 40) - 1) + '…' : s; };
function convert(m, st) {
  const a = A(), T = targetsOf(m), srcOf = {};
  Object.keys(st.sel).forEach(j => { if (st.sel[j] >= 0) srcOf[st.sel[j]] = +j; });
  const col = {}; st.tbl.cols.forEach(c => col[c.j] = c);
  const aliases = {}; T.forEach(ti => { const c = m.cols[ti]; if (c.k === 'list') aliases[ti] = aliasMap(c); });
  const out = [], changes = [];
  let blank = 0;
  st.tbl.data.forEach(r => {
    const v = m.cols.map(() => ''), orig = {}; let any = false;
    T.forEach(ti => {
      const j = srcOf[ti]; if (j == null) return;
      const c = m.cols[ti], raw = String(r.cells[j] || '').trim(); orig[ti] = raw; if (raw === '') return; any = true;
      let t = raw;
      if (c.k === 'date') t = a.looseDate(raw);
      else if (c.k === 'time') t = a.looseTime(raw);
      else if (c.k === 'dec' || c.k === 'int') { t = raw.replace(/,/g, ''); if (c.pct) t = t.replace('%', ''); if (c.k === 'int' && /^-?\d+\.0+$/.test(t)) t = t.replace(/\.0+$/, ''); }
      else if (c.k === 'list') {
        const hit = a.optsOf(m, c).find(o => o.toLowerCase() === raw.toLowerCase());
        if (hit) t = hit; else if (aliases[ti] && aliases[ti].has(raw.toLowerCase())) t = aliases[ti].get(raw.toLowerCase());
      }
      v[ti] = t;
      if (t !== raw) changes.push({ n: r.n, f: a.dyn(m, ti), from: raw, to: t });
    });
    if (!any) { blank++; return; }
    out.push({ n: r.n, v, orig, errs: [], review: [] });
  });
  // validate with the app's own rules
  const E = a.ent(m);
  out.forEach((row, ri) => {
    const seen = new Set(), push = (rr, ci, msg) => { const k = ci + msg; if (!seen.has(k)) { seen.add(k); row.errs.push({ ci, msg }); } };
    E.forEach(ci => {
      const c = m.cols[ci], val = String(row.v[ci] || '').trim();
      if (c.k === 'formula') return;
      if (val === '') { if (c.req) push(row, ci, 'Mandatory.'); return; }
      let msg = a.cellMsg(m, c, val, ci);
      if (msg && c.k === 'list' && /Select a value from the list/.test(msg)) msg = c.ref ? `"${clip(val)}" is not in ${a.BY[c.ref[0]].sheet}. Fill that sheet first or correct the value.` : `"${clip(val)}" is not a valid option.`;
      if (msg) push(row, ci, msg);
    });
    a.rowRules(m, { id: 'imp' + ri, v: row.v }, ri, push);
  });
  (m.uniq || []).forEach(u => {
    const cs = (Array.isArray(u) ? u : [u]).map(L => a.colIdx(m, L)), seen = new Map(), have = new Set();
    a.rowsOf(m).forEach(r => have.add(cs.map(i => String(r.v[i] || '').trim().toLowerCase()).join('|')));
    out.forEach(row => {
      const key = cs.map(i => String(row.v[i] || '').trim().toLowerCase()).join('|'); if (!key.replace(/\|/g, '')) return;
      const lab = cs.map(i => m.cols[i].h || m.cols[i].c).join(' + ');
      if (seen.has(key)) row.errs.push({ ci: cs[0], msg: `Duplicate ${lab} (same as source row ${seen.get(key)}).` });
      else { seen.set(key, row.n); if (have.has(key)) row.review.push({ ci: cs[0], msg: `${lab} already exists in your ${m.sheet} grid. It will be flagged as a duplicate after transfer.` }); }
    });
  });
  out.forEach(row => { row.status = row.errs.length ? 'error' : row.review.length ? 'review' : 'valid'; });
  return { rows: out, changes, blank, skippedBlank: blank, T };
}
const tsvOf = (m, rows) => { const T = targetsOf(m); return rows.map(r => T.map(ti => String(r.v[ti] || '').replace(/[\t\r\n]+/g, ' ')).join('\t')).join('\n'); };

/* ---------- UI ---------- */
const st = { modId: null, name: '', sheets: null, si: 0, hdr: 0, tbl: null, sel: null, stat: null, note: null, mapKey: '', res: null, inclErr: false };
function reset(modId) { Object.assign(st, { modId, name: '', sheets: null, si: 0, hdr: 0, tbl: null, sel: null, stat: null, note: null, mapKey: '', res: null, inclErr: false }); }
function show(title, body, btns) {
  const a = A(), card = $('#modal .card'), y = card && !$('#modal').hidden ? card.scrollTop : 0;
  a.openModal(title, body, btns); $('#modal .card').classList.add('wide'); $('#modal .card').scrollTop = y;
}
const tbl = (head, rows, cls) => `<div class="impwrap"><table class="imptbl ${cls || ''}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;

function step1(msg) {
  const a = A(), m = a.BY[st.modId];
  let html = `<p class="note">Upload an Excel file from any other system. It is read <b>on this device only</b> and nothing is sent anywhere. The data is not added to your grid until you confirm it in the existing <b>Paste from Excel</b> window.</p>`;
  html += `<div class="impgrid"><label>IDS module<select id="impMod">${SUPPORTED.map(id => `<option value="${id}"${id === st.modId ? ' selected' : ''}>${a.esc(a.BY[id].sheet)}</option>`).join('')}</select></label>`;
  html += `<label>Your Excel file (.xlsx)<input type="file" id="impFile" accept=".xlsx,.xlsm,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"></label></div>`;
  if (msg) html += `<div class="impmsg err">${a.esc(msg)}</div>`;
  if (st.sheets) {
    const sh = st.sheets[st.si];
    html += `<p class="note">File: <b>${a.esc(st.name)}</b>${sh.truncated ? ` <span class="impmsg err">Only the first ${MAX_ROWS.toLocaleString()} rows were read.</span>` : ''}</p>`;
    html += `<div class="impgrid"><label>Worksheet<select id="impSheet">${st.sheets.map((s, i) => `<option value="${i}"${i === st.si ? ' selected' : ''}>${a.esc(s.name)}</option>`).join('')}</select></label>`;
    html += `<label>Header row number<input type="text" id="impHdr" inputmode="numeric" value="${st.hdr + 1}"></label></div>`;
    const t = st.tbl;
    if (!t.cols.length) html += `<div class="impmsg err">No column headings were found on that row. Choose another worksheet or header row.</div>`;
    else html += `<p class="note">${t.data.length.toLocaleString()} data row(s), ${t.cols.length} column(s). Preview:</p>` + tbl(t.cols.map(c => a.esc(c.h)), t.data.slice(0, 5).map(r => `<tr>${t.cols.map(c => `<td>${a.esc(r.cells[c.j] || '')}</td>`).join('')}</tr>`));
  }
  show('Upload your own Excel file', html, [
    { t: 'Cancel Import' },
    { t: 'Next: Review Mapping', primary: 1, f: () => { if (!st.tbl || !st.tbl.cols.length) { a.toast('Choose an Excel file first.'); return false; } step2(); return false; } }]);
  $('#impMod').onchange = e => { const f = { name: st.name, sheets: st.sheets, si: st.si, hdr: st.hdr, tbl: st.tbl }; reset(e.target.value); Object.assign(st, f); st.mapKey = ''; step1(); };
  $('#impFile').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    if (f.size > MAX_FILE) { step1('That file is too large (limit 25 MB).'); return; }
    if (!/\.xls[xm]?$/i.test(f.name)) { step1('Please choose an Excel .xlsx file.'); return; }
    try { const sheets = await parseXlsx(await f.arrayBuffer()); st.sheets = sheets; st.name = f.name; st.si = Math.max(0, sheets.findIndex(s => s.rows.some(r => r && r.some(x => String(x || '').trim() !== '')))); st.hdr = guessHeader(sheets[st.si].rows); st.tbl = srcTable(sheets[st.si], st.hdr); st.mapKey = ''; step1(); }
    catch (err) { st.sheets = null; st.tbl = null; step1(err.message || String(err)); }
  };
  if ($('#impSheet')) $('#impSheet').onchange = e => { st.si = +e.target.value; st.hdr = guessHeader(st.sheets[st.si].rows); st.tbl = srcTable(st.sheets[st.si], st.hdr); st.mapKey = ''; step1(); };
  if ($('#impHdr')) $('#impHdr').onchange = e => { const n = parseInt(e.target.value, 10); st.hdr = n >= 1 ? n - 1 : 0; st.tbl = srcTable(st.sheets[st.si], st.hdr); st.mapKey = ''; step1(); };
}

function step2(msg) {
  const a = A(), m = a.BY[st.modId], T = targetsOf(m), key = [st.modId, st.name, st.si, st.hdr].join('|');
  if (st.mapKey !== key) { const r = autoMap(m, st.tbl.cols); st.sel = r.sel; st.stat = r.stat; st.note = r.note; st.mapKey = key; }
  const takenBy = {}; Object.keys(st.sel).forEach(j => { if (st.sel[j] >= 0) takenBy[st.sel[j]] = +j; });
  const rows = st.tbl.cols.map(c => {
    const cur = st.sel[c.j] != null ? st.sel[c.j] : -1, s = cur >= 0 ? (st.stat[c.j] || 'Manual') : 'Unmapped';
    const sample = [...new Set(c.vals.filter(Boolean))].slice(0, 3).map(x => a.esc(clip(x, 24))).join(', ');
    let note = cur >= 0 ? (st.note[c.j] || '') : ((NOTES[m.id] || []).find(n => n[0].test(c.h)) || [0, ''])[1];
    const opts = `<option value="-1"${cur < 0 ? ' selected' : ''}>— Ignore (do not import) —</option>` + T.map(ti => { const used = takenBy[ti] != null && takenBy[ti] !== c.j; return `<option value="${ti}"${ti === cur ? ' selected' : ''}${used ? ' disabled' : ''}>${a.esc(a.dyn(m, ti))}${m.cols[ti].req ? ' *' : ''}${used ? ' (already mapped)' : ''}</option>`; }).join('');
    const cls = s === 'Matched' ? 'ok' : s === 'Needs Review' ? 'rev' : s === 'Manual' ? 'man' : 'un';
    return `<tr><td><b>${a.esc(c.h)}</b></td><td class="smp">${sample}</td><td><select data-src="${c.j}">${opts}</select></td><td><span class="stt ${cls}">${s}</span>${note ? `<div class="msg">${a.esc(note)}</div>` : ''}</td></tr>`;
  });
  const missing = T.filter(ti => takenBy[ti] == null), missReq = missing.filter(ti => m.cols[ti].req);
  let html = `<p class="note">Check how the columns of <b>${a.esc(st.name)}</b> match the IDS <b>${a.esc(m.sheet)}</b> fields. Change any mapping with the drop-down. Fields marked <span style="color:var(--err)">*</span> are mandatory.</p>`;
  if (msg) html += `<div class="impmsg err">${a.esc(msg)}</div>`;
  html += tbl(['Your Excel column', 'Sample values', 'IDS field (change mapping)', 'Mapping status'], rows, 'map');
  html += `<p class="note"><b>IDS fields without a source column:</b> ${missing.length ? missing.map(ti => `<span class="chip ${m.cols[ti].req ? 'miss' : ''}">${a.esc(a.dyn(m, ti))}${m.cols[ti].req ? ' *' : ''}</span>`).join('') : 'none'}</p>`;
  if (missReq.length) html += `<div class="impmsg err">Mandatory field(s) not mapped yet: ${missReq.map(ti => a.esc(a.dyn(m, ti))).join(', ')}. Map a column to each, or go back and choose another worksheet/header row.</div>`;
  show('Review column mapping: ' + m.sheet, html, [
    { t: 'Back', f: () => { step1(); return false; } }, { t: 'Cancel Import' },
    { t: 'Confirm Mapping', primary: 1, f: () => { if (missReq.length) { step2('Map all mandatory fields before continuing.'); return false; } step3(); return false; } }]);
  document.querySelectorAll('#mBody select[data-src]').forEach(sel => sel.onchange = () => {
    const j = +sel.dataset.src, v = +sel.value;
    if (v >= 0) { Object.keys(st.sel).forEach(k => { if (+k !== j && st.sel[k] === v) { st.sel[k] = -1; st.stat[k] = 'Unmapped'; } }); }
    st.sel[j] = v; st.stat[j] = v >= 0 ? 'Manual' : 'Unmapped'; st.note[j] = ''; step2();
  });
}

function step3() {
  const a = A(), m = a.BY[st.modId], res = convert(m, st); st.res = res;
  const rows = res.rows, valid = rows.filter(r => r.status === 'valid').length, err = rows.filter(r => r.status === 'error').length, rev = rows.filter(r => r.status === 'review').length;
  const unmapped = st.tbl.cols.filter(c => !(st.sel[c.j] >= 0)).map(c => c.h);
  let html = `<div class="impstats"><div><b>${st.tbl.data.length}</b>source rows</div><div><b>${rows.length}</b>mapped rows</div><div class="ok"><b>${valid}</b>valid</div><div class="${err ? 'bad' : ''}"><b>${err}</b>with errors</div><div class="${rev ? 'rev' : ''}"><b>${rev}</b>need review</div></div>`;
  html += `<p class="note"><b>Unmapped columns (ignored):</b> ${unmapped.length ? a.esc(unmapped.join(', ')) : 'none'}. <b>Missing mandatory fields:</b> none.${res.blank ? ` <b>${res.blank}</b> row(s) had no value in any mapped column and were skipped.` : ''}</p>`;
  const used = a.rowsOf(m).length; if (used + rows.length > m.max) html += `<div class="impmsg err">${m.sheet} allows ${m.max.toLocaleString()} rows; you already have ${used} and are importing ${rows.length}. The paste step will stop at the limit.</div>`;
  const errList = []; rows.forEach(r => r.errs.forEach(e => errList.push({ r, e, k: 'err' }))); rows.forEach(r => r.review.forEach(e => errList.push({ r, e, k: 'rev' })));
  if (errList.length) html += `<p class="note"><b>Errors and review items</b>${errList.length > 60 ? ' (first 60 shown)' : ''}:</p>` + tbl(['Source row', 'IDS field', 'Value', 'Problem'], errList.slice(0, 60).map(x => `<tr class="${x.k}"><td>${x.r.n}</td><td>${a.esc(a.dyn(m, x.e.ci))}</td><td>${a.esc(clip(x.r.v[x.e.ci]))}</td><td>${a.esc(x.e.msg)}</td></tr>`));
  if (res.changes.length) html += `<p class="note"><b>Values changed during conversion</b> (original → IDS value)${res.changes.length > 40 ? ' (first 40 shown)' : ''}:</p>` + tbl(['Source row', 'IDS field', 'Original', 'Converted'], res.changes.slice(0, 40).map(c => `<tr><td>${c.n}</td><td>${a.esc(c.f)}</td><td>${a.esc(clip(c.from))}</td><td>${a.esc(clip(c.to))}</td></tr>`));
  const T = res.T; const errCells = r => new Set(r.errs.map(e => e.ci));
  html += `<p class="note"><b>Converted data in IDS column order</b> (first 10 rows; red = problem):</p>` + tbl(T.map(ti => a.esc(a.dyn(m, ti))), rows.slice(0, 10).map(r => { const ec = errCells(r); return `<tr>${T.map(ti => `<td class="${ec.has(ti) ? 'bad' : ''}">${a.esc(r.v[ti] || '')}</td>`).join('')}</tr>`; }));
  html += `<label class="impchk"><input type="checkbox" id="impIncl"${st.inclErr ? ' checked' : ''}> Also transfer the ${err} row(s) with errors, so I can correct them in the grid (red cells)</label>`;
  const pick = () => rows.filter(r => r.status !== 'error' || ($('#impIncl') && $('#impIncl').checked));
  show('Validation report: ' + m.sheet, html, [
    { t: 'Back', f: () => { step2(); return false; } }, { t: 'Cancel Import' },
    { t: 'Copy prepared data', f: () => { const tsv = tsvOf(m, pick()); (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(tsv) : Promise.reject()).catch(() => { const t = document.createElement('textarea'); t.value = tsv; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (e) { } t.remove(); }).then(() => a.toast('Prepared data copied (tab-separated).'), () => { }); return false; } },
    { t: 'Transfer to Paste from Excel', primary: 1, f: () => {
      const sel = pick(); st.inclErr = !!($('#impIncl') && $('#impIncl').checked);
      if (!sel.length) { a.toast('There are no valid rows to transfer. Go back, or tick the option to include rows with errors.'); return false; }
      const tsv = tsvOf(m, sel), id = m.id; a.go(id); a.pasteDialog(m, tsv); return false;
    } }]);
}

window.IDS_IMPORT = {
  supports: id => SUPPORTED.includes(id),
  open(modId) { reset(SUPPORTED.includes(modId) ? modId : SUPPORTED[0]); step1(); },
  _parseXlsx: parseXlsx, _autoMap: autoMap, _norm: norm
};
// import.js loads after app.js: redraw the current page so the import button appears.
try { if (window.__ids) window.__ids.go(window.__ids.S.active); } catch (e) { }
})();
