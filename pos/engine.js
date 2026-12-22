/* IDS NEXT - General Setup / POS data-entry engine.
   Same interaction model as the approved Front Office app (draft auto-save, row validation, review, Excel generation),
   driven entirely by window.IDS_CONFIG (extracted from the supplied IDS Shell workbook) and window.TEMPLATE_B64 (the workbook itself).
   Front Office is a separate, untouched application. This engine never reads or writes Front Office data. */
(function () {
'use strict';
const CFG = window.IDS_CONFIG, MODS = CFG.modules, BY = {}, SUITE = CFG.suite;
MODS.forEach(m => BY[m.id] = m);
const META = CFG.meta || { gs: { title: 'GENERAL SETUP', file: 'General_Setup', key: 'ids_gs_draft_v1', nice: 'General Setup' },
               pos: { title: 'POINT OF SALE', file: 'POS', key: 'ids_pos_draft_v1', nice: 'Point of Sale' } }[SUITE];
const SEND_TO_EMAIL = '', SEND_TO_WA = '';
const KEY = META.key, PAGE = 20, AUTH_KEY = 'dbs_auth', ID_KEY = 'ids_suite_identity';
const OPTIONAL = new Set(MODS.filter(m => CFG.optional.includes(m.n)).map(m => m.id));
const SIDE_LABELS = CFG.side ? CFG.side : SUITE === 'gs'
  ? { auto_email: 'Auto Email', credit_cards: 'Credit Cards', tax_structures: 'Tax Structures', user_creation_1: 'User Creation 1', user_creation_2: 'User Creation 2', uom: 'Units of Measure' }
  : { link_outlet_sessions: 'Link Sessions', link_outlet_order_types: 'Link Order Types', nc_departments: 'NC Departments', servers: 'Servers / Stewards', touch_screen_groups: 'Touch Screen Groups', open_item_definition: 'Open Items', link_items_groups: 'Link Items & Groups', table_master: 'Table Master' };
const INFO = {
  property_details: 'Enter your hotel\'s own details once. These appear on bills and vouchers.',
  auto_email: 'The mailbox the system will use to send reservation vouchers, night-audit reports and letters.',
  tax_structures: 'Tax Structure columns follow the Tax Codes you entered on the Tax Codes screen. Type a percentage such as 6 for 6%.',
  exchange_rates: 'Exchange rates can only be entered for currencies that exist on the Currencies screen.',
  user_creation_2: 'One row appears automatically for every user you enter on User Creation 1.',
  link_outlet_sessions: 'Sessions are the shell standard sessions (BF, DN, ES, GN, LN, MN) plus any you added on Outlet Sessions.',
  table_master: 'Add tables only for outlets that serve guests at tables (for example a restaurant or coffee shop).',
  menu_master: 'Open "Add menu" and choose one way: type items, or upload a photo / PDF of your menu. The menu groups, touch screen groups, item names and rates are taken from it, and the Menu Type (Food / Soft Drink / Liquor) is detected for you. Then choose the default data (kitchen, cost %, print order, default bill, discount and NC flags, UOM, currency) once, decide the item code range of each menu group, and check everything before it goes into Menu Master.',
};
Object.assign(INFO, CFG.info || {});
const $ = (s, r) => (r || document).querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let uidN = 1; const nid = () => 'r' + (uidN++);
const S = { hotel: '', propertyCode: '', data: {}, active: MODS[0].id, mm: { stage: [], ranges: {}, undo: [], catDef: {}, outlet: '', rules: null, defs: null, auto: new Set() } };
const UI = { touched: new Set(), showAll: {}, errs: {}, errCount: {}, mmView: 'table', modErr: {} };
const stepNum = m => m.n;

/* ---------- state ---------- */
const blank = m => ({ id: nid(), v: m.cols.map(() => '') });
function initState() {
  MODS.forEach(m => { S.data[m.id] = { rows: m.init.map(v => ({ id: nid(), v: v.slice() })), map: {}, page: 0, notApplicable: false }; if (m.form && !S.data[m.id].rows.length) S.data[m.id].rows = [blank(m)]; });
  S.mm = { stage: [], ranges: {}, undo: [], catDef: {}, outlet: '', rules: null, defs: null, auto: new Set() };
}
function snapshot() {
  const o = { app: 'ids-' + SUITE, v: 1, hotel: S.hotel, propertyCode: S.propertyCode || '', data: {} };
  MODS.forEach(m => { const d = S.data[m.id]; o.data[m.id] = { rows: d.rows, map: d.map, notApplicable: !!d.notApplicable }; });
  if (SUITE === 'pos') o.mm = { stage: S.mm.stage, ranges: S.mm.ranges, catDef: S.mm.catDef, outlet: S.mm.outlet, rules: S.mm.rules, defs: S.mm.defs };
  return o;
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(snapshot())); const s = $('#saveStatus'); if (s) { s.textContent = 'All changes saved'; s.classList.remove('saving', 'save-error'); } }
  catch (e) { const s = $('#saveStatus'); if (s) { s.textContent = 'Auto-save unavailable'; s.classList.add('save-error'); } if (!save.warned) { save.warned = 1; toast('Auto-save is full. Use "Save draft file" from the ⋯ menu.'); } }
}
let saveT; const saveSoon = () => { const s = $('#saveStatus'); if (s) { s.textContent = 'Saving…'; s.classList.add('saving'); s.classList.remove('save-error'); } clearTimeout(saveT); saveT = setTimeout(save, 400); };
function restore(o) {
  MODS.forEach(m => {
    const d = o.data && o.data[m.id]; if (!d) return;
    S.data[m.id] = { rows: (d.rows || []).map(r => ({ id: r.id || nid(), v: m.cols.map((_, i) => (r.v && r.v[i] != null ? String(r.v[i]) : '')) })), map: d.map || {}, page: 0, notApplicable: !!d.notApplicable };
    if (m.form && !S.data[m.id].rows.length) S.data[m.id].rows = [blank(m)];
  });
  if (o.mm) S.mm = { stage: (o.mm.stage || []).map(r => ({ id: r.id || nid(), cat: r.cat || '', v: (r.v || []).map(x => x == null ? '' : String(x)) })), ranges: o.mm.ranges || {}, catDef: o.mm.catDef || {}, outlet: o.mm.outlet || '', rules: o.mm.rules || null, defs: o.mm.defs || null, auto: new Set(), undo: [] };
  let mx = 0; const bump = id => { const n = parseInt(String(id).slice(1), 10); if (n > mx) mx = n; };
  MODS.forEach(m => { S.data[m.id].rows.forEach(r => bump(r.id)); Object.keys(S.data[m.id].map).forEach(bump); });
  S.mm.stage.forEach(r => bump(r.id)); uidN = mx + 1;
}

/* ---------- helpers ---------- */
const ent = m => m.cols.map((c, i) => i).filter(i => m.cols[i].k !== 'formula');
const isUsed = (m, v) => ent(m).some(i => String(v[i] || '').trim() !== '');
const colIdx = (m, L) => m.cols.findIndex(c => c.c === L);
function usedParentRows(m) { return S.data[m.id].rows.filter(r => isUsed(m, r.v)); }
function rowsOf(m) {
  if (S.data[m.id] && S.data[m.id].notApplicable) return [];
  if (m.link) { const p = BY[m.link.to], d = S.data[m.id]; return usedParentRows(p).map(pr => ({ id: pr.id, parent: pr, v: d.map[pr.id] || (d.map[pr.id] = m.cols.map(() => '')) })); }
  return S.data[m.id].rows.filter(r => isUsed(m, r.v));
}
let oc = null;
function valsOf(modId, L) {
  const k = modId + L; if (oc && oc.has(k)) return oc.get(k);
  const m = BY[modId], i = colIdx(m, L);
  const r = rowsOf(m).map(r => String(r.v[i] || '').trim()).filter(Boolean);
  if (oc) oc.set(k, r); return r;
}
const uniqList = a => { const s = new Set(), o = []; a.forEach(x => { if (!s.has(x)) { s.add(x); o.push(x); } }); return o; };
/* POS reads these lists from the General Setup draft (same browser). The user can only select; nothing is typed. */
const XREF = SUITE === 'pos' ? { 'setup_outlets.J': { mod: 'departments', i: 0, what: 'Departments' }, 'setup_outlets.K': { mod: 'cost_centers', i: 0, what: 'Cost Centers' } } : {};
MODS.forEach(m => m.cols.forEach(c => { const x = XREF[m.id + '.' + c.c]; if (x) { c.k = 'list'; c.xref = x; c.hint = 'Select from General Setup ' + x.what; } }));
function xrefOpts(x) {
  try { const o = JSON.parse(localStorage.getItem('ids_gs_draft_v1') || 'null'), d = o && o.data && o.data[x.mod]; if (!d || d.notApplicable) return [];
    return uniqList((d.rows || []).map(r => String((r.v || [])[x.i] || '').trim()).filter(Boolean)); } catch (e) { return []; }
}
function optsOf(m, c, row) {
  if (c.xref) return xrefOpts(c.xref);
  if (c.opts) return c.opts;
  if (c.ref) {
    if (c.refBy && row) {            // list filtered by another cell of the same row (e.g. items of the chosen outlet)
      const by = String(row.v[colIdx(m, c.refBy)] || '').trim(), sm = BY[c.ref[0]], bi = colIdx(sm, c.refByCol), vi = colIdx(sm, c.ref[1]);
      if (!by) return [];
      return uniqList(rowsOf(sm).filter(r => String(r.v[bi] || '').trim() === by).map(r => String(r.v[vi] || '').trim()).filter(Boolean));
    }
    return uniqList((c.extra || []).concat(valsOf(c.ref[0], c.ref[1])));
  }
  return c.sug || [];
}
const dynHdr = (m, ci) => {
  if (m.dyn && ci >= colIdx(m, m.dyn.first) && ci <= colIdx(m, m.dyn.last)) {
    const src = BY[m.dyn.mod], k = ci - colIdx(m, m.dyn.first), r = S.data[src.id].rows[k];
    return r ? String(r.v[colIdx(src, m.dyn.col)] || '').trim() : '';
  }
  return m.cols[ci].h || m.cols[ci].c;
};
function visibleCols(m) {
  return m.cols.map((c, i) => i).filter(i => {
    if (m.link && m.cols[i].k === 'formula') return false;
    if (m.dyn && i >= colIdx(m, m.dyn.first) && i <= colIdx(m, m.dyn.last) && !dynHdr(m, i)) return false;
    return true;
  });
}
function derived(m, c, v) {
  if (!c.lk) return '';
  const key = String(v[colIdx(m, c.lk.src)] || '').trim(); if (!key) return '';
  const sm = BY[c.lk.mod], ki = colIdx(sm, c.lk.key), ri = Array.isArray(c.lk.ret) ? -1 : colIdx(sm, c.lk.ret);
  const hit = rowsOf(sm).find(r => String(r.v[ki] || '').trim() === key);
  if (!hit) return '';
  if (Array.isArray(c.lk.ret)) return c.lk.ret.map(L => String(hit.v[colIdx(sm, L)] || '')).join(' ').replace(/\s+/g, ' ').trim();
  return String(hit.v[ri] || '');
}
const hasDerived = (m, c) => c.k === 'formula' && !m.link;
const timeNum = s => { const x = /^(\d{1,2}):(\d{2})$/.exec(String(s)); if (!x || +x[1] > 23 || +x[2] > 59) return NaN; return +x[1] * 60 + +x[2]; };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PALETTE = [['Red', '#FF0000'], ['Orange', '#FFA500'], ['Yellow', '#FFFF00'], ['Light green', '#92D050'], ['Green', '#00B050'], ['Light blue', '#9DC3E6'], ['Blue', '#0070C0'], ['Purple', '#7030A0'], ['Pink', '#FF99CC'], ['Brown', '#996633'], ['Grey', '#A6A6A6'], ['Black', '#000000']];
const normColor = t => { t = String(t == null ? '' : t).trim(); const h = PALETTE.find(p => p[0].toLowerCase() === t.toLowerCase() || p[1].toLowerCase() === t.toLowerCase()); return h ? h[1] : t; };
function validIso(v) { const x = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v); if (!x) return false; const y = +x[1], mo = +x[2], d = +x[3]; if (y < 1900 || y > 2200) return false; const dt = new Date(Date.UTC(y, mo - 1, d)); return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d; }
const pad2 = n => String(n).padStart(2, '0');
function toIsoDate(t) {                  // 27-03-1985, 27/03/1985, 27.03.1985, 1985-03-27 or an Excel serial number
  t = String(t == null ? '' : t).trim(); if (!t) return '';
  if (/^\d{4}-\d{1,2}-\d{1,2}/.test(t)) { const x = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(t); return `${x[1]}-${pad2(x[2])}-${pad2(x[3])}`; }
  let x = /^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})$/.exec(t); if (x) return `${x[3]}-${pad2(x[2])}-${pad2(x[1])}`;
  if (/^\d{5}(\.\d+)?$/.test(t) && +t > 20000 && +t < 90000) { const dt = new Date(Date.UTC(1899, 11, 30) + Math.floor(+t) * 86400000); return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`; }
  return t;
}
const dateSerial = v => Math.round((Date.UTC(+v.slice(0, 4), +v.slice(5, 7) - 1, +v.slice(8, 10)) - Date.UTC(1899, 11, 30)) / 86400000);
function cellMsg(m, c, v0, row) {
  const v = String(v0 == null ? '' : v0).trim(); if (v === '') return '';
  if (c.k === 'text' || c.k === 'combo') {
    if (c.min != null && c.min === c.max && v.length !== c.min) return `Must be exactly ${c.min} characters (now ${v.length}).`;
    if (c.min != null && v.length < c.min) return `At least ${c.min} characters needed.`;
    if (c.max != null && v.length > c.max) return `Maximum ${c.max} characters (now ${v.length}).`;
    if (c.email && !EMAIL.test(v)) return 'Enter a valid email address.';
    if (c.emails && !v.split(/[;,]\s*/).every(x => EMAIL.test(x.trim()))) return 'Enter a valid email address (several can be separated by a comma).';
    if (c.starts && !v.toUpperCase().startsWith(c.starts)) return `Must start with ${c.starts}.`;
  } else if (c.k === 'date') { if (!validIso(v)) return 'Enter a valid date (choose it from the calendar).'; }
  else if (c.k === 'color') { if (!PALETTE.some(p => p[1].toLowerCase() === v.toLowerCase())) return 'Choose a colour from the list.'; }
  else if (c.k === 'int' || c.k === 'dec') {
    if (!(c.k === 'int' ? /^-?\d+$/ : /^-?\d+(\.\d+)?$/).test(v)) return c.k === 'int' ? 'Enter a whole number.' : 'Enter a number (e.g. 1500 or 1500.50).';
    const n = +v;
    if (c.min != null && n < c.min) return `Must be ${c.min} or more.`;
    if (c.max != null && n > c.max) return `Must be ${c.max} or less.`;
  } else if (c.k === 'time') { if (isNaN(timeNum(v))) return 'Enter a valid time (HH:MM, 00:00 to 23:59).'; }
  else if (c.k === 'list') {
    const o = optsOf(m, c, row);
    if (!o.length && c.xref) return `No ${c.xref.what} found. Add them in General Setup > ${c.xref.what} first.`;
    if (!o.length) return c.ref ? (c.refBy && !String(row && row.v[colIdx(m, c.refBy)] || '').trim() ? `Choose the ${m.cols[colIdx(m, c.refBy)].h} first.` : `Nothing to choose from yet. Fill "${BY[c.ref[0]].sheet}" first.`) : 'No options available.';
    if (!o.some(x => x === v)) return c.refBy ? `Item code ${v} is not in Menu Master for this outlet.` : 'Select a value from the list.';
  }
  return '';
}
/* IDS licence (set by IDS in the Fortune Next dashboard): POS outlets and Banquet venues. Absent when the module runs on its own. */
const LIC_UNITS = { setup_outlets: ['pos', 'outlets'], function_room_1: ['bqt', 'venues'] };
function licLimit(id) {
  const u = LIC_UNITS[id]; if (!u || CFG.suite !== u[0]) return 0;
  try { const o = JSON.parse(localStorage.getItem('ids_suite_license') || 'null'), n = o && +o[u[0]]; return Number.isInteger(n) && n > 0 ? n : 0; } catch (e) { return 0; }
}
let licWarned = '';
function validateModule(id) { oc = new Map(); try { return validateModule0(id); } finally { oc = null; } }
function validateModule0(id) {
  const m = BY[id], out = [], errs = new Map(), push = (row, ci, msg) => { const k = row.id + ':' + ci; if (!errs.has(k)) { errs.set(k, msg); out.push({ mod: id, row, ci, msg }); } };
  const rows = rowsOf(m), E = ent(m);
  rows.forEach(row => {
    const v = row.v;
    E.forEach(ci => {
      const c = m.cols[ci], val = String(v[ci] || '').trim();
      if (val === '') { if (c.req) push(row, ci, 'Mandatory.'); return; }
      const msg = cellMsg(m, c, val, row); if (msg) push(row, ci, msg);
    });
    rowRules(m, row, push);
  });
  (m.uniq || []).forEach(u => {
    const cs = (Array.isArray(u) ? u : [u]).map(L => colIdx(m, L)), seen = new Map();
    rows.forEach(row => {
      const key = cs.map(i => String(row.v[i] || '').trim().toLowerCase()).join('|');
      if (!key.replace(/\|/g, '')) return;
      if (seen.has(key)) push(row, cs[0], `Duplicate ${cs.map(i => m.cols[i].h || m.cols[i].c).join(' + ')}. It is already used in an earlier row.`);
      else seen.set(key, 1);
    });
  });
  let modMsg = '';
  if (!rows.length && !OPTIONAL.has(id)) modMsg = `This screen is mandatory. Enter at least one ${m.form ? 'set of details' : 'row'}.`;
  if (id === 'menu_master' && rows.length) {      // same outlet + item code must mean the same item name
    const ci = { b: colIdx(m, 'B'), c: colIdx(m, 'C'), d: colIdx(m, 'D') }, first = new Map();
    rows.forEach(row => { const k = String(row.v[ci.b]).trim() + '|' + String(row.v[ci.c]).trim(), nm = String(row.v[ci.d]).trim().toLowerCase(); if (!String(row.v[ci.c]).trim()) return;
      if (first.has(k) && first.get(k) !== nm) push(row, ci.c, `Item code ${row.v[ci.c]} is already used for "${first.get(k)}" in this outlet.`); else if (!first.has(k)) first.set(k, nm); });
  }
  const lim = licLimit(id);
  if (lim) { const usedRows = rows.filter(r => isUsed(m, r.v)); usedRows.slice(lim).forEach(row => { const msg = `License count is exceeding: this property is licensed for ${lim} ${LIC_UNITS[id][1]}.`, k = row.id + ':' + E[0]; if (!errs.has(k)) errs.set(k, msg); out.push({ mod: id, row, ci: E[0], msg }); }); }
  return { list: out, map: errs, modMsg };
}
function rowRules(m, row, push) {
  const v = row.v, g = L => String(v[colIdx(m, L)] || '').trim();
  (m.rules || []).forEach(r => {
    if (r.t === 'lte') { const a = g(r.a), b = g(r.b); if (a !== '' && b !== '' && !isNaN(+a) && !isNaN(+b) && +a > +b) push(row, colIdx(m, r.b), r.msg); }
    else if (r.t === 'prefix') {
      const val = g(r.col), by = g(r.by); if (!val || !by) return;
      const sm = BY[r.mod], hit = rowsOf(sm).find(x => String(x.v[colIdx(sm, r.key)] || '').trim() === by);
      const code = hit ? String(hit.v[colIdx(sm, r.ret)] || '').trim() : '';
      if (code && val.slice(0, r.n) !== code) push(row, colIdx(m, r.col), `${r.msg} (${by} = ${code}).`);
    }
  });
  if (m.id === 'exchange_rates' && g('O')) {
    const cur = valsOf('currencies', 'E');
    if (!cur.includes(g('O'))) push(row, colIdx(m, 'O'), cur.length ? `Currency ${g('O')} is not on the Currencies screen.` : 'Fill "Currencies" first.');
  }
  if (m.id === 'tax_structures') {
    for (let ci = colIdx(m, 'C'); ci <= colIdx(m, 'Q'); ci++) if (String(v[ci] || '').trim() !== '' && !dynHdr(m, ci)) push(row, ci, 'There is no Tax Code in this position on the Tax Codes screen.');
  }
  if (m.id === 'link_outlet_sessions' && g('P') && g('Q') && !isNaN(timeNum(g('P'))) && !isNaN(timeNum(g('Q'))) && timeNum(g('Q')) <= timeNum(g('P'))) push(row, colIdx(m, 'Q'), 'Ending time must be later than the starting time.');
}
function validateAll() {
  const all = []; UI.modErr = {};
  MODS.forEach(m => { const r = validateModule(m.id); UI.errs[m.id] = r.map; UI.errCount[m.id] = r.list.length; UI.modErr[m.id] = r.modMsg; if (r.modMsg) all.push({ mod: m.id, row: null, ci: -1, msg: r.modMsg }); all.push(...r.list); });
  return all;
}
const modOk = m => !UI.modErr[m.id] && !(UI.errCount[m.id] > 0);

/* ---------- navigation ---------- */
function renderSide() {
  const side = $('#side'); side.innerHTML = '';
  MODS.forEach(m => {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.id = m.id; if (m.id === S.active) b.className = 'on';
    b.innerHTML = `<span class="num">${m.n}</span><span class="nm" title="${esc(m.sheet)}">${esc(SIDE_LABELS[m.id] || m.sheet)}</span>${OPTIONAL.has(m.id) ? '<span class="opt">IF APPLICABLE</span>' : ''}`;
    b.onclick = () => { go(m.id); };
    side.appendChild(b);
  });
  updatePills();
  const sel = $('#mSel'); if (!sel.options.length) MODS.forEach(m => sel.add(new Option(`${m.n}. ${m.sheet}`, m.id))); sel.value = S.active;
}
function updatePills() {
  document.querySelectorAll('#side button').forEach(b => {
    const m = BY[b.dataset.id], n = rowsOf(m).length, bad = UI.errCount[m.id] || 0, missing = UI.errs[m.id] ? [...UI.errs[m.id].values()].filter(x => x === 'Mandatory.').length : 0;
    b.querySelector('.pill')?.remove();
    if (S.data[m.id].notApplicable) { b.insertAdjacentHTML('beforeend', '<span class="pill na">Not applicable</span>'); return; }
    if (missing) b.insertAdjacentHTML('beforeend', `<span class="pill bad">${missing} mandatory entries missing</span>`);
    else if (bad) b.insertAdjacentHTML('beforeend', `<span class="pill bad">${bad} issues to fix</span>`);
    else if (n) b.insertAdjacentHTML('beforeend', `<span class="pill">${n}</span>`);
  });
}
function pruneBlank(id) { const m = BY[id], d = S.data[id]; if (!m || !d || m.link || m.form) return; if (d.rows.some(r => isUsed(m, r.v))) d.rows = d.rows.filter(r => isUsed(m, r.v)); }   // no empty rows are left behind once there is data
function go(id, page, rowId) {
  if (S.active !== id) pruneBlank(S.active);
  S.active = id; if (page != null) BY[id] && (S.data[id].page = page);
  UI.mmView = 'table'; render(); renderSide(); window.scrollTo({ top: 0 });
  if (rowId) setTimeout(() => { const el = document.querySelector(`tr[data-r="${rowId}"]`); el && el.scrollIntoView({ block: 'center' }); }, 30);
}
const step = dir => { const i = MODS.findIndex(x => x.id === S.active) + dir; if (i >= 0 && i < MODS.length) go(MODS[i].id); };
let moduleSaveRequestId = 0;
const moduleSaveWaiters = new Map();
window.addEventListener('message', e => {
  const d = e.data;
  if (e.source !== window.parent || e.origin !== location.origin || !d || d.ids !== 'suite' || d.t !== 'module-save-next-result') return;
  const waiter = moduleSaveWaiters.get(d.rid);
  if (!waiter) return;
  clearTimeout(waiter.timer);
  moduleSaveWaiters.delete(d.rid);
  waiter.resolve(d);
});
function requestModuleTableSave(screenKey) {
  if (window.parent === window) return Promise.reject(new Error('Save and Next is available from the Fortune Next dashboard.'));
  return new Promise((resolve, reject) => {
    const rid = ++moduleSaveRequestId;
    const timer = setTimeout(() => {
      moduleSaveWaiters.delete(rid);
      reject(new Error('The server did not respond. Please try again.'));
    }, 30000);
    moduleSaveWaiters.set(rid, { resolve, reject, timer });
    window.parent.postMessage({ ids: 'suite', t: 'module-save-next', rid, module: SUITE, screen: screenKey }, location.origin);
  });
}
async function saveCurrentTable(m, advance) {
  const button = advance ? $('#bSaveNext') : $('#bSave');
  const buttons = [$('#bSave'), $('#bSaveNext')].filter(Boolean);
  if (!button || buttons.some(item => item.disabled) || SUITE !== 'pos') return;
  if (m.id === 'menu_master' && S.mm.stage.length) {
    toast('Confirm or discard the staged menu items before saving this table.');
    return;
  }
  const validation = validateModule(m.id);
  if (validation.modMsg || validation.list.length) {
    UI.showAll[m.id] = true;
    paint();
    if (validation.list.length) showErrors(validation.list);
    if (validation.modMsg) toast(validation.modMsg);
    return;
  }

  save();
  buttons.forEach(item => { item.disabled = true; });
  button.textContent = 'Saving…';
  try {
    const result = await requestModuleTableSave(m.id);
    if (!result.ok) {
      if (!result.cancelled) toast(result.error || 'Could not save this table.');
      return;
    }
    const index = MODS.findIndex(item => item.id === m.id);
    if (advance && index >= 0 && index < MODS.length - 1) go(MODS[index + 1].id);
    else toast('This POS table has been saved to the server.');
  } catch (error) {
    toast(error.message || 'Could not save this table.');
  } finally {
    buttons.forEach(item => {
      if (!item.isConnected) return;
      item.disabled = false;
      item.textContent = item.id === 'bSave'
        ? (MODS.findIndex(screen => screen.id === m.id) < MODS.length - 1 ? 'Save' : 'Save this table')
        : 'Save and Next';
    });
  }
}

/* ---------- rendering ---------- */
function inputFor(m, c, ci, val, row) {
  const a = `data-ci="${ci}"`, ph = (m.form && c.ex) ? ` placeholder="e.g. ${esc(c.ex)}"` : '';
  if (c.k === 'time') return `<input type="time" ${a} value="${esc(val)}">`;
  if (c.k === 'date') return `<input type="date" ${a} min="1900-01-01" max="2200-12-31" value="${esc(val)}">`;
  if (c.k === 'color') return `<select ${a} class="colorsel"${/^#[0-9A-Fa-f]{6}$/.test(val) ? ` style="background:${esc(val)};color:${/^#(FF0000|0070C0|7030A0|00B050|996633|000000)$/i.test(val) ? '#fff' : '#000'}"` : ''}><option value=""></option>${PALETTE.map(p => `<option value="${p[1]}"${p[1].toLowerCase() === String(val).toLowerCase() ? ' selected' : ''} style="background:${p[1]};color:${/^#(FF0000|0070C0|7030A0|00B050|996633|000000)$/i.test(p[1]) ? '#fff' : '#000'}">${p[0]}</option>`).join('')}</select>`;
  if (c.xref) { const o = xrefOpts(c.xref), oo = (val && !o.includes(val)) ? o.concat([val]) : o;
    return `<select ${a}><option value=""></option>${oo.map(x => `<option${x === val ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>`; }
  if (c.k === 'list' && c.opts && c.opts.length <= 60) {
    const oo = (val && !c.opts.includes(val)) ? c.opts.concat([val]) : c.opts;
    return `<select ${a}><option value=""></option>${oo.map(o => `<option${o === val ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
  }
  if (c.k === 'list' || c.k === 'combo') return `<input type="text" ${a} value="${esc(val)}" list="${c.refBy ? 'dlr-' + row.id + '-' + ci : 'dl-' + m.id + '-' + ci}" autocomplete="off"${ph}>`;
  const im = c.k === 'int' ? 'numeric' : c.k === 'dec' ? 'decimal' : 'text';
  const ml = (c.k === 'text' && c.max) ? `maxlength="${c.max + 5}"` : '';
  return `<input type="text" ${a} value="${esc(val)}" inputmode="${im}" ${ml} autocomplete="off"${ph}>`;
}
function widthCls(c) { if (c.k === 'text' && c.max >= 60) return 'w-wide'; if (c.k === 'int' || c.k === 'dec' || c.k === 'time' || (c.k === 'text' && c.max && c.max <= 4)) return 'w-narrow'; return ''; }
function ruleText(m, c) {
  const p = [], rng = (a, b) => (a != null && b != null) ? `${a} to ${b}` : a != null ? `${a} or more` : b != null ? `${b} or less` : '';
  if (c.k === 'text' || c.k === 'combo') {
    if (c.min != null && c.min === c.max) p.push(`exactly ${c.min} characters`);
    else { if (c.min != null) p.push(`at least ${c.min} character${c.min === 1 ? '' : 's'}`); if (c.max != null) p.push(`max ${c.max} characters`); }
    if (c.email || c.emails) p.push('valid email address');
    if (c.starts) p.push(`must start with ${c.starts}`);
    if (c.ref) p.push(`must exist on ${BY[c.ref[0]].sheet}`);
  } else if (c.k === 'int') p.push('whole number' + (rng(c.min, c.max) ? ', ' + rng(c.min, c.max) : ''));
  else if (c.k === 'dec') p.push('number' + (rng(c.min, c.max) ? ', ' + rng(c.min, c.max) : ''));
  else if (c.k === 'time') p.push('time (HH:MM)');
  else if (c.k === 'date') p.push('date (pick it from the calendar)');
  else if (c.k === 'color') p.push('choose a colour');
  else if (c.k === 'list') { if (c.opts) p.push('choose one: ' + (c.opts.length > 8 ? c.opts.slice(0, 8).join(', ') + `, … (${c.opts.length} options)` : c.opts.join(', '))); else if (c.xref) p.push(`choose from General Setup ${c.xref.what}`); else if (c.ref) p.push(`choose from ${BY[c.ref[0]].sheet}` + (c.refBy ? ' (items of the selected outlet)' : '')); }
  if (c.pct) p.push('type as a percentage (0 to 100)');
  return p.join('; ');
}
const rowsTag = m => { const n = rowsOf(m).length; return n ? (m.form ? 'Details entered' : `${n} row${n === 1 ? '' : 's'} entered`) : 'Nothing entered yet'; };
function renderHelp(m) {
  const host = $('#helpPanel'); if (!host) return;
  const link = m.link ? BY[m.link.to] : null, optional = OPTIONAL.has(m.id);
  const fields = visibleCols(m).filter(i => m.cols[i].k !== 'formula' && dynHdr(m, i));
  const auto = visibleCols(m).filter(i => m.cols[i].k === 'formula').map(i => dynHdr(m, i));
  const mandatory = fields.filter(i => m.cols[i].req).map(i => dynHdr(m, i));
  const items = fields.map(i => { const c = m.cols[i], r = ruleText(m, c), hint = c.hint || '';
    const detail = hint && r && !r.toLowerCase().includes(hint.toLowerCase()) ? `${hint.replace(/[.;\s]+$/, '')}; ${r}` : (r || hint);
    return `<li><span class="help-label">${esc(dynHdr(m, i))}${c.req ? ' *' : ''}:</span> ${esc(detail)}${c.req ? ' · Mandatory' : ''}</li>`; }).join('');
  const checks = []; (m.uniq || []).forEach(u => checks.push('No duplicates allowed in: ' + (Array.isArray(u) ? u : [u]).map(L => m.cols[colIdx(m, L)].h || L).join(' + ') + '.'));
  (m.rules || []).forEach(r => checks.push(r.msg.replace(/[.\s]+$/, '') + '.'));
  if (m.id === 'menu_master') checks.push('The same outlet + item code can repeat only for portions of the same item (different Description).');
  if (m.id === 'link_outlet_sessions') checks.push('Ending time must be later than the starting time.');
  if (m.id === 'exchange_rates') checks.push('Currency must exist on the Currencies screen.');
  const E = ent(m).filter(i => !hasDerived(m, m.cols[i]));
  const tips = [];
  if (link) tips.push(`A row appears automatically for each row you enter in <b>${esc(link.sheet)}</b>. Fill in the cells beside it.`);
  else if (!m.form) tips.push(`<b>Paste from Excel</b>: copy the cells in Excel <i>without the header row</i> and paste. Column order: <b>${E.map(i => esc(dynHdr(m, i))).join(' → ')}</b>.`);
  if (window.IDS_UPLOAD && window.IDS_UPLOAD.supports(m.id)) tips.push('Have a file from another system? Use <b>Upload your own Excel file</b>; it lets you match the columns, then shows a preview.');
  if (m.id === 'menu_master') tips.push('Have a menu on paper or as a PDF? Open <b>Add menu</b>: bring it in (type it, or upload a photo / PDF), choose the default data once, decide the item code range of each menu group, then review and confirm.');
  tips.push('<b>Check my entries</b> lists every problem; <b>Generate Excel</b> is blocked until none remain.');
  tips.push(optional ? 'Fill this page if it applies to your hotel; otherwise leave it completely blank. If you start a row, finish it.' : 'This page is mandatory. Complete all mandatory fields.');
  host.innerHTML = `
    <section class="help-card"><h3 class="help-title"><span class="help-icon">ⓘ</span> What this is used for</h3>
      <p>${esc(INFO[m.id] || m.note || `Enter the property-specific ${m.sheet} data.`)}</p>${INFO[m.id] && m.note ? `<p style="margin-top:6px">${esc(m.note)}</p>` : ''}
      <div style="margin-top:10px"><span class="help-tag">${optional ? 'IF APPLICABLE' : 'Step ' + m.n}</span><span class="help-tag" id="helpRows">${rowsTag(m)}</span></div></section>
    <section class="help-card"><h3 class="help-title"><span class="help-icon">⚑</span> How to fill this page</h3>
      <p style="margin-bottom:8px"><span class="help-label">${mandatory.length ? 'Mandatory — must be filled' + (optional ? ' (once you start)' : '') + ':' : 'Nothing on this page is mandatory.'}</span> ${esc(mandatory.join(', '))}</p>
      <ul class="help-list">${items}</ul>
      ${auto.length ? `<p style="margin-top:8px">Filled in automatically: ${esc(auto.join(', '))}.</p>` : ''}
      ${checks.length ? `<p class="help-label" style="margin-top:10px">Checks</p><ul class="help-list">${checks.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      ${m.form ? '' : `<p style="margin-top:9px"><span class="help-label">You can add up to</span> ${Number(m.max || 0).toLocaleString()} rows.</p>`}</section>
    <section class="help-card"><h3 class="help-title"><span class="help-icon">⚡</span> Tips to save time</h3><ul class="help-list">${tips.map(x => `<li>${x}</li>`).join('')}</ul></section>`;
}
function updateScrollHint() {
  const old = $('#scrollHint'); if (old) old.remove();
  const w = $('.tablewrap'); if (!w) return; const wr = w.getBoundingClientRect(), off = [];
  w.querySelectorAll('thead th').forEach(th => { const r = th.getBoundingClientRect(); if (r.width && th.querySelector('.req') && r.right > wr.right + 1) off.push(th.childNodes[0].textContent.trim()); });
  if (off.length) w.insertAdjacentHTML('beforebegin', `<div class="scrollhint" id="scrollHint"><b>${off.length} mandatory column${off.length === 1 ? '' : 's'} to the right:</b> ${esc(off.join(', '))}. Scroll sideways${$('.layout.nohelp') ? '' : ', or press Hide help for more room'}.</div>`);
}
window.addEventListener('resize', () => { clearTimeout(updateScrollHint.t); updateScrollHint.t = setTimeout(updateScrollHint, 150); });
function applyHelpPref() {
  let hid = false; try { hid = localStorage.getItem('ids_help_hidden') === '1'; } catch (e) { }
  const lay = $('.layout'); if (lay) lay.classList.toggle('nohelp', hid);
  const b = $('#bHelp'); if (b) { b.textContent = hid ? 'Show help' : 'Hide help'; b.onclick = () => { try { localStorage.setItem('ids_help_hidden', hid ? '0' : '1'); } catch (e) { } applyHelpPref(); updateScrollHint(); }; }
}
function exampleCell(c) {
  if (c.k === 'formula') return 'Auto';
  return c.ex !== undefined && c.ex !== '' ? c.ex : (c.k === 'list' && c.opts ? c.opts[0] : 'Example');
}
function render() {
  const m = BY[S.active], d = S.data[m.id], panel = $('#panel');
  const link = m.link ? BY[m.link.to] : null;
  let rows = m.link ? rowsOf(m) : d.rows;
  if (!m.link && rows.length === 0) { d.rows.push(blank(m)); rows = d.rows; }
  const pages = Math.max(1, Math.ceil(rows.length / PAGE)); if (d.page >= pages) d.page = pages - 1;
  const slice = rows.slice(d.page * PAGE, d.page * PAGE + PAGE);
  const vc = visibleCols(m), used = rowsOf(m).length, fitMode = vc.length <= 9 && !m.form;
  const optional = OPTIONAL.has(m.id);
  const moduleIndex = MODS.findIndex(item => item.id === m.id);
  const prevMod = MODS[moduleIndex - 1], nextMod = MODS[moduleIndex + 1];
  let html = `<section class="panel"><h2>${m.n}. ${esc(m.sheet)}${optional ? ' <span class="opt">IF APPLICABLE</span>' : ''}</h2>`;
  if (INFO[m.id]) html += `<div class="info">${esc(INFO[m.id])}</div>`;
  html += `<p class="note">${esc(m.note || '')}${m.link ? ` Rows follow your <b>${esc(link.sheet)}</b> entries.` : ''} <span class="count">${m.form ? '' : `You can add up to ${m.max.toLocaleString()} rows. `}${optional ? 'Fill if applicable: leave it blank if you have no data. If you start filling, the' : 'Fields marked'} <span style="color:var(--err)">*</span> ${optional ? 'fields are mandatory.' : 'are mandatory.'}</span></p>`;
  if (m.id === 'menu_master') html += `<div class="tabs" role="tablist"><button type="button" class="tab ${UI.mmView === 'table' ? 'on' : ''}" data-mmv="table">Edit menu (${used})</button><button type="button" class="tab ${UI.mmView === 'import' ? 'on' : ''}" data-mmv="import">Add menu${S.mm.stage.length ? ` (${S.mm.stage.length} waiting)` : ''}</button></div>`;
  if (m.id === 'menu_master' && UI.mmView !== 'import' && used) html += `<div class="info">This is your final menu. Change any item here, then use <b>Check my entries</b> and <b>Generate Excel</b>.</div>`;
  if (m.id === 'menu_master' && UI.mmView === 'import') { html += window.IDS_MENU.render(); if (SUITE === 'pos') html += `<div class="bar"><span class="grow"></span><button class="btn" id="bSave" type="button">${nextMod ? 'Save' : 'Save this table'}</button>${nextMod ? '<button class="btn primary" id="bSaveNext" type="button">Save and Next</button>' : ''}</div>`; html += `</section>`; panel.innerHTML = html; renderHelp(m); applyHelpPref(); bindBase(); window.IDS_MENU.bind(); const saveButton = $('#bSave'), saveNextButton = $('#bSaveNext'); if (saveButton) saveButton.onclick = () => saveCurrentTable(m, false); if (saveNextButton) saveNextButton.onclick = () => saveCurrentTable(m, true); return; }
  { const lim = licLimit(m.id); if (lim) { const over = used > lim; html += `<div class="info ${over ? 'na-banner' : ''}" id="licBanner"><b>Licensed ${LIC_UNITS[m.id][1]}: ${lim}</b> · entered: ${used}${over ? ` — <b>License count is exceeding</b> by ${used - lim}. Remove the extra rows or ask IDS to increase the licence.` : ` (${lim - used} left)`}</div>`; const key = m.id + '/' + used + '/' + lim; if (over && key !== licWarned) { licWarned = key; setTimeout(() => toast(`License count is exceeding: this property is licensed for ${lim} ${LIC_UNITS[m.id][1]}.`), 0); } else if (!over) licWarned = ''; } }
  html += `<div class="bar"><span class="count" id="cnt">${d.notApplicable ? 'Not applicable to this property' : used ? (m.form ? 'Details entered' : used + ' row' + (used === 1 ? '' : 's') + ' entered') : 'Nothing entered yet'}</span><span class="grow"></span><button class="btn sm" id="bHelp" type="button" title="Show or hide the help panel on the right"></button>`;
  if (optional) html += `<button class="btn sm" id="bNA" type="button">${d.notApplicable ? 'Mark as applicable' : 'Not applicable to our hotel'}</button>`;
  if (!m.link && !m.form) html += `<button class="btn sm" id="bAdd" type="button">+ Add another</button><button class="btn sm" id="bPaste" type="button">Paste from Excel</button>${window.IDS_UPLOAD && window.IDS_UPLOAD.supports(m.id) ? '<button class="btn sm" id="bUpload" type="button">Upload your own Excel file</button>' : ''}`;
  html += `</div>`;
  if (d.notApplicable) html += `<div class="info na-banner"><b>Marked not applicable.</b> This screen's data is kept in the draft but will not be validated or included in the generated Excel until you mark it applicable again.</div>`;
  if (m.id === 'table_master' && window.IDS_TABLES) html += window.IDS_TABLES.render();
  if (UI.modErr[m.id] && UI.showAll[m.id] && !used) html += `<div class="info na-banner bad-banner"><b>${esc(UI.modErr[m.id])}</b></div>`;
  if (m.link && !rows.length) html += `<div class="empty">No rows yet. First enter data in <b>${esc(link.sheet)}</b>.<br><br><button class="btn" id="bGoParent" type="button">Go to ${esc(link.sheet)}</button></div>`;
  else {
    html += `<div class="tablewrap ${fitMode ? 'fit-columns' : ''} ${vc.length > 9 && !m.form ? 'many' : ''} ${m.form ? 'form-mode' : ''}"><table class="${m.form ? 'formtable' : ''}"><thead><tr><th class="rn">#</th>`;
    if (m.link) m.link.show.forEach(L => { html += `<th>${esc(link.cols[colIdx(link, L)].h || L)}</th>`; });
    vc.forEach(ci => { const c = m.cols[ci]; html += `<th title="${esc(c.hint || '')}">${esc(dynHdr(m, ci))}${c.req ? ' <span class="req">*</span>' : ''}${c.pct ? ' <small>in %</small>' : ''}${c.k === 'time' ? ' <small>HH:MM</small>' : ''}</th>`; });
    if (!m.link && !m.form) html += `<th></th>`;
    html += `</tr></thead><tbody>`;
    slice.forEach((row, k) => {
      const idx = d.page * PAGE + k + 1;
      html += `<tr data-r="${row.id}"><td class="rn">${idx}</td>`;
      if (m.link) m.link.show.forEach(L => { html += `<td class="ro" data-l="${esc(link.cols[colIdx(link, L)].h || L)}">${esc(row.parent.v[colIdx(link, L)])}</td>`; });
      vc.forEach(ci => {
        const c = m.cols[ci], lab = esc(dynHdr(m, ci)) + (c.req ? ' *' : '');
        if (hasDerived(m, c)) { html += `<td class="ro" data-l="${lab}" data-dv="${ci}">${esc(derived(m, c, row.v))}</td>`; return; }
        html += `<td class="${widthCls(c)}" data-l="${lab}">${inputFor(m, c, ci, row.v[ci], row)}<div class="msg" data-m="${ci}"></div></td>`;
      });
      if (!m.link && !m.form) html += `<td class="del"><button class="btn sm" type="button" data-dup="${row.id}" title="Copy this row" aria-label="Copy row ${idx}">⧉</button> <button class="btn sm danger" type="button" data-del="${row.id}" aria-label="Delete row ${idx}">✕</button></td>`;
      html += `</tr>`;
    });
    if (!m.form && !((m.id === 'menu_master' || m.id === 'table_master') && used > 0)) {
      html += `<tr class="example-row"><td class="rn">eg</td>`;
      if (m.link) m.link.show.forEach(L => { html += `<td class="ro" data-l="${esc(link.cols[colIdx(link, L)].h || L)}">Example</td>`; });
      vc.forEach(ci => { html += `<td data-l="${esc(dynHdr(m, ci))}">${esc(exampleCell(m.cols[ci]))}</td>`; });
      if (!m.link) html += `<td class="del">Example only</td>`;
      html += `</tr>`;
    }
    html += `</tbody></table></div>`;
    if (pages > 1) {
      html += `<div class="pager"><button class="btn sm" data-pg="${d.page - 1}" ${d.page ? '' : 'disabled'}>‹ Prev</button>`;
      for (let p = 0; p < pages; p++) { if (pages > 9 && Math.abs(p - d.page) > 2 && p !== 0 && p !== pages - 1) { if (Math.abs(p - d.page) === 3) html += '<span>…</span>'; continue; } html += `<button class="btn sm ${p === d.page ? 'on' : ''}" data-pg="${p}">${p + 1}</button>`; }
      html += `<button class="btn sm" data-pg="${d.page + 1}" ${d.page < pages - 1 ? '' : 'disabled'}>Next ›</button></div>`;
    }
  }
  m.cols.forEach((c, ci) => { if (((c.k === 'list' && !(c.opts && c.opts.length <= 60)) || c.k === 'combo') && !c.refBy) html += `<datalist id="dl-${m.id}-${ci}">${optsOf(m, c).map(o => `<option value="${esc(o)}">`).join('')}</datalist>`; });
  slice.forEach(row => m.cols.forEach((c, ci) => { if (c.refBy) html += `<datalist id="dlr-${row.id}-${ci}">${optsOf(m, c, row).map(o => `<option value="${esc(o)}">`).join('')}</datalist>`; }));
  html += `<div class="bar"><button class="btn" id="bPrev" type="button" ${prevMod ? '' : 'disabled'}>‹ Back${prevMod ? ' to ' + esc(prevMod.n + '. ' + prevMod.sheet) : ''}</button><span class="grow"></span>${SUITE === 'pos' ? `<button class="btn" id="bSave" type="button">${nextMod ? 'Save' : 'Save this table'}</button>${nextMod ? '<button class="btn primary" id="bSaveNext" type="button">Save and Next</button>' : ''}` : ''}<button class="btn primary" id="bNext" type="button">${nextMod ? 'Next: ' + esc(nextMod.n + '. ' + nextMod.sheet) + ' ›' : 'Finish &amp; generate Excel'}</button></div></section>`;
  panel.innerHTML = html;
  renderHelp(m);
  { const vi = MODS.findIndex(x => x.id === m.id); $('#mPrev').disabled = vi <= 0; $('#mNext').disabled = vi >= MODS.length - 1; }
  applyHelpPref(); paint(); bind(); requestAnimationFrame(updateScrollHint);
}
function paint() {
  const m = BY[S.active]; const r = validateModule(m.id); UI.errs[m.id] = r.map; UI.errCount[m.id] = r.list.length; UI.modErr[m.id] = r.modMsg; updatePills();
  const all = UI.showAll[m.id];
  document.querySelectorAll('#panel tr[data-r]').forEach(tr => {
    const rid = tr.dataset.r;
    tr.querySelectorAll('[data-m]').forEach(div => {
      const ci = div.dataset.m, key = rid + ':' + ci, e = r.map.get(key), show = e && (all || UI.touched.has(key));
      const inp = div.parentElement.querySelector('[data-ci]');
      div.textContent = show ? e : ''; div.className = 'msg' + (show ? ' e' : ''); inp && inp.classList.toggle('bad', !!show);
    });
  });
  const hr = $('#helpRows'); if (hr) hr.textContent = rowsTag(m);
  const cnt = $('#cnt'); if (cnt) { const n = rowsOf(m).length; cnt.textContent = n ? (m.form ? 'Details entered' : `${n} row${n === 1 ? '' : 's'} entered`) : 'Nothing entered yet'; }
}
let paintT; const paintSoon = () => { clearTimeout(paintT); paintT = setTimeout(paint, 250); };
const findRow = (m, rid) => m.link ? rowsOf(m).find(r => r.id === rid) : S.data[m.id].rows.find(r => r.id === rid);
function refreshDerived(tr, row, m) {
  tr.querySelectorAll('[data-dv]').forEach(td => { td.textContent = derived(m, m.cols[+td.dataset.dv], row.v); });
  m.cols.forEach((c, ci) => { if (c.refBy) { const dl = document.getElementById('dlr-' + row.id + '-' + ci); if (dl) dl.innerHTML = optsOf(m, c, row).map(o => `<option value="${esc(o)}">`).join(''); } });
}
function bindBase() {
  const m = BY[S.active];
  document.querySelectorAll('[data-mmv]').forEach(b => b.onclick = () => { UI.mmView = b.dataset.mmv; render(); });
}
function bind() {
  const m = BY[S.active], d = S.data[m.id], panel = $('#panel');
  const on = (s, f) => { const e = $(s, panel); if (e) e.onclick = f; };
  bindBase();
  on('#bAdd', () => { d.notApplicable = false; d.rows.push(blank(m)); d.page = Math.floor((d.rows.length - 1) / PAGE); render(); saveSoon(); const t = panel.querySelectorAll('tr[data-r]'); const l = t[t.length - 1]; l && (l.scrollIntoView({ block: 'center' }), l.querySelector('input,select')?.focus()); });
  on('#bPaste', () => pasteDialog(m));
  if (m.id === 'table_master' && window.IDS_TABLES) window.IDS_TABLES.bind(panel);
  on('#bUpload', () => window.IDS_UPLOAD.open(m.id));
  on('#bNA', () => {
    if (!OPTIONAL.has(m.id)) return;
    const next = !d.notApplicable;
    if (next && d.rows.some(r => isUsed(m, r.v)) && !confirm('Mark this page not applicable? Existing data will be kept in the draft but excluded from validation and Excel until you mark it applicable again.')) return;
    d.notApplicable = next; render(); renderSide(); saveSoon();
  });
  on('#bGoParent', () => go(m.link.to));
  on('#bPrev', () => step(-1)); on('#bSave', () => saveCurrentTable(m, false)); on('#bSaveNext', () => saveCurrentTable(m, true)); on('#bNext', () => { if (MODS.findIndex(x => x.id === m.id) === MODS.length - 1) generate(); else step(1); });
  panel.querySelectorAll('[data-pg]').forEach(b => b.onclick = () => { d.page = +b.dataset.pg; render(); window.scrollTo({ top: 0 }); });
  panel.querySelectorAll('[data-dup]').forEach(b => b.onclick = () => {
    const r = d.rows.find(x => x.id === b.dataset.dup); if (!r) return;
    if (rowsOf(m).length >= m.max) { toast(`This screen allows at most ${m.max} rows.`); return; }
    const c = blank(m); c.v = r.v.slice(); d.rows.splice(d.rows.indexOf(r) + 1, 0, c); d.notApplicable = false; d.page = Math.floor(d.rows.indexOf(c) / PAGE); UI.showAll[m.id] = true; render(); renderSide(); saveSoon();
    toast('Row copied. Change the code or name so it is not a duplicate.');
    const t = panel.querySelector(`tr[data-r="${c.id}"]`); if (t) { t.scrollIntoView({ block: 'center' }); const i = t.querySelector('input,select'); i && i.focus(); }
  });
  /* Enter = same column, next row (adds a new row after the last one) */
  panel.onkeydown = e => {
    if (e.key !== 'Enter' || e.shiftKey || e.ctrlKey || !e.target.matches || !e.target.matches('input[data-ci],select[data-ci]')) return;
    if (m.link || m.form) return; e.preventDefault();
    const tr = e.target.closest('tr[data-r]'), ci = e.target.dataset.ci; let nx = tr && tr.nextElementSibling; while (nx && !nx.matches('tr[data-r]')) nx = nx.nextElementSibling;
    if (nx) { const t = nx.querySelector(`[data-ci="${ci}"]`); t && t.focus(); return; }
    if (rowsOf(m).length >= m.max) return;
    d.rows.push(blank(m)); d.page = Math.floor((d.rows.length - 1) / PAGE); render(); saveSoon();
    const rs = panel.querySelectorAll('tr[data-r]'), l = rs[rs.length - 1], t = l && l.querySelector(`[data-ci="${ci}"]`); t && t.focus();
  };
  panel.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
    const r = d.rows.find(x => x.id === b.dataset.del);
    if (r && isUsed(m, r.v) && !confirm('Delete this row?')) return;
    d.rows = d.rows.filter(x => x !== r); render(); renderSide(); saveSoon();
  });
  panel.querySelectorAll('[data-ci]').forEach(inp => {
    const ci = +inp.dataset.ci, c = m.cols[ci], tr = inp.closest('tr'), rid = tr.dataset.r, msg = inp.parentElement.querySelector('.msg');
    const apply = ev => {
      const row = findRow(m, rid); if (!row) return;
      let v = inp.value;
      if ((c.k === 'list') && inp.tagName === 'INPUT') { const hit = optsOf(m, c, row).find(o => o.toLowerCase() === v.trim().toLowerCase()); if (hit) v = hit; }
      if (c.k === 'color') { inp.style.background = v || ''; inp.style.color = /^#(FF0000|0070C0|7030A0|00B050|996633|000000)$/i.test(v) ? '#fff' : ''; }
      row.v[ci] = v; if (d.notApplicable && ev && ev.type === 'input') { d.notApplicable = false; renderSide(); } refreshDerived(tr, row, m); saveSoon(); paintSoon();
    };
    inp.addEventListener('input', apply); inp.addEventListener('change', apply);
    inp.addEventListener('focus', () => { if (msg && !msg.classList.contains('e')) msg.textContent = c.hint || ''; });
    inp.addEventListener('blur', () => {
      const row = findRow(m, rid);
      if (row && (c.k === 'text' || c.k === 'combo' || c.k === 'list') && inp.tagName === 'INPUT') { const t = inp.value.trim(); if (t !== inp.value) { inp.value = t; row.v[ci] = t; } if (c.k === 'list') { const hit = optsOf(m, c, row).find(o => o.toLowerCase() === t.toLowerCase()); if (hit) { inp.value = hit; row.v[ci] = hit; } } }
      UI.touched.add(rid + ':' + ci); paint(); if (msg && !msg.classList.contains('e')) msg.textContent = '';
    });
  });
}

/* ---------- paste from Excel ---------- */
function pasteDialog(m) {
  const E = ent(m).filter(i => !hasDerived(m, m.cols[i]));
  openModal(`Paste from Excel: ${m.sheet}`, `<p class="note">Copy the cells in Excel (without the header row) and paste below. Columns must be in this order:</p><p><b>${E.map(i => esc(dynHdr(m, i))).join(' → ')}</b></p><textarea id="pasteBox" placeholder="Paste here"></textarea>`,
    [{ t: 'Cancel' }, { t: 'Add rows', primary: 1, f: () => {
      const lines = $('#pasteBox').value.replace(/\r/g, '').split('\n').filter(l => l.trim() !== '');
      if (!lines.length) return true;
      const d = S.data[m.id]; d.notApplicable = false; let added = 0;
      for (const ln of lines) {
        if (d.rows.filter(r => isUsed(m, r.v)).length + added >= m.max) { toast(`Stopped: maximum ${m.max} rows.`); break; }
        const cells = ln.split('\t'), r = blank(m);
        E.forEach((ci, k) => {
          const c = m.cols[ci]; let t = (cells[k] || '').trim().replace(/^"|"$/g, '');
          if (c.k === 'time') { const x = /^(\d{1,2})[:.](\d{2})/.exec(t); if (x) t = String(x[1]).padStart(2, '0') + ':' + x[2]; }
          else if (c.k === 'dec' || c.k === 'int') { t = t.replace(/,/g, ''); if (c.pct) t = t.replace('%', ''); }
          else if (c.k === 'date') t = toIsoDate(t);
          else if (c.k === 'color') t = normColor(t);
          else if (c.k === 'list') { const hit = optsOf(m, c, r).find(o => o.toLowerCase() === t.toLowerCase()); if (hit) t = hit; }
          r.v[ci] = t;
        });
        if (added === 0) d.rows = d.rows.filter(x => isUsed(m, x.v));
        d.rows.push(r); added++;
      }
      d.page = Math.floor((d.rows.length - 1) / PAGE); UI.showAll[m.id] = true; render(); renderSide(); saveSoon(); toast(`${added} row(s) added. Please review any red cells.`); return true;
    } }]);
}

/* ---------- modal / toast ---------- */
function openModal(title, body, btns, wide) {
  $('#mTitle').textContent = title; $('#mBody').innerHTML = body;
  const f = $('#mFoot'); f.innerHTML = '';
  btns.forEach(b => { const e = document.createElement('button'); e.type = 'button'; e.className = 'btn' + (b.primary ? ' primary' : ''); e.textContent = b.t; e.onclick = () => { if (!b.f || b.f() !== false) closeModal(); }; f.appendChild(e); });
  $('#modal .card').classList.toggle('wide', !!wide); $('#modal').hidden = false;
}
const closeModal = () => { $('#modal').hidden = true; };
let toastT; function toast(t) { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => e.hidden = true, 4500); }

/* ---------- validation report ---------- */
function showErrors(list) {
  const shown = list.slice(0, 60);
  let html = `<p class="note">Please fix these ${list.length} issue(s) first${list.length > shown.length ? ' (first ' + shown.length + ' shown)' : ''}. Nothing is wrong with your other modules; only this module is checked.</p><ul class="errlist">`;
  shown.forEach((e, i) => {
    const m = BY[e.mod];
    if (!e.row) { html += `<li><span class="t"><b>${esc(m.sheet)}</b>${esc(e.msg)}</span><button class="btn sm" data-go="${i}" type="button">Go</button></li>`; return; }
    const rows = m.link ? rowsOf(m) : S.data[m.id].rows, pos = rows.findIndex(r => r.id === e.row.id) + 1;
    html += `<li><span class="t"><b>${esc(m.sheet)}, row ${pos}: ${esc(dynHdr(m, e.ci))}</b>${esc(e.msg)}</span><button class="btn sm" data-go="${i}" type="button">Go</button></li>`;
  });
  html += `</ul>`;
  openModal('Some entries need attention', html, [{ t: 'Close' }]);
  $('#mBody').querySelectorAll('[data-go]').forEach(b => b.onclick = () => {
    const e = shown[+b.dataset.go], m = BY[e.mod]; UI.showAll[e.mod] = true; closeModal();
    if (!e.row) { go(e.mod); return; }
    const rows = m.link ? rowsOf(m) : S.data[m.id].rows, pos = rows.findIndex(r => r.id === e.row.id); go(e.mod, Math.floor(pos / PAGE), e.row.id);
  });
}

/* ---------- Excel generation ---------- */
const NS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const colNum = L => L.split('').reduce((a, ch) => a * 26 + ch.charCodeAt(0) - 64, 0);
function convert(c, v) {
  v = String(v == null ? '' : v).trim(); if (v === '') return null;
  switch (c.k) {
    case 'int': case 'dec': { let n = +v; if (c.pct) n = Number((n / 100).toFixed(6)); return c.gen ? { n, gen: true } : n; }
    case 'time': { const t = timeNum(v); return isNaN(t) ? null : Number((t / 1440).toFixed(10)); }
    case 'date': return validIso(v) ? { n: dateSerial(v), date: true } : null;
    case 'color': return /^#[0-9A-Fa-f]{6}$/.test(v) ? { fill: v.slice(1).toUpperCase() } : null;
    default: if (/^(0|[1-9]\d{0,14})$/.test(v) && (c.k === 'text' || c.k === 'combo' || c.k === 'list')) return Number(v); return v;
  }
}
function calcVal(m, c, o) {
  if (m.link) {
    const link = BY[m.link.to]; if (c.k !== 'formula') return null;
    const cc = m.link.calc && m.link.calc[c.c];
    if (cc) { const s = cc.map(L => String(o.parent.v[colIdx(link, L)] || '')).join(' '); return cc.length === 1 && /^\d{1,15}$/.test(s) ? Number(s) : s; }
    return String(o.parent.v[colIdx(link, 'B')] || '');
  }
  if (c.lk) return derived(m, c, o.v);
  return null;
}
function setFormulaCache(doc, ce, val) {
  let v = null; for (const x of ce.children) if (x.localName === 'v') v = x;
  if (!v) { v = doc.createElementNS(NS, 'v'); ce.appendChild(v); }
  v.textContent = String(val);
  if (typeof val === 'number') ce.removeAttribute('t'); else ce.setAttribute('t', 'str');
}
const getCell = (re, ref) => { for (const x of re.children) if (x.getAttribute('r') === ref) return x; return null; };
function makeStyles(xml) {
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  const cellXfs = doc.getElementsByTagNameNS(NS, 'cellXfs')[0], fills = doc.getElementsByTagNameNS(NS, 'fills')[0], cache = new Map();
  return {
    used: false,
    variant(base, o) {
      const b = +base || 0, key = b + '|' + (o.fmt || '') + '|' + (o.fill || ''); if (cache.has(key)) return cache.get(key);
      const baseXf = cellXfs.children[b]; if (!baseXf) return String(b);
      if (o.fmt === 14 && !o.fill && +baseXf.getAttribute('numFmtId') >= 14 && +baseXf.getAttribute('numFmtId') <= 22) { cache.set(key, String(b)); return String(b); }   // already a date format
      const xf = baseXf.cloneNode(true);
      if (o.fmt != null) { xf.setAttribute('numFmtId', String(o.fmt)); xf.setAttribute('applyNumberFormat', '1'); }
      if (o.fill) {
        const fill = doc.createElementNS(NS, 'fill'), pf = doc.createElementNS(NS, 'patternFill'), fg = doc.createElementNS(NS, 'fgColor'), bg = doc.createElementNS(NS, 'bgColor');
        pf.setAttribute('patternType', 'solid'); fg.setAttribute('rgb', 'FF' + o.fill); bg.setAttribute('indexed', '64'); pf.appendChild(fg); pf.appendChild(bg); fill.appendChild(pf); fills.appendChild(fill);
        fills.setAttribute('count', String(fills.children.length)); xf.setAttribute('fillId', String(fills.children.length - 1)); xf.setAttribute('applyFill', '1');
      }
      cellXfs.appendChild(xf); cellXfs.setAttribute('count', String(cellXfs.children.length)); const id = String(cellXfs.children.length - 1); cache.set(key, id); this.used = true; return id;
    },
    xml() { return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r\n' + new XMLSerializer().serializeToString(doc).replace(/^\s*<\?xml[^>]*\?>\s*/, ''); }
  };
}
function patchSheet(xml, m, rows, objs, sty) {
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  if (doc.getElementsByTagName('parsererror').length) throw new Error('Template sheet could not be read: ' + m.sheet);
  const sd = doc.getElementsByTagNameNS(NS, 'sheetData')[0];
  const rowEls = new Map(); for (const r of sd.children) rowEls.set(+r.getAttribute('r'), r);
  const E = ent(m);
  const getRow = (rn, create) => {
    let re = rowEls.get(rn); if (re || !create) return re;
    re = doc.createElementNS(NS, 'row'); re.setAttribute('r', rn);
    let after = null; for (const r of sd.children) { if (+r.getAttribute('r') > rn) { after = r; break; } }
    sd.insertBefore(re, after); rowEls.set(rn, re); return re;
  };
  const putCell = (re, ref, colL, val0) => {
    let ce = getCell(re, ref), val = val0, opt = null;
    if (val0 && typeof val0 === 'object') { opt = val0; val = val0.n != null ? val0.n : null; }
    if (!ce) {
      if (val == null && !opt) return false;
      ce = doc.createElementNS(NS, 'c'); ce.setAttribute('r', ref);
      let after = null; for (const x of re.children) { if (colNum(x.getAttribute('r').replace(/\d+/g, '')) > colNum(colL)) { after = x; break; } }
      re.insertBefore(ce, after);
    }
    while (ce.firstChild) ce.removeChild(ce.firstChild); ce.removeAttribute('t');
    if (opt && sty) ce.setAttribute('s', sty.variant(ce.getAttribute('s') || 0, opt.date ? { fmt: 14 } : opt.gen ? { fmt: 0 } : { fill: opt.fill }));
    if (val == null) return !!opt;
    if (typeof val === 'number') { const ve = doc.createElementNS(NS, 'v'); ve.textContent = String(val); ce.appendChild(ve); }
    else { ce.setAttribute('t', 'inlineStr'); const is = doc.createElementNS(NS, 'is'), t = doc.createElementNS(NS, 't'); t.setAttributeNS('http://www.w3.org/XML/1998/namespace', 'xml:space', 'preserve'); t.textContent = val; is.appendChild(t); ce.appendChild(is); }
    return true;
  };
  if (m.form) {                       // vertical key/value input table
    const vals = rows[0] || [];
    m.cols.forEach((c, ci) => { const re = getRow(c.r, vals[ci] != null); if (re) { putCell(re, c.c + c.r, c.c, vals[ci] == null ? null : vals[ci]); re.removeAttribute('spans'); } });
  } else {
    // clear the shipped sample values of the Property Specific Input Table only (example tables, formulas and formats stay)
    for (const [rn, re] of rowEls) {
      if (rn < m.start || rn >= m.start + m.max) continue;
      for (const c of m.cols) { if (c.k === 'formula') continue; const ce = getCell(re, c.c + rn); if (ce) { while (ce.firstChild) ce.removeChild(ce.firstChild); ce.removeAttribute('t'); } }
    }
    rows.forEach((vals, k) => {
      const rn = m.start + k, re = getRow(rn, true); let touched = false;
      E.forEach(ci => { const c = m.cols[ci]; if (putCell(re, c.c + rn, c.c, vals[ci])) touched = true; });
      if (touched) re.removeAttribute('spans');
      m.cols.forEach((c, ci) => {           // refresh cached results of the template's own formulas
        if (c.k !== 'formula') return; let ce = getCell(re, c.c + rn);
        const fml = m.link && m.link.fml && m.link.fml[c.c];
        if (fml && (!ce || !Array.from(ce.children).some(x => x.localName === 'f'))) {      // some shell templates leave gaps in the link formulas: write them so every row is complete
          if (!ce) { ce = doc.createElementNS(NS, 'c'); ce.setAttribute('r', c.c + rn); let after = null; for (const x of re.children) { if (colNum(x.getAttribute('r').replace(/\d+/g, '')) > colNum(c.c)) { after = x; break; } } re.insertBefore(ce, after); }
          while (ce.firstChild) ce.removeChild(ce.firstChild); ce.removeAttribute('t');
          const fe = doc.createElementNS(NS, 'f'); fe.textContent = fml.replace(/\{r\}/g, rn); ce.appendChild(fe); re.removeAttribute('spans');
        }
        if (!ce || !Array.from(ce.children).some(x => x.localName === 'f')) return;
        const cv = calcVal(m, c, objs[k]); if (cv != null) setFormulaCache(doc, ce, cv);
      });
    });
  }
  if (m.dyn) {                          // header cells holding formulas that pull the Tax Codes
    const hr = rowEls.get(m.hdr);
    if (hr) for (let ci = colIdx(m, m.dyn.first); ci <= colIdx(m, m.dyn.last); ci++) { const ce = getCell(hr, m.cols[ci].c + m.hdr); if (ce && Array.from(ce.children).some(x => x.localName === 'f')) setFormulaCache(doc, ce, dynHdr(m, ci)); }
  }
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r\n' + new XMLSerializer().serializeToString(doc).replace(/^\s*<\?xml[^>]*\?>\s*/, '');
}
async function buildWorkbook() {
  const zip = await JSZip.loadAsync(window.TEMPLATE_B64, { base64: true });
  const sty = makeStyles(await zip.file('xl/styles.xml').async('string'));
  let total = 0;
  for (const m of MODS) {
    const objs = rowsOf(m);
    const rows = objs.map(r => m.cols.map((c, i) => c.k === 'formula' ? null : convert(c, r.v[i])));
    total += rows.length;
    const path = 'xl/' + m.file, f = zip.file(path); if (!f) throw new Error('Template is missing ' + path);
    zip.file(path, patchSheet(await f.async('string'), m, rows, objs, sty), { createFolders: false });
  }
  if (sty.used) zip.file('xl/styles.xml', sty.xml(), { createFolders: false });
  const wf = zip.file('xl/workbook.xml'); let wx = await wf.async('string');
  wx = /<calcPr[^>]*\/>/.test(wx) ? wx.replace(/<calcPr([^>]*?)\s*\/>/, (a, b) => /fullCalcOnLoad/.test(b) ? a : `<calcPr${b} fullCalcOnLoad="1"/>`) : wx.replace('</workbook>', '<calcPr fullCalcOnLoad="1"/></workbook>');
  zip.file('xl/workbook.xml', wx, { createFolders: false });
  const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 }, mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  return { blob, total };
}
const fname = () => {
  const safe = x => String(x || '').trim().replace(/[^\w\- ]+/g, '').replace(/\s+/g, '_');
  return (safe(S.hotel) || 'Hotel') + (safe(S.propertyCode) ? '_' + safe(S.propertyCode) : '') + '_IDS_' + META.file + '_Module.xlsx';
};
let reviewApproved = false;
async function generate() {
  if (!S.hotel.trim()) { toast('Hotel name is missing. Please log in again from the dashboard.'); return; }
  const errs = validateAll(); updatePills(); MODS.forEach(m => UI.showAll[m.id] = true); paint();
  if (errs.length) { showErrors(errs); return; }
  if (!reviewApproved) {
    const ref = 'IDSN-' + SUITE.toUpperCase() + '-' + Date.now().toString(36).toUpperCase();
    const empty = MODS.filter(m => !rowsOf(m).length);
    const summary = MODS.map(m => `<li>${m.n}. ${esc(m.sheet)} — ${S.data[m.id].notApplicable ? 'Not applicable' : rowsOf(m).length ? (m.form ? 'details entered' : rowsOf(m).length + ' row(s)') : 'Skipped / no data'}</li>`).join('');
    openModal('Review & generate', `<p>Review the status of all ${MODS.length} ${esc(META.nice)} screens before generating the Excel file.</p><p><b>Reference number:</b> ${ref}</p><p><b>${empty.length} screen(s)</b> contain no data (allowed only for "If applicable" screens). Confirm these omissions are intentional.</p><ul class="review-list">${summary}</ul>`,
      [{ t: 'Go back' }, { t: 'Confirm & generate Excel', primary: 1, f: () => { window.__reviewRef = ref; reviewApproved = true; closeModal(); generate(); return false; } }]);
    return;
  }
  reviewApproved = false;
  const btn = $('#btnGen'); btn.disabled = true; const old = btn.textContent; btn.textContent = 'Preparing…';
  try {
    await new Promise(r => setTimeout(r, 30));
    const { blob, total } = await buildWorkbook();
    if (!total) { toast('There is no data yet. Fill at least one screen.'); return; }
    window.__lastBlob = blob; window.__lastName = fname();
    const file = new File([blob], fname(), { type: blob.type });
    const body = `<p><b>${esc(fname())}</b> is ready (${total.toLocaleString()} data rows across ${esc(META.nice)} screens).</p><p><b>Review reference:</b> ${esc(window.__reviewRef || 'Not assigned')}</p><p class="note">Use <b>Share</b> on a phone to send it by email or WhatsApp with the file attached. On a computer, Email / WhatsApp download the file and open the app; just attach the file there.</p>`;
    const dl = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fname(); document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); };
    const subj = `IDS ${META.nice} data - ${S.hotel.trim()}`, text = `Hello, please find the IDS ${META.nice} module data for ${S.hotel.trim()} attached (${fname()}).`;
    const canShare = !!(navigator.canShare && navigator.canShare({ files: [file] }));
    const fallback = kind => { dl(); setTimeout(() => { if (kind === 'mail') location.href = `mailto:${encodeURIComponent(SEND_TO_EMAIL)}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(text + '\n\n(Please attach the downloaded Excel file.)')}`; else window.open(`https://wa.me/${SEND_TO_WA.replace(/\D/g, '')}?text=${encodeURIComponent(text + ' (Attach the downloaded Excel file.)')}`, '_blank'); }, 700); toast('File downloaded. Attach it in the window that opens.'); };
    const btns = [{ t: 'Close' }];
    if (canShare) btns.push({ t: 'Share (Email / WhatsApp)', primary: 1, f: () => { navigator.share({ files: [file], title: subj, text }).catch(err => { if (err && err.name === 'AbortError') return; dl(); toast('Sharing is not available here, so the file was downloaded instead.'); }); return false; } });
    btns.push({ t: 'Email', f: () => { fallback('mail'); return false; } }, { t: 'WhatsApp', f: () => { fallback('wa'); return false; } }, { t: 'Download', primary: canShare ? 0 : 1, f: () => { dl(); return false; } });
    openModal('Your Excel file is ready', body, btns);
  } catch (e) { console.error(e); openModal('Could not create the file', `<p>${esc(e.message || e)}</p>`, [{ t: 'Close' }]); }
  finally { btn.disabled = false; btn.textContent = old; }
}
function showProgress() {
  validateAll();
  const done = MODS.filter(m => modOk(m) && (rowsOf(m).length || OPTIONAL.has(m.id))).length;
  const list = MODS.map(m => { const n = rowsOf(m).length, ok = modOk(m) && (n || OPTIONAL.has(m.id)); const st = S.data[m.id].notApplicable ? 'Not applicable' : !modOk(m) ? (UI.modErr[m.id] ? 'Mandatory — not started' : (UI.errCount[m.id] + ' issue(s)')) : n ? 'Complete' : OPTIONAL.has(m.id) ? 'Blank (allowed)' : 'Not started';
    return `<li><button class="btn sm" data-resume="${m.id}" type="button">${m.n}. ${esc(m.sheet)}</button> <span class="${ok ? 'chip ok' : 'chip miss'}">${st}</span></li>`; }).join('');
  openModal('Progress overview — choose where to start', `<p class="note">${done} of ${MODS.length} screens are complete or may be left blank.</p><div class="progress-summary"><b>${done} / ${MODS.length} screens complete</b><div class="progress-track"><span style="width:${Math.round(done / MODS.length * 100)}%"></span></div></div><ul class="progress-list">${list}</ul>`, [{ t: 'Close' }]);
  $('#mBody').querySelectorAll('[data-resume]').forEach(b => b.onclick = () => { closeModal(); go(b.dataset.resume); });
}
function saveDraftFile() {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(snapshot())], { type: 'application/json' }));
  a.download = fname().replace('.xlsx', '_draft.json'); document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 3000);
}

/* ---------- init ---------- */
function loadIdentity() {
  let ok = false; try { ok = sessionStorage.getItem(AUTH_KEY) === '1'; const id = JSON.parse(localStorage.getItem(ID_KEY) || 'null'); if (id && id.hotel) { S.hotel = id.hotel; S.propertyCode = id.code || ''; } } catch (e) { }
  return ok && !!S.hotel;
}
function init() {
  if (!loadIdentity()) { document.body.innerHTML = `<div style="max-width:420px;margin:15vh auto;padding:24px;text-align:center;font:15px system-ui"><h2>Please log in</h2><p>Open the Fortune Next dashboard and log in first.</p><p><a href="../index.html" target="_top">Go to the dashboard</a></p></div>`; return; }
  initState();
  try { const raw = localStorage.getItem(KEY); if (raw) restore(JSON.parse(raw)); } catch (e) { }
  loadIdentity();
  $('#hotel').value = S.hotel; $('#propertyCode').textContent = S.propertyCode ? `Property code: ${S.propertyCode}` : 'Property code not set';
  $('#btnGen').onclick = generate;
  $('#btnCheck').onclick = () => { const errs = validateAll(); MODS.forEach(m => UI.showAll[m.id] = true); paint(); updatePills(); if (errs.length) showErrors(errs); else toast('All good. No errors found.'); };
  const menu = $('#menu');
  $('#btnMore').onclick = e => { e.stopPropagation(); menu.hidden = !menu.hidden; };
  document.addEventListener('click', () => menu.hidden = true);
  $('#btnProgress').onclick = showProgress; $('#btnProgressTop').onclick = showProgress;
  /* Suite top row: the dashboard asks (postMessage works with file:// too) and only then is this header hidden; standalone keeps its own buttons. */
  if (window.parent !== window) {
    const PRESS = new Set(['btnProgressTop', 'btnCheck', 'btnGen', 'btnProgress', 'btnClearPage', 'btnSaveDraft', 'btnLoadDraft', 'btnResetAll']);
    let lastHello = 0;
    window.addEventListener('message', e => {
      const d = e.data; if (e.source !== window.parent || !d || d.ids !== 'suite') return;
      if (d.t === 'hello') { lastHello = Date.now(); document.body.classList.add('ptop'); }
      else if (d.t === 'press' && PRESS.has(d.id)) { const b = document.getElementById(d.id); if (b) b.click(); }
    });
    setInterval(() => {
      if (Date.now() - lastHello > 2500) document.body.classList.remove('ptop');
      try { const g = $('#btnGen'), st = $('#saveStatus'); window.parent.postMessage({ ids: 'suite', t: 'state', gen: g ? g.textContent : '', dis: !!(g && g.disabled), stat: st ? st.textContent.trim() : '' }, '*'); } catch (e) { }
    }, 300);
  }
  $('#btnClearPage').onclick = () => {
    const m = BY[S.active], d = S.data[m.id];
    if (!confirm(`Delete all data entered on "${m.sheet}"? Other screens are not affected.`)) return;
    if (m.link) d.map = {}; else d.rows = m.form ? [blank(m)] : []; d.map = {}; d.page = 0; UI.touched.clear(); render(); renderSide(); saveSoon();
  };
  $('#btnSaveDraft').onclick = saveDraftFile;
  $('#btnLoadDraft').onclick = () => $('#fileDraft').click();
  $('#fileDraft').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(t => { const o = JSON.parse(t); if (o.app !== 'ids-' + SUITE) throw 0; initState(); restore(o); S.hotel = S.hotel || ''; loadIdentity(); UI.touched.clear(); go(S.active); save(); toast('Draft loaded.'); }).catch(() => toast('That file is not a valid ' + META.nice + ' draft.'));
    e.target.value = '';
  };
  $('#btnResetAll').onclick = () => { if (!confirm(`Delete everything you entered in ${META.nice}? Other modules are not affected.`)) return; initState(); loadIdentity(); UI.touched.clear(); UI.showAll = {}; UI.errCount = {}; save(); go(MODS[0].id); };
  $('#mSel').onchange = e => go(e.target.value);
  $('#mPrev').onclick = () => step(-1); $('#mNext').onclick = () => step(1);
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  document.addEventListener('mousedown', e => { if (e.target.closest && e.target.closest('#panel .bar button, #panel #bPrev, #panel #bNext, #panel #bAdd, #panel #bNA, #panel #bUpload')) e.preventDefault(); });
  validateAll(); renderSide(); render();
}
window.__ids = { S, MODS, BY, validateAll, validateModule, buildWorkbook, rowsOf, go, UI, generate, META };
window.__idsApi = { toIsoDate, normColor, pruneBlank, PAGE, hasDerived, MODS, BY, S, UI, ent, optsOf, cellMsg, rowRules, rowsOf, isUsed, colIdx, esc, openModal, closeModal, toast, go, valsOf, nid, blank, saveSoon, render, renderSide, validateAll, validateModule, dynHdr, timeNum, convert, KEY, save };
/* FN server bridge (shared by every module). Lets the Fortune Next dashboard read this module's CHECKED rows and load rows back,
   through postMessage (works from file:// too). Does nothing when the module runs on its own. Draft auto-save is not changed. */
(function () {
  if (window.parent === window) return;
  const dh = typeof dynHdr === 'function' ? dynHdr : null;
  const str = v => String(v == null ? '' : v).trim();
  function exportAll() {
    const out = {};
    MODS.forEach(m => {
      const d = S.data[m.id];
      if (d && d.notApplicable) { out[m.id] = { rows: [], bad: 0, na: true }; return; }
      const r = validateModule(m.id), bad = new Set(); r.map.forEach((_, k) => bad.add(k.split(':')[0]));
      const rows = []; let nb = 0;
      rowsOf(m).forEach(row => {
        if (!isUsed(m, row.v)) return;
        if (bad.has(row.id)) { nb++; return; }
        const o = {}; ent(m).forEach(ci => { o[ci] = str(row.v[ci]); });
        if (row.parent) { const p = BY[m.link.to], po = {}; ent(p).forEach(ci => { po[ci] = str(row.parent.v[ci]); }); o['@p'] = po; }
        if (m.dyn && dh) { const dy = {}; for (let ci = colIdx(m, m.dyn.first); ci <= colIdx(m, m.dyn.last); ci++) { const h = dh(m, ci), v = str(row.v[ci]); if (h && v !== '') dy[h] = v; } o['@dyn'] = dy; }
        rows.push(o);
      });
      out[m.id] = { rows, bad: nb };
    });
    return out;
  }
  function importAll(data, ident) {
    const cnt = {}, cell = (m, o) => m.cols.map((c, ci) => (o[ci] == null ? '' : String(o[ci])));
    MODS.forEach(m => {
      const src = data[m.id]; if (!src || !src.rows || !src.rows.length || m.link) return;
      S.data[m.id].rows = src.rows.map(o => {
        const v = cell(m, o);
        if (m.dyn && dh && o['@dyn']) for (let ci = colIdx(m, m.dyn.first); ci <= colIdx(m, m.dyn.last); ci++) { const h = dh(m, ci); if (h && o['@dyn'][h] != null) v[ci] = String(o['@dyn'][h]); }
        return { id: nid(), v };
      });
      S.data[m.id].map = {}; S.data[m.id].page = 0; S.data[m.id].notApplicable = false; cnt[m.id] = src.rows.length;
    });
    ident = ident || {};      // Property Code / Property Name are not stored in the Property Details table: they come from the login
    const pd = BY.property_details;
    if (pd && cnt.property_details) S.data.property_details.rows.forEach(r => pd.cols.forEach((c, ci) => { if (!str(r.v[ci]) && c.h === 'Property Code' && ident.code) r.v[ci] = ident.code; if (!str(r.v[ci]) && c.h === 'Property Name' && ident.hotel) r.v[ci] = ident.hotel; }));
    MODS.forEach(m => {      // linked sheets: attach each row to its parent row by the parent's key values
      const src = data[m.id]; if (!m.link || !src || !src.rows || !src.rows.length) return;
      const p = BY[m.link.to], d = S.data[m.id]; d.map = {}; let n = 0;
      src.rows.forEach(o => {
        const pk = o['@p'] || {}, pr = S.data[p.id].rows.find(r => Object.keys(pk).every(L => str(r.v[+L]) === str(pk[L])));
        if (pr) { d.map[pr.id] = cell(m, o); n++; }
      });
      d.page = 0; d.notApplicable = false; cnt[m.id] = n;
    });
    if (typeof validateAll === 'function') validateAll();
    renderSide(); render(); saveSoon();
    return cnt;
  }
  window.__fnBridge = { exportAll, importAll };
  window.addEventListener('message', e => {
    const d = e.data; if (e.source !== window.parent || !d || d.ids !== 'suite') return;
    if (d.t === 'srv-export') { let data = null, err = ''; try { data = exportAll(); } catch (x) { err = String(x && x.message || x); } window.parent.postMessage({ ids: 'suite', t: 'srv-export-r', rid: d.rid, data, err }, '*'); }
    else if (d.t === 'srv-import') { let cnt = null, err = ''; try { cnt = importAll(d.data || {}, d.ident); } catch (x) { err = String(x && x.message || x); } window.parent.postMessage({ ids: 'suite', t: 'srv-import-r', rid: d.rid, cnt, err }, '*'); }
  });
})();
init();
})();
