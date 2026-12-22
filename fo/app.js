(function () {
'use strict';
const CFG = window.IDS_CONFIG, MODS = CFG.modules, BY = {};
MODS.forEach(m => BY[m.id] = m);
// Set these to your IDS contact. Leave empty to let the customer choose the recipient.
const SEND_TO_EMAIL = '', SEND_TO_WA = '';
const KEY = 'ids_fo_draft_v1', PAGE = 20;
// Optional modules (22, 23, 25, 26, 27, 28): may be left completely blank. Validation of any data entered is unchanged.
const OPTIONAL = new Set(['guest_trace', 'guest_preferences', 'reservations_1', 'reservations_2', 'guest_history_1', 'guest_history_2',
  'connecting_opposite_rooms', 'flight_master', 'vehicle_definition']);   // add-on: modules 6, 14, 21 are also optional
// Add-on: Company Types (9) and Reservation Mode (13) stay in the template/database only; they are not shown in the module list.
const HIDDEN = new Set(['company_types', 'reservation_mode']);
const visibleMods = MODS.filter(m => !HIDDEN.has(m.id));
const stepNum = m => visibleMods.findIndex(x => x.id === m.id) + 1;
// Short labels are used only in navigation; preserve full IDS page and Excel names.
const SIDE_LABELS = { plan_rate_master: 'Plan Rates', room_rate_master: 'Room Rates', connecting_opposite_rooms: 'Connecting Rooms', room_wise_features: 'Features by Room', flight_master: 'Flights', billing_instructions: 'Billing', outlet_settlements: 'Settlements', paid_out_reasons: 'Paid Out', vehicle_definition: 'Vehicles', guest_preferences: 'Preferences' };
// Add-on: short explanatory text shown at the top of a module (wording taken from the requirement brief).
const INFO = {
  guest_status: 'Guest Status descriptions are shown to Front Office users in Bookings and Guest Profile. Examples: VIP, VVIP, Single Lady.',
  billing_instructions: 'Example: "Room to Company, Food Extra Direct."',
  pay_modes: 'Pay Mode descriptions, for example: Cash, CRD (Credit Card), Bank Transfer, BTC.',
  paid_out_reasons: 'Paid Out Reasons record why money is returned to a guest during settlement, for example refunding an advance payment.',
  block_reasons: 'Block Reason descriptions explain to Front Office users why a room is blocked.',
  vehicle_definition: 'Defines the vehicles available for guest pickup/drop and for reservation transportation.',
  guest_trace: 'Guest Trace records guest-specific special arrangements requested during reservation or check-in.',
  revenue_codes: 'Revenue Codes are not limited to Room revenue and Outlets. You can add codes for other revenue such as Travel Desk, Miscellaneous and Pool Charges.'
};
const HINT_OVR = { 'room_master.T': 'Default Max Pax: filled from the Room Type\'s Maximum Pax when you choose the room type. You can change it.' };
const $ = (s, r) => (r || document).querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let uidN = 1; const nid = () => 'r' + (uidN++);

const S = { hotel: '', propertyCode: '', data: {}, active: MODS[0].id };
const UI = { touched: new Set(), showAll: {}, errs: {}, errCount: {}, showMoreCols: {} };
const COLUMN_TOGGLE_IDS = new Set(['room_types','room_rate_master','outlet_settlements','company_profile','reservations_1','guest_history_1']);
let dbDirty = false;
const dirtyScreens = new Set();
const screenChangeVersions = new Map();

/* ---------- state ---------- */
function blank(m) { return { id: nid(), v: m.cols.map(() => '') }; }
function initState() {
  MODS.forEach(m => { S.data[m.id] = { rows: m.init.map(v => ({ id: nid(), v: v.slice() })), map: {}, page: 0, notApplicable: false }; });
}
function setSaveStatus(text, saved) {
  const status = $('#saveStatus');
  if (!status) return;
  status.textContent = text;
  status.classList.toggle('saving', !saved);
  status.classList.remove('save-error');
}
function markUnsaved(text) {
  dbDirty = true;
  setSaveStatus(text || 'Unsaved changes — use Server → Save to Database.', false);
}
function markDatabaseSaved() {
  dbDirty = false;
  dirtyScreens.clear();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw && JSON.parse(raw).propertyCode === S.propertyCode) localStorage.removeItem(KEY);
  } catch (e) {
    toast('Database save succeeded, but an old browser draft could not be cleared.');
  }
  setSaveStatus('Saved to database', true);
}
function markScreenChanged(screenId) {
  if (!BY[screenId]) return;
  dirtyScreens.add(screenId);
  screenChangeVersions.set(screenId, (screenChangeVersions.get(screenId) || 0) + 1);
}
function markVisibleScreensChanged() {
  visibleMods.forEach(m => markScreenChanged(m.id));
}
function markDraftScreensChanged() {
  visibleMods.forEach(m => {
    const d = S.data[m.id];
    const hasData = d.notApplicable || (m.link
      ? Object.values(d.map || {}).some(values => Array.isArray(values) && isUsed(m, values))
      : d.rows.some(row => isUsed(m, row.v)));
    if (hasData) markScreenChanged(m.id);
  });
}
function save() {
  markVisibleScreensChanged();
  markUnsaved();
}
const saveSoon = () => {
  markScreenChanged(S.active);
  markUnsaved();
};
function restore(o) {
  let didMigrate = false;
  S.hotel = o.hotel || ''; S.propertyCode = o.propertyCode || '';
  MODS.forEach(m => {
    const d = o.data && o.data[m.id]; if (!d) return;
    S.data[m.id] = { rows: (d.rows || []).map(r => ({ id: r.id || nid(), v: m.cols.map((_, i) => (r.v[i] == null ? '' : String(r.v[i]))) })), map: d.map || {}, page: 0, notApplicable: !!d.notApplicable };
  });

  // One-time, safe migration for the old Outlet Settlements sample rows.
  // Remove them only when the saved rows exactly match all five shipped examples;
  // if a customer has edited or added any data, preserve it.
  const outlet = S.data.outlet_settlements;
  const oldOutletExamples = [
    ['Front Office','Yes','Yes','Yes','Yes','Yes','Yes','Yes','Yes','Yes','No','No','Yes'],
    ['In Room Dining','Yes','Yes','Yes','Yes','Yes','Yes','No','No','No','No','No','Yes'],
    ['Banquets','Yes','Yes','Yes','Yes','No','Yes','No','Yes','No','No','No','No'],
    ['Mini Bar','Yes','Yes','Yes','Yes','No','Yes','No','No','No','No','No','Yes'],
    ['Laundry','Yes','Yes','Yes','Yes','No','Yes','No','No','No','No','No','Yes']
  ];
  if (outlet && outlet.rows.length === oldOutletExamples.length &&
      outlet.rows.every((row, i) => oldOutletExamples[i].every((value, ci) => String(row.v[ci] || '') === value))) {
    outlet.rows = [];
    didMigrate = true;
  }
  let mx = 0;
  const bump = id => { const n = parseInt(String(id).slice(1), 10); if (n > mx) mx = n; };
  MODS.forEach(m => { S.data[m.id].rows.forEach(r => bump(r.id)); Object.keys(S.data[m.id].map).forEach(bump); });
  uidN = mx + 1;
  if (didMigrate) save();
}

/* ---------- helpers ---------- */
const ent = m => m.cols.map((c, i) => i).filter(i => m.cols[i].k !== 'formula');
const ent0 = (m, formulas) => m.cols.map((c, i) => i).filter(i => (m.cols[i].k === 'formula') === !!formulas);
const isUsed = (m, v) => ent(m).some(i => String(v[i] || '').trim() !== '');
function usedParentRows(m) { return S.data[m.id].rows.filter(r => isUsed(m, r.v)); }
function rowsOf(m) {            // [{id, v, parent?}] rows that belong in the output
  if (S.data[m.id] && S.data[m.id].notApplicable) return [];
  if (m.link) {
    const p = BY[m.link.to], d = S.data[m.id];
    return usedParentRows(p).map(pr => ({ id: pr.id, parent: pr, v: d.map[pr.id] || (d.map[pr.id] = m.cols.map(() => '')) }));
  }
  return S.data[m.id].rows.filter(r => isUsed(m, r.v));
}
const colIdx = (m, L) => m.cols.findIndex(c => c.c === L);
let oc = null;
function valsOf(modId, L) {
  const k = modId + L; if (oc && oc.has(k)) return oc.get(k);
  const m = BY[modId], i = colIdx(m, L);
  const r = rowsOf(m).map(r => String(r.v[i] || '').trim()).filter(Boolean);
  if (oc) oc.set(k, r); return r;
}
function optsOf(m, c) {
  if (c.opts) return c.opts;
  if (c.ref) return valsOf(c.ref[0], c.ref[1]);
  return c.sug || [];
}
function dyn(m, ci) {  // dynamic header for Room Wise Features
  if (m.id === 'room_wise_features' && ci >= 2) {
    const f = S.data.room_features.rows[ci - 2]; return f ? String(f.v[0] || '').trim() : '';
  }
  return m.cols[ci].h || m.cols[ci].c;
}
function visibleCols(m) {
  return m.cols.map((c, i) => i).filter(i => {
    const c = m.cols[i];
    if (m.link && (c.k === 'formula')) return false;
    if (m.id === 'room_wise_features' && i >= 2 && !dyn(m, i)) return false;
    return true;
  });
}
function derived(m, c, v) {
  if (m.id === 'connecting_opposite_rooms' && (c.c === 'P' || c.c === 'R')) {
    const room = String(v[colIdx(m, c.c === 'P' ? 'O' : 'Q')] || '').trim(); if (!room) return '';
    const rm = BY.room_master; const r = S.data.room_master.rows.find(x => String(x.v[0]).trim() === room);
    return r ? r.v[1] : '';
  }
  if (m.id === 'reservations_1' && c.c === 'E') {
    const code = String(v[colIdx(m, 'D')] || '').trim(); if (!code) return '';
    const r = S.data.room_types.rows.find(x => String(x.v[0]).trim() === code); return r ? r.v[2] : '';
  }
  return '';
}
const hasDerived = (m, c) => c.k === 'formula' && !m.link;

/* ---------- dates / numbers ---------- */
const pad = n => String(n).padStart(2, '0');
function isoToSerial(s) { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s); if (!m) return NaN; const t = Date.UTC(+m[1], +m[2] - 1, +m[3]); const d = new Date(t); if (d.getUTCMonth() !== +m[2] - 1) return NaN; return Math.round(t / 864e5) + 25569; }
function serialToDMY(n) { const d = new Date((n - 25569) * 864e5); return pad(d.getUTCDate()) + '-' + pad(d.getUTCMonth() + 1) + '-' + d.getUTCFullYear(); }
function looseDate(t) {
  t = String(t).trim(); if (!t) return '';
  let m;
  if ((m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t))) return m[1] + '-' + pad(m[2]) + '-' + pad(m[3]);
  if ((m = /^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/.exec(t))) return m[3] + '-' + pad(m[2]) + '-' + pad(m[1]);
  if (/^\d{5}$/.test(t) && +t > 20000 && +t < 80000) { const d = new Date((+t - 25569) * 864e5); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
  if (/[a-z]/i.test(t)) { const d = new Date(t + ' UTC'); if (!isNaN(d)) return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
  return t;
}
function looseTime(t) {
  t = String(t).trim(); let m;
  if ((m = /^(\d{1,2})[:.](\d{2})/.exec(t))) return pad(m[1]) + ':' + m[2];
  if ((m = /^(\d{1,2})$/.exec(t))) return pad(m[1]) + ':00';
  return t;
}
const timeNum = s => { const m = /^(\d{2}):(\d{2})$/.exec(s); return m ? Number((+m[1] + (+m[2]) / 100).toFixed(2)) : NaN; };

/* ---------- validation ---------- */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function cellMsg(m, c, v0, ci) {
  const v = String(v0 == null ? '' : v0).trim(); if (v === '') return '';
  const lab = c.h || c.c;
  if (c.k === 'text' || c.k === 'combo') {
    if (c.min != null && c.min === c.max && v.length !== c.min) return `Must be exactly ${c.min} characters (now ${v.length}).`;
    if (c.min != null && v.length < c.min) return `At least ${c.min} characters needed.`;
    if (c.max != null && v.length > c.max) return `Maximum ${c.max} characters (now ${v.length}).`;
    if (c.email && !EMAIL.test(v)) return 'Enter a valid email address.';
  } else if (c.k === 'int' || c.k === 'dec') {
    if (!(c.k === 'int' ? /^-?\d+$/ : /^-?\d+(\.\d+)?$/).test(v)) return c.k === 'int' ? 'Enter a whole number.' : 'Enter a number (e.g. 1500 or 1500.50).';
    const n = +v;
    if (c.min != null && n < c.min) return `Must be ${c.min} or more.`;
    if (c.max != null && n > c.max) return `Must be ${c.max} or less.`;
  } else if (c.k === 'date') {
    const s = isoToSerial(v); if (isNaN(s)) return 'Enter a valid date.';
    if (c.min != null && s < c.min) return `Date must be on or after ${serialToDMY(c.min)}.`;
  } else if (c.k === 'time') {
    if (isNaN(timeNum(v))) return 'Enter a valid time.';
  } else if (c.k === 'list') {
    const o = optsOf(m, c);
    if (!o.length) return c.ref ? `Nothing to choose from yet. Fill "${BY[c.ref[0]].sheet}" first.` : 'No options available.';
    if (!o.some(x => x === v)) return 'Select a value from the list.';
  } else if (c.k === 'check') {
    if (v !== 'Yes') return 'Tick or leave blank.';
  }
  return '';
}
/* IDS licence (set by IDS in the Fortune Next dashboard): number of rooms this property has bought. Absent when Front Office runs on its own. */
function licRooms() { try { const o = JSON.parse(localStorage.getItem('ids_suite_license') || 'null'), n = o && +o.fo; return Number.isInteger(n) && n > 0 ? n : 0; } catch (e) { return 0; } }
function licUsage() {
  const rm = BY.room_master, rt = BY.room_types, hc = colIdx(rt, 'H');
  return { rooms: rowsOf(rm).filter(r => isUsed(rm, r.v)).length, types: rowsOf(rt).reduce((a, r) => { const x = String(r.v[hc] || '').trim(); return a + (/^\d+$/.test(x) ? +x : 0); }, 0) };
}
function licBanner(id) {
  const lim = licRooms(); if (!lim || (id !== 'room_master' && id !== 'room_types')) return '';
  const u = licUsage(), n = id === 'room_master' ? u.rooms : u.types, over = n > lim;
  return `<div class="info ${over ? 'na-banner' : ''}" id="licBanner"><b>Licensed rooms: ${lim}</b> · ${id === 'room_master' ? 'rooms in Room Master' : 'rooms added up in Room Types'}: ${n}${over ? ` — <b>License count is exceeding</b> by ${n - lim}. Remove the extra rooms or ask IDS to increase the licence.` : ` (${lim - n} left)`}</div>`;
}
let licWarned = '';
function licWarn() {
  const lim = licRooms(); if (!lim) { licWarned = ''; return; }
  const u = licUsage(), key = u.rooms + '/' + u.types + '/' + lim;
  if ((u.rooms > lim || u.types > lim) && key !== licWarned) { licWarned = key; toast(`License count is exceeding: this property is licensed for ${lim} rooms (Room Master has ${u.rooms}, Room Types add up to ${u.types}).`); } else if (u.rooms <= lim && u.types <= lim) licWarned = '';
}
function validateModule(id) { oc = new Map(); try { return validateModule0(id); } finally { oc = null; } }
function validateModule0(id) {
  const m = BY[id], out = [], errs = new Map(), push = (row, ci, msg) => { const k = row.id + ':' + ci; if (!errs.has(k)) { errs.set(k, msg); out.push({ mod: id, row, ci, msg }); } };
  if (S.data[id] && S.data[id].notApplicable) return { list: out, map: errs };
  const rows = rowsOf(m), E = ent(m);
  rows.forEach((row, ri) => {
    const v = row.v;
    const used = isUsed(m, v);
    E.forEach(ci => {
      const c = m.cols[ci], val = String(v[ci] || '').trim();
      if (val === '') { if (used && c.req) push(row, ci, 'Mandatory.'); return; }
      const msg = cellMsg(m, c, val, ci); if (msg) push(row, ci, msg);
    });
    rowRules(m, row, ri, push);
  });
  // duplicates
  (m.uniq || []).forEach(u => {
    const cs = (Array.isArray(u) ? u : [u]).map(L => colIdx(m, L)), seen = new Map();
    rows.forEach(row => {
      const key = cs.map(i => String(row.v[i] || '').trim().toLowerCase()).join('|');
      if (!key.replace(/\|/g, '')) return;
      if (seen.has(key)) { const lab = cs.map(i => m.cols[i].h || m.cols[i].c).join(' + '); push(row, cs[0], `Duplicate ${lab}. It is already used in an earlier row.`); }
      else seen.set(key, 1);
    });
  });
  return { list: out, map: errs };
}
function rowRules(m, row, ri, push) {
  const v = row.v, g = L => String(v[colIdx(m, L)] || '').trim();
  const dateOK = L => !isNaN(isoToSerial(g(L)));
  if (m.id === 'reservations_1') {
    if (g('G') && g('I') && dateOK('G') && dateOK('I') && isoToSerial(g('I')) < isoToSerial(g('G'))) push(row, colIdx(m, 'I'), 'Departure date cannot be before arrival date.');
    if (g('F') && g('G') && dateOK('F') && dateOK('G') && isoToSerial(g('G')) < isoToSerial(g('F'))) push(row, colIdx(m, 'F'), 'Reservation date cannot be after arrival date.');
    if (['L', 'M', 'N', 'O'].every(L => !(+g(L) > 0))) push(row, colIdx(m, 'L'), 'Enter rooms booked in at least one of Single / Double / Triple / Quad.');
    {   // add-on: Main Pax must equal the pax of the booked rooms (Single 1, Double 2, Triple 3, Quad 4 per room) plus Extra Pax
      const per = [['L', 'Single', 1], ['M', 'Double', 2], ['N', 'Triple', 3], ['O', 'Quad', 4]], parts = per.filter(p => +g(p[0]) > 0);
      const roomPax = parts.reduce((a, p) => a + (+g(p[0])) * p[2], 0), extra = +g('Q') || 0, total = roomPax + extra;
      if (/^\d+$/.test(g('P')) && roomPax > 0 && +g('P') !== total)
        push(row, colIdx(m, 'P'), `Main Pax (${g('P')}) does not match the total pax for the booked rooms (${total}): ${parts.map(p => g(p[0]) + ' ' + p[1] + ' x ' + p[2]).join(' + ')} = ${roomPax}${extra ? ' + ' + extra + ' Extra Pax' : ''}.`);
    }
  }
  if (m.id === 'room_rate_master' && g('G') && g('H') && dateOK('G') && dateOK('H') && isoToSerial(g('H')) < isoToSerial(g('G'))) push(row, colIdx(m, 'H'), '"Applicable To" cannot be before "Applicable From".');
  if (m.id === 'guest_history_2' && g('F') && g('G') && dateOK('F') && dateOK('G') && isoToSerial(g('G')) < isoToSerial(g('F'))) push(row, colIdx(m, 'G'), 'Departure date cannot be before arrival date.');
  if (m.id === 'connecting_opposite_rooms') {
    const rooms = (oc && oc.get('set:rooms')) || new Set(valsOf('room_master', 'P')); if (oc) oc.set('set:rooms', rooms);
    ['O', 'Q'].forEach(L => { if (g(L) && !rooms.has(g(L))) push(row, colIdx(m, L), rooms.size ? `Room ${g(L)} is not in Room Master.` : 'Fill "Room Master" first.'); });
    if (g('O') && g('O') === g('Q')) push(row, colIdx(m, 'Q'), 'From Room and To Room cannot be the same.');
  }
  if (m.id === 'room_master') { /* type & floor lists already checked */ }
}
function validateAll() {
  const all = [];
  MODS.forEach(m => { const r = validateModule(m.id); UI.errs[m.id] = r.map; UI.errCount[m.id] = r.list.length; all.push(...r.list); });
  // Cross-check each configured room type against the actual Room Master count.
  const rt = BY.room_types, rm = BY.room_master, rmRows = rowsOf(rm);
  if (rmRows.length) rowsOf(rt).forEach(row => {
    const code = String(row.v[colIdx(rt, 'D')] || '').trim();
    const expected = String(row.v[colIdx(rt, 'H')] || '').trim();
    if (!code || !/^\d+$/.test(expected)) return;
    const actual = rmRows.filter(rr => String(rr.v[colIdx(rm, 'Q')] || '').trim() === code).length;
    if (actual !== Number(expected)) {
      const ci = colIdx(rt, 'H'), key = row.id + ':' + ci;
      const msg = `Room Master has ${actual} room(s) for Room Type ${code}; Room Types says ${expected}. These counts must match.`;
      if (!UI.errs[rt.id].has(key)) { UI.errs[rt.id].set(key, msg); UI.errCount[rt.id]++; all.push({mod:rt.id,row,ci,msg}); }
    }
  });
  const lim = licRooms();      // licence: no more rooms than IDS licensed, checked in Room Master (per room) and in Room Types (total of the room counts)
  if (lim) {
    const addErr = (m, row, ci, msg) => { const key = row.id + ':' + ci; if (!UI.errs[m.id].has(key)) { UI.errs[m.id].set(key, msg); UI.errCount[m.id]++; all.push({ mod: m.id, row, ci, msg }); } };
    rowsOf(rm).filter(r => isUsed(rm, r.v)).slice(lim).forEach(row => addErr(rm, row, colIdx(rm, 'P'), `License count is exceeding: this property is licensed for ${lim} rooms.`));
    let run = 0; rowsOf(rt).forEach(row => { const x = String(row.v[colIdx(rt, 'H')] || '').trim(); if (!/^\d+$/.test(x)) return; run += +x; if (run > lim) addErr(rt, row, colIdx(rt, 'H'), `License count is exceeding: Room Types add up to ${run} rooms; this property is licensed for ${lim} rooms.`); });
  }
  return all;
}

/* ---------- rendering ---------- */
function renderSide() {
  const side = $('#side'); side.innerHTML = '';
  MODS.forEach(m => {
    if (HIDDEN.has(m.id)) return;
    const n = rowsOf(m).length, bad = UI.errCount[m.id], missing = UI.errs[m.id] ? [...UI.errs[m.id].values()].filter(x => x === 'Mandatory.').length : 0;
    const b = document.createElement('button'); b.type = 'button'; if (m.id === S.active) b.className = 'on';
    b.innerHTML = `<span class="num">${stepNum(m)}</span><span class="nm" title="${esc(m.sheet)}">${esc(SIDE_LABELS[m.id] || m.sheet)}</span>` + (OPTIONAL.has(m.id) ? '<span class="opt">IF APPLICABLE</span>' : '') + (S.data[m.id].notApplicable ? '<span class="pill na">Not applicable</span>' : missing ? `<span class="pill bad">${missing} mandatory entries missing</span>` : bad ? `<span class="pill bad">${bad} issues to fix</span>` : n ? `<span class="pill">${n}</span>` : '');
    b.onclick = () => { const vr = validateModule(m.id).list; if (vr.length) { const first = vr[0], allRows = rowsOf(m), ix = allRows.findIndex(r => r.id === first.row.id); go(m.id, Math.max(0, Math.floor(ix / PAGE)), first.row.id); setTimeout(() => { const el = document.querySelector(`tr[data-r="${first.row.id}"] [data-ci="${first.ci}"]`); const vis = document.querySelector(`tr[data-r="${first.row.id}"] [data-yn^="${first.ci}:"]`); if (vis) vis.focus(); else if (el) el.focus(); }, 50); } else go(m.id); }; b.dataset.id = m.id; side.appendChild(b);
  });
  const sel = $('#mSel'); if (!sel.options.length) visibleMods.forEach(m => sel.add(new Option(`${stepNum(m)}. ${m.sheet}`, m.id)));
  sel.value = S.active;
}
function updatePills() {
  document.querySelectorAll('#side button').forEach(b => {
    const m = BY[b.dataset.id], n = rowsOf(m).length, bad = UI.errCount[m.id], missing = UI.errs[m.id] ? [...UI.errs[m.id].values()].filter(x => x === 'Mandatory.').length : 0;
    b.querySelector('.pill')?.remove();
    if (S.data[m.id].notApplicable) b.insertAdjacentHTML('beforeend', '<span class="pill na">Not applicable</span>');
    else if (missing) b.insertAdjacentHTML('beforeend', `<span class="pill bad">${missing} mandatory entries missing</span>`);
    else if (bad) b.insertAdjacentHTML('beforeend', `<span class="pill bad">${bad} issues to fix</span>`);
    else if (n) b.insertAdjacentHTML('beforeend', `<span class="pill">${n}</span>`);
  });
}
function go(id, page, rowId) {
  S.active = id; const d = S.data[id];
  if (page != null) d.page = page;
  render(); renderSide();
  window.scrollTo({ top: 0 });
  if (rowId) setTimeout(() => { const el = document.querySelector(`tr[data-r="${rowId}"]`); el && el.scrollIntoView({ block: 'center' }); }, 30);
}
function inputFor(m, c, ci, val, row) {
  const dl = `dl-${m.id}-${ci}`;
  let h = '';
  const cls = '', a = `data-ci="${ci}"`;
  if (c.k === 'check') return `<input type="checkbox" ${a} ${val === 'Yes' ? 'checked' : ''} aria-label="${esc(dyn(m, ci))}">`;
  if (c.k === 'date') return `<input type="date" ${a} value="${esc(val)}" min="2000-01-01" max="2100-12-31">`;
  if (c.k === 'time') return `<input type="time" ${a} value="${esc(val)}">`;
  if (m.id === 'outlet_settlements' && c.k === 'list' && c.opts && c.opts.length === 2 && c.opts.includes('Yes') && c.opts.includes('No')) {
    return `<div class="yn-grid" role="group" aria-label="${esc(dyn(m,ci))}"><button type="button" class="yn-choice ${val==='Yes'?'selected':''}" data-yn="${ci}:Yes" aria-pressed="${val==='Yes'}">Yes</button><button type="button" class="yn-choice ${val==='No'?'selected':''}" data-yn="${ci}:No" aria-pressed="${val==='No'}">No</button></div><select class="yn-state" ${a} aria-label="${esc(dyn(m,ci))}"><option value=""></option><option${val==='Yes'?' selected':''}>Yes</option><option${val==='No'?' selected':''}>No</option></select>`;
  }
  if (c.k === 'list' && c.opts && c.opts.length <= 60) {
    const oo = (val && !c.opts.includes(val)) ? c.opts.concat([val]) : c.opts;
    return `<select ${a}><option value=""></option>${oo.map(o => `<option${o === val ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
  }
  if (c.k === 'list' || c.k === 'combo') return `<input type="text" ${a} value="${esc(val)}" list="${dl}" autocomplete="off">`;
  const im = c.k === 'int' ? 'numeric' : c.k === 'dec' ? 'decimal' : 'text';
  const ml = (c.k === 'text' && c.max) ? `maxlength="${c.max + 5}"` : '';
  return `<input type="text" ${a} value="${esc(val)}" inputmode="${im}" ${ml} autocomplete="off">`;
}
function widthCls(c) { if (c.k === 'text' && c.max >= 100) return 'w-wide'; if ((c.k === 'int' || c.k === 'dec' || c.k === 'time') || (c.k === 'text' && c.max && c.max <= 4)) return 'w-narrow'; return ''; }
function infoHtml(m) {
  let h = '';
  if (m.id === 'connecting_opposite_rooms') h += `<div class="info relationship-guide"><b>Relationship guide</b><div class="relationship-pair"><span class="room-box">Room 101</span><span class="rel-line">↔</span><span class="room-box">Room 102</span></div><div class="count"><b>Connecting:</b> adjoining / connected rooms. <b>Opposite:</b> rooms across the corridor. Enter each relationship once; the tool does not create duplicate reverse rows.</div></div>`;
  if (INFO[m.id]) h += `<div class="info">${esc(INFO[m.id])}</div>`;
  if (m.id === 'guest_status') {
    const v = valsOf('guest_status', 'M');
    h += `<div class="info sm"><b>Entered statuses:</b> ${v.length ? v.map(x => `<span class="chip ok">${esc(x)}</span>`).join('') : 'none yet'}</div>`;
  }
  if (m.id === 'reservations_2' || m.id === 'guest_history_1') {
    const v = valsOf('guest_status', 'M');
    if (v.length) h += `<div class="info sm"><b>Guest Status available to Front Office users:</b> ${v.map(x => `<span class="chip">${esc(x)}</span>`).join('')} <span class="count">(reference only: this IDS sheet has no Guest Status column, so it is not written to Excel)</span></div>`;
  }
  if (m.id === 'plan_rate_master') {
    const codes = valsOf('meal_plans', 'N'), have = new Set(valsOf('plan_rate_master', 'E')), miss = codes.filter(c => !have.has(c));
    h += `<div class="info sm"><b>Meal Plan codes (from Meal Plans):</b> ${codes.length ? codes.map(c => `<span class="chip ${have.has(c) ? 'ok' : 'miss'}">${esc(c)}</span>`).join('') : 'none yet. Fill Meal Plans first.'}` +
      (miss.length ? ` <button class="btn sm" id="bAddPlans" type="button">Add ${miss.length} missing code${miss.length === 1 ? '' : 's'} to the table</button>` : '') + `</div>`;
  }
  return h;
}
const EXTRA_RULES = {
  reservations_1: ['Departure date cannot be before arrival date.', 'Reservation date cannot be after arrival date.', 'Enter rooms booked in at least one of Single / Double / Triple / Quad.', 'Main Pax must equal the pax of the booked rooms (Single 1, Double 2, Triple 3, Quad 4 per room) plus Extra Pax.'],
  room_rate_master: ['"Applicable To" cannot be before "Applicable From".'],
  guest_history_2: ['Departure date cannot be before arrival date.'],
  connecting_opposite_rooms: ['From Room and To Room must exist in Room Master and cannot be the same.']
};
function ruleText(m, c) {      // built only from the module's own field definition
  const p = [], rng = (a, b) => (a != null && b != null) ? `${a} to ${b}` : a != null ? `${a} or more` : b != null ? `${b} or less` : '';
  if (c.k === 'text' || c.k === 'combo') {
    if (c.min != null && c.min === c.max) p.push(`exactly ${c.min} characters`);
    else { if (c.min != null) p.push(`at least ${c.min} character${c.min === 1 ? '' : 's'}`); if (c.max != null) p.push(`max ${c.max} characters`); }
    if (c.email) p.push('valid email address');
    if (c.k === 'combo') p.push(c.ref ? `suggestions from ${BY[c.ref[0]].sheet}` : 'suggestions available, you may type your own');
  } else if (c.k === 'int') p.push('whole number' + (rng(c.min, c.max) ? ', ' + rng(c.min, c.max) : ''));
  else if (c.k === 'dec') p.push('number' + (rng(c.min, c.max) ? ', ' + rng(c.min, c.max) : ''));
  else if (c.k === 'date') p.push('date' + (c.min != null && c.min > 36526 ? `, on or after ${serialToDMY(c.min)}` : ''));
  else if (c.k === 'time') p.push('time (HH:MM)');
  else if (c.k === 'list') {
    if (c.opts) p.push('choose one: ' + (c.opts.length > 8 ? c.opts.slice(0, 8).join(', ') + `, … (${c.opts.length} options)` : c.opts.join(', ')));
    else if (c.ref) p.push(`choose from ${BY[c.ref[0]].sheet}`);
  } else if (c.k === 'check') p.push('tick for Yes, or leave blank');
  if (c.pct) p.push('type as a percentage (0 to 100)');
  return p.join('; ');
}
const rowsTag = m => { const n = rowsOf(m).length; return n ? `${n} row${n === 1 ? '' : 's'} entered` : 'Nothing entered yet'; };
function renderHelp(m) {
  const host = $('#helpPanel'); if (!host) return;
  const link = m.link ? BY[m.link.to] : null, optional = OPTIONAL.has(m.id);
  const desc = String(m.note || '').replace(/Don.t copy[^.]*\.?/i, '').trim();
  const fields = visibleCols(m).filter(i => m.cols[i].k !== 'formula' && dyn(m, i));
  const auto = visibleCols(m).filter(i => m.cols[i].k === 'formula').map(i => dyn(m, i)).filter((x, k, a) => x && a.indexOf(x) === k);
  const mandatory = fields.filter(i => m.cols[i].req).map(i => dyn(m, i));
  const items = fields.map(i => { const c = m.cols[i], r = ruleText(m, c), hint = HINT_OVR[m.id + '.' + c.c] || c.hint || '';
    const norm = x => String(x || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const hintHasLimit = hint && ((c.max != null && new RegExp(String(c.max) + '\\s*characters?', 'i').test(hint)) || (c.min != null && c.min === c.max && new RegExp(String(c.min) + '\\s*characters?', 'i').test(hint)));
    const sameRule = hint && (norm(hint) === norm(r) ||
      (c.k === 'list' && /select|choose/i.test(hint) && (/choose from/i.test(r) || /choose one/i.test(r))) ||
      (hintHasLimit && /characters?/i.test(r) && (c.min == null || c.min === c.max || new RegExp(String(c.min) + '\\s*characters?', 'i').test(hint))) ||
      (c.k === 'text' && /numeric|whole number/i.test(hint) && /whole number/i.test(r)));
    // Prefer the human instruction when it expresses the same rule; only append
    // a generated rule when it adds a genuinely different constraint.
    const hintClean = String(hint || '').replace(/[.;\s]+$/, '');
    const ruleCoversHint = hintHasLimit && /characters?/i.test(r) && c.min != null && c.min !== c.max;
    const simpleNameLimit = c.k === 'text' && ['name','short name'].includes(String(c.h || '').trim().toLowerCase()) && c.min != null && c.max != null;
    const detail = simpleNameLimit ? `${c.min} to ${c.max} characters` : ruleCoversHint ? r : sameRule ? (hintClean || r) : (r && hintClean ? `${hintClean}; ${r}` : r || hintClean);
    return `<li><span class="help-label">${esc(dyn(m, i))}${c.req ? ' *' : ''}:</span> ${esc(detail)}${c.req ? ' · Mandatory' : ''}</li>`; }).join('');
  const checks = []; (m.uniq || []).forEach(u => checks.push('No duplicates allowed in: ' + (Array.isArray(u) ? u : [u]).map(L => m.cols[colIdx(m, L)].h || L).join(' + ') + '.'));
  (EXTRA_RULES[m.id] || []).forEach(x => checks.push(x));
  const E = ent(m).filter(i => !hasDerived(m, m.cols[i]));
  const tips = [];
  if (link) tips.push(`A row appears automatically for each row you enter in <b>${esc(link.sheet)}</b>. Fill in the cells beside it.`);
  else {
    tips.push(`<b>Paste from Excel</b>: copy the cells in Excel <i>without the header row</i> and paste. Column order: <b>${E.map(i => esc(dyn(m, i))).join(' → ')}</b>.`);
    if (window.IDS_IMPORT && window.IDS_IMPORT.supports(m.id)) tips.push('Have a file from another system? Use <b>Upload your own Excel file</b>; it matches the columns for you.');
  }
  tips.push('<b>Check my entries</b> lists every problem; <b>Generate Excel</b> is blocked until none remain.');
  tips.push(optional ? 'Fill this page if it applies to your hotel; otherwise leave it blank.' : 'Complete all mandatory fields for every row you use.');
  host.innerHTML = `
    <section class="help-card">
      <h3 class="help-title"><span class="help-icon">ⓘ</span> What this is used for</h3>
      <p>${esc(desc || `Enter the property-specific ${m.sheet} data in the central workspace.`)}</p>
      <div style="margin-top:10px"><span class="help-tag">${optional ? 'IF APPLICABLE' : 'Step ' + stepNum(m)}</span><span class="help-tag" id="helpRows">${rowsTag(m)}</span></div>
    </section>
    <section class="help-card">
      <h3 class="help-title"><span class="help-icon">⚑</span> How to fill this page</h3>
      <p style="margin-bottom:8px"><span class="help-label">${mandatory.length ? 'Mandatory — must be filled' + (optional ? ' (once you start a row)' : '') + ':' : 'Nothing on this page is mandatory.'}</span> ${esc(mandatory.join(', '))}</p>
      <ul class="help-list">${items}</ul>
      ${auto.length ? `<p style="margin-top:8px">Filled in automatically: ${esc(auto.join(', '))}.</p>` : ''}
      ${checks.length ? `<p class="help-label" style="margin-top:10px">Checks</p><ul class="help-list">${checks.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      <p style="margin-top:9px"><span class="help-label">You can add up to</span> ${Number(m.max || 0).toLocaleString()} rows.</p>
    </section>
    <section class="help-card">
      <h3 class="help-title"><span class="help-icon">⚡</span> Tips to save time</h3>
      <ul class="help-list">${tips.map(x => `<li>${x}</li>`).join('')}</ul>
    </section>`;
}

/* help panel show/hide + "mandatory columns to the right" hint (UI only) */
function applyHelpPref() {
  let hid = false; try { hid = localStorage.getItem('ids_help_hidden') === '1'; } catch (e) { }
  const lay = $('.layout'); if (lay) lay.classList.toggle('nohelp', hid);
  const b = $('#bHelp'); if (b) { b.textContent = hid ? 'Show help' : 'Hide help'; b.onclick = () => { try { localStorage.setItem('ids_help_hidden', hid ? '0' : '1'); } catch (e) { } applyHelpPref(); updateScrollHint(); }; }
}
function updateScrollHint() {
  const old = $('#scrollHint'); if (old) old.remove();
  const w = $('.tablewrap'); if (!w) return; const wr = w.getBoundingClientRect(), off = [];
  w.querySelectorAll('thead th').forEach(th => { const r = th.getBoundingClientRect(); if (r.width && th.querySelector('.req') && r.right > wr.right + 1) off.push(th.childNodes[0].textContent.trim()); });
  if (off.length) w.insertAdjacentHTML('beforebegin', `<div class="scrollhint" id="scrollHint"><b>${off.length} mandatory column${off.length === 1 ? '' : 's'} to the right:</b> ${esc(off.join(', '))}. Scroll sideways${$('.layout.nohelp') ? '' : ', or press Hide help for more room'}.</div>`);
}
window.addEventListener('resize', () => { clearTimeout(updateScrollHint.t); updateScrollHint.t = setTimeout(updateScrollHint, 150); });
function render() {
  const m = BY[S.active], d = S.data[m.id], panel = $('#panel');
  const link = m.link ? BY[m.link.to] : null;
  let rows = m.link ? rowsOf(m) : d.rows;
  if (!m.link && rows.length === 0) { d.rows.push(blank(m)); rows = d.rows; }
  const pages = Math.max(1, Math.ceil(rows.length / PAGE)); if (d.page >= pages) d.page = pages - 1;
  const slice = rows.slice(d.page * PAGE, d.page * PAGE + PAGE);
  const allVc = visibleCols(m);
  const compactMode = COLUMN_TOGGLE_IDS.has(m.id) && !UI.showMoreCols[m.id];
  const fitMode = !COLUMN_TOGGLE_IDS.has(m.id) && allVc.length <= 9;   // short tables: fit the workspace, no sideways scroll
  const vc = compactMode ? allVc.filter((ci, ix) => m.cols[ci].req || allVc.filter(j => !m.cols[j].req).indexOf(ci) < 2) : allVc;
  const used = rowsOf(m).length;
  let html = `<section class="panel"><h2>${stepNum(m)}. ${esc(m.sheet)}${OPTIONAL.has(m.id) ? ' <span class="opt">IF APPLICABLE</span>' : ''}</h2>`;
  html += infoHtml(m);
  if (S.data[m.id].notApplicable) html += `<div class="info na-banner"><b>Marked not applicable.</b> This screen's data is preserved in the draft but will not be validated or included in the generated Excel until you mark it applicable again.</div>`;
  html += `<p class="note">${esc((m.note || '').replace(/Don.t copy[^.]*\.?/i, '').trim())}${m.link ? ` Rows follow your <b>${esc(link.sheet)}</b> entries.` : ''} <span class="count">You can add up to ${m.max.toLocaleString()} rows. ${OPTIONAL.has(m.id) ? 'Fill if applicable: leave it blank if you have no data. If you fill a row, its' : 'Fields marked'} <span style="color:var(--err)">*</span> ${OPTIONAL.has(m.id) ? 'fields are mandatory.' : 'are mandatory.'}</span></p>`;
  html += `<div class="bar"><span class="count" id="cnt">${S.data[m.id].notApplicable ? 'Not applicable to this property' : used ? used + ' row' + (used === 1 ? '' : 's') + ' entered' : 'Nothing entered yet'}</span><span class="grow"></span>${COLUMN_TOGGLE_IDS.has(m.id) ? `<button class="btn sm" id="bCols" type="button">${UI.showMoreCols[m.id] ? 'Show fewer columns' : 'Show more columns'}</button>` : ''}${m.id === 'outlet_settlements' ? `<label class="bulk-label" for="bulkSettlementCol">Set all in column:</label><select id="bulkSettlementCol" class="bulk-select" aria-label="Settlement column">${m.cols.map((col,ci) => ci).filter(ci => m.cols[ci].k === 'list' && m.cols[ci].opts && m.cols[ci].opts.includes('Yes') && m.cols[ci].opts.includes('No')).map(ci => `<option value="${ci}">${esc(dyn(m,ci))}</option>`).join('')}</select><button class="btn sm" id="bBulkYes" type="button">All Yes</button><button class="btn sm" id="bBulkNo" type="button">All No</button>` : ''}<button class="btn sm" id="bHelp" type="button" title="Show or hide the help panel on the right"></button>`;
  if (OPTIONAL.has(m.id)) html += `<button class="btn sm" id="bNA" type="button">${S.data[m.id].notApplicable ? 'Mark as applicable' : 'Not applicable to our hotel'}</button>`;
  if (!m.link) html += `<button class="btn sm" id="bAdd" type="button">+ Add another</button><button class="btn sm" id="bPaste" type="button">Paste from Excel</button>${window.IDS_IMPORT && window.IDS_IMPORT.supports(m.id) ? '<button class="btn sm" id="bImport" type="button">Upload your own Excel file</button>' : ''}`;
  html += `</div>`;
  html += licBanner(m.id);
  if (m.id === 'room_master') {
    const rtOpts = optsOf(m, m.cols[colIdx(m, 'Q')]);
    const floorOpts = m.cols[colIdx(m, 'S')].opts || [];
    html += `<section class="room-bulk" aria-label="Bulk room creation">
      <div class="room-bulk-head"><div><h3>Quick Add Multiple Rooms</h3><p>Enter the room details and a Floor. You can change the Floor for individual rooms in the preview.</p></div><span class="help-tag">BULK ENTRY</span></div>
      <div class="room-bulk-grid">
        <label>Starting Room No.<input id="rmStart" type="text" maxlength="6" placeholder="e.g. 101" inputmode="numeric"></label>
        <label>Number of Rooms<input id="rmCount" type="number" min="1" max="1500" value="10"></label>
        <label>Room Type<select id="rmType"><option value="">Select room type</option>${rtOpts.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('')}</select></label>
        <label>Block (optional)<input id="rmBlock" type="text" maxlength="3" placeholder="e.g. A"></label>
        <label>Max Pax<input id="rmPax" type="number" min="0" max="9999" placeholder="Auto from Room Type"></label>
        <label>Floor<select id="rmFloor"><option value="">Select floor</option>${floorOpts.filter(x => !/^Basement\s*0?[4-9]$|^Basement\s*10$/i.test(String(x).trim())).map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('')}</select></label>
      </div>
      <div class="room-bulk-foot"><span id="rmPreview" class="count">Enter starting room number and count.</span><button class="btn primary" id="bPrepareRooms" type="button">Prepare Room Preview</button></div>
      <div id="rmRoomPreview" class="room-bulk-preview"></div>
      <p class="room-bulk-note">The selected Floor is applied to all rooms initially. Change only the rooms that are on a different floor in the preview. Duplicate room numbers are skipped; existing records are never overwritten.</p>
    </section>`;
  }
  if (m.link && !rows.length) html += `<div class="empty">No rows yet. First enter data in <b>${esc(link.sheet)}</b>.<br><br><button class="btn" id="bGoParent" type="button">Go to ${esc(link.sheet)}</button></div>`;
  else {
    html += `<div class="tablewrap ${compactMode ? 'compact-columns' : fitMode ? 'fit-columns' : ''}"><table><thead><tr><th class="rn">#</th>`;
    if (m.link) m.link.show.forEach(L => { const pc = link.cols[colIdx(link, L)]; html += `<th>${esc(pc.h || L)}</th>`; });
    vc.forEach(ci => { const c = m.cols[ci]; html += `<th title="${esc(c.hint || '')}">${esc(dyn(m, ci))}${c.req ? ' <span class="req">*</span>' : ''}${c.pct ? ' <small>in %</small>' : ''}${c.k === 'time' ? ' <small>HH:MM</small>' : ''}</th>`; });
    if (!m.link) html += `<th></th>`;
    html += `</tr></thead><tbody>`;
    slice.forEach((row, k) => {
      const idx = d.page * PAGE + k + 1;
      html += `<tr data-r="${row.id}"><td class="rn">${idx}</td>`;
      if (m.link) m.link.show.forEach(L => { const pc = link.cols[colIdx(link, L)]; html += `<td class="ro" data-l="${esc(pc.h || L)}">${esc(row.parent.v[colIdx(link, L)])}</td>`; });
      vc.forEach(ci => {
        const c = m.cols[ci], lab = esc(dyn(m, ci)) + (c.req ? ' *' : '');
        if (hasDerived(m, c)) { html += `<td class="ro" data-l="${lab}" data-dv="${ci}">${esc(derived(m, c, row.v))}</td>`; return; }
        html += `<td class="${c.k === 'check' ? 'chk' : widthCls(c)}" data-l="${lab}">${inputFor(m, c, ci, row.v[ci], row)}<div class="msg" data-m="${ci}"></div></td>`;
      });
      if (!m.link) html += `<td class="del"><button class="btn sm danger" type="button" data-del="${row.id}" aria-label="Delete row ${idx}">✕</button></td>`;
      html += `</tr>`;
    });
    // Non-editable teaching row. It is rendered outside S.data and is never validated, saved, or exported.
    html += `<tr class="example-row"><td class="rn">eg</td>`;
    if (m.link) m.link.show.forEach(L => { const pc = link.cols[colIdx(link, L)]; html += `<td class="ro" data-l="${esc(pc.h || L)}">Example</td>`; });
    vc.forEach(ci => {
      const c = m.cols[ci], label = String(dyn(m, ci) || '').toLowerCase();
      let ex = 'Example';
      if (m.id === 'meal_plans') ex = ['EP','European Plan','E P','No','No','No'][ci] || 'Example';
      else if (m.id === 'plan_rate_master') ex = ['CP','INR','e.g. 1500','e.g. 500','e.g. 300','e.g. 0','e.g. 0','e.g. 0'][ci] || 'Example';
      else if (m.id === 'revenue_codes') ex = ['ABC','Miscellaneous Charges','MISC','Applicable tax','Use hotel SAC'][ci] || 'Example';
      else if (c.k === 'list') ex = c.opts && c.opts.length ? c.opts[0] : 'Choose from list';
      else if (c.k === 'check') ex = '✓';
      else if (c.k === 'date') ex = 'DD-MM-YYYY';
      else if (c.k === 'time') ex = 'HH:MM';
      else if (c.k === 'int' || c.k === 'dec') ex = 'e.g. 1';
      else if (/code/.test(label)) ex = 'e.g. ABC';
      else if (/name|description|company|outlet/.test(label)) ex = 'e.g. Sample';
      else if (/room#|room number/.test(label)) ex = 'e.g. 101';
      html += `<td data-l="${esc(dyn(m, ci))}">${esc(ex)}</td>`;
    });
    if (!m.link) html += `<td class="del">Example only</td>`;
    html += `</tr>`;
    html += `</tbody></table></div>`;
    if (pages > 1) {
      html += `<div class="pager"><button class="btn sm" data-pg="${d.page - 1}" ${d.page ? '' : 'disabled'}>‹ Prev</button>`;
      for (let p = 0; p < pages; p++) { if (pages > 9 && Math.abs(p - d.page) > 2 && p !== 0 && p !== pages - 1) { if (Math.abs(p - d.page) === 3) html += '<span>…</span>'; continue; } html += `<button class="btn sm ${p === d.page ? 'on' : ''}" data-pg="${p}">${p + 1}</button>`; }
      html += `<button class="btn sm" data-pg="${d.page + 1}" ${d.page < pages - 1 ? '' : 'disabled'}>Next ›</button></div>`;
    }
  }
  // datalists
  m.cols.forEach((c, ci) => { if ((c.k === 'list' && !(c.opts && c.opts.length <= 60)) || c.k === 'combo') html += `<datalist id="dl-${m.id}-${ci}">${optsOf(m, c).map(o => `<option value="${esc(o)}">`).join('')}</datalist>`; });
  const pos = visibleMods.findIndex(x => x.id === m.id);
  const prevMod = pos > 0 ? visibleMods[pos - 1] : null;
  const nextMod = pos >= 0 && pos < visibleMods.length - 1 ? visibleMods[pos + 1] : null;
  html += `<div class="bar"><button class="btn" id="bPrev" type="button" ${prevMod ? '' : 'disabled'}>‹ Back${prevMod ? ' to ' + esc(stepNum(prevMod) + '. ' + prevMod.sheet) : ''}</button><span class="grow"></span><button class="btn primary" id="bNext" type="button">${nextMod ? 'Save and Next' : 'Save this table'}</button></div></section>`;
  panel.innerHTML = html;
  renderHelp(m);
  { const vm = MODS.filter(x => !HIDDEN.has(x.id)), vi = vm.findIndex(x => x.id === m.id); $('#mPrev').disabled = vi <= 0; $('#mNext').disabled = vi < 0 || vi >= vm.length - 1; }
  applyHelpPref(); requestAnimationFrame(updateScrollHint);
  paint();
  bind();
  licWarn();
}
function paint() {          // show errors for touched cells
  const m = BY[S.active]; const r = validateModule(m.id); UI.errs[m.id] = r.map; UI.errCount[m.id] = r.list.length; updatePills();
  const all = UI.showAll[m.id];
  document.querySelectorAll('#panel tr[data-r]').forEach(tr => {
    const rid = tr.dataset.r;
    tr.querySelectorAll('[data-m]').forEach(div => {
      const ci = div.dataset.m, key = rid + ':' + ci, e = r.map.get(key);
      const show = e && (all || UI.touched.has(key)) && (e !== 'Mandatory.' || all || UI.touched.has(key));
      const inp = div.parentElement.querySelector('[data-ci]');
      div.textContent = show ? e : (div.dataset.hint || ''); div.className = 'msg' + (show ? ' e' : '');
      inp && inp.classList.toggle('bad', !!show); const yn = div.parentElement.querySelector('.yn-grid'); if (yn) yn.classList.toggle('bad', !!show);
    });
  });
  const hr = $('#helpRows'); if (hr) hr.textContent = rowsTag(m);
  const cnt = $('#cnt'); if (cnt) { const n = rowsOf(m).length; cnt.textContent = n ? `${n} row${n === 1 ? '' : 's'} entered` : 'Nothing entered yet'; }
}
let paintT; const paintSoon = () => { clearTimeout(paintT); paintT = setTimeout(paint, 250); };
function refreshDerived(tr, row, m) {
  tr.querySelectorAll('[data-dv]').forEach(td => { td.textContent = derived(m, m.cols[+td.dataset.dv], row.v); });
}
function findRow(m, rid) {
  if (m.link) return rowsOf(m).find(r => r.id === rid);
  return S.data[m.id].rows.find(r => r.id === rid);
}
function bind() {
  const m = BY[S.active], d = S.data[m.id], panel = $('#panel');
  const on = (s, f) => { const e = $(s, panel); if (e) e.onclick = f; };
  on('#bCols', () => { UI.showMoreCols[m.id] = !UI.showMoreCols[m.id]; render(); });
  const bulkSettlement = value => {
    if (m.id !== 'outlet_settlements') return;
    const sel = $('#bulkSettlementCol', panel), ci = sel ? Number(sel.value) : -1;
    if (ci < 0) return;
    const targets = d.rows.filter(r => isUsed(m, r.v));
    if (!targets.length) { toast('Add an outlet row first, then use this action.'); return; }
    if (!confirm(`Set ${dyn(m, ci)} to ${value} for all ${targets.length} entered outlet row(s)? You can change individual cells afterwards.`)) return;
    targets.forEach(r => { r.v[ci] = value; });
    render(); renderSide(); saveSoon(); toast(`${dyn(m, ci)} set to ${value} for ${targets.length} row(s).`);
  };
  on('#bBulkYes', () => bulkSettlement('Yes'));
  on('#bBulkNo', () => bulkSettlement('No'));
  on('#bNA', () => {
    if (!OPTIONAL.has(m.id)) return;
    const next = !d.notApplicable;
    if (next && d.rows.some(r => isUsed(m, r.v))) {
      if (!confirm('Mark this page not applicable? Existing data will be preserved in the draft but excluded from validation and Excel until you mark it applicable again.')) return;
    }
    d.notApplicable = next; render(); renderSide(); saveSoon();
  });
  on('#bAdd', () => { d.notApplicable = false; d.rows.push(blank(m)); d.page = Math.floor((d.rows.length - 1) / PAGE); render(); saveSoon(); const t = panel.querySelectorAll('tr[data-r]'); const l = t[t.length - 1]; l && (l.scrollIntoView({ block: 'center' }), l.querySelector('input,select')?.focus()); });
  if (m.id === 'room_master') {
    const start = $('#rmStart', panel), count = $('#rmCount', panel), type = $('#rmType', panel), block = $('#rmBlock', panel), pax = $('#rmPax', panel), floor = $('#rmFloor', panel), preview = $('#rmPreview', panel), previewBox = $('#rmRoomPreview', panel);
    const floorOptions = (m.cols[colIdx(m, 'S')].opts || []).filter(x => !/^Basement\s*0?[4-9]$|^Basement\s*10$/i.test(String(x).trim())).map(x => `<option value="${esc(x)}">${esc(x)}</option>`).join('');
    let prepared = [];
    const updateRoomPreview = () => {
      if (!preview) return;
      const n = Math.max(0, Math.min(1500, parseInt(count?.value || '0', 10) || 0));
      const raw = String(start?.value || '').trim(), first = /^\d+$/.test(raw) ? parseInt(raw, 10) : NaN;
      preview.textContent = Number.isFinite(first) && n ? `Sequence: ${raw} to ${first + n - 1} (${n} rooms)` : 'Enter a numeric starting room number and room count.';
      prepared = []; if (previewBox) previewBox.innerHTML = '';
    };
    [start, count, type, block, pax].forEach(el => el && el.addEventListener('input', updateRoomPreview));
    [type].forEach(el => el && el.addEventListener('change', updateRoomPreview));
    on('#bPrepareRooms', () => {
      const firstText = String(start?.value || '').trim(), first = /^\d+$/.test(firstText) ? parseInt(firstText, 10) : NaN;
      const n = parseInt(count?.value || '0', 10), roomType = String(type?.value || '').trim(), roomBlock = String(block?.value || '').trim().toUpperCase(), baseFloor = String(floor?.value || '').trim();
      if (!Number.isSafeInteger(first) || first < 0 || firstText.length > 6) { toast('Enter a valid numeric starting Room No. (up to 6 digits).'); start?.focus(); return; }
      if (!Number.isInteger(n) || n < 1 || n > 1500 || first + n - 1 > 999999) { toast('Enter a room count from 1 to 1500; generated room numbers must be 6 digits or fewer.'); count?.focus(); return; }
      if (!roomType) { toast('Select Room Type before preparing the preview.'); type?.focus(); return; }
      if (!baseFloor) { toast('Select a Floor before preparing the preview.'); floor?.focus(); return; }
      if (roomBlock.length > 3) { toast('Block can contain a maximum of 3 characters.'); block?.focus(); return; }
      const paxCol = colIdx(m, 'T'), typeDef = S.data.room_types.rows.find(x => String(x.v[colIdx(BY.room_types, 'D')] || '').trim() === roomType);
      const defaultPax = typeDef ? String(typeDef.v[colIdx(BY.room_types, 'J')] || '').trim() : '';
      const maxPax = String(pax?.value || defaultPax).trim();
      if (!maxPax || !/^\d+$/.test(maxPax)) { toast('Enter Max Pax or configure it in Room Types first.'); pax?.focus(); return; }
      const existing = new Set(rowsOf(m).map(r => String(r.v[colIdx(m, 'P')] || '').trim().toLowerCase()).filter(Boolean));
      prepared = Array.from({length:n}, (_,i) => String(first+i)).filter(x => !existing.has(x.toLowerCase())).map(roomNo => ({roomNo, floor:baseFloor}));
      const duplicateCount = n - prepared.length;
      if (!prepared.length) { previewBox.innerHTML = '<p class="room-bulk-note">All room numbers in this sequence already exist. Nothing to add.</p>'; toast('All room numbers in this sequence already exist.'); return; }
      previewBox.innerHTML = `<div class="room-bulk-preview-head"><b>Review ${prepared.length} new room(s)</b><span class="count">${duplicateCount} duplicate(s) skipped</span></div><div class="room-bulk-preview-table"><table><thead><tr><th>Room No.</th><th>Floor (change only if different)</th></tr></thead><tbody>${prepared.map((r,i)=>`<tr><td>${esc(r.roomNo)}</td><td><select class="rm-floor-choice" data-room-index="${i}">${floorOptions.replaceAll(`value="${esc(r.floor)}"`, `value="${esc(r.floor)}" selected` )}</select></td></tr>`).join('')}</tbody></table></div><div class="room-bulk-foot"><span class="count">Change Floor only for rooms that differ from the selected Floor.</span><button class="btn primary" id="bConfirmRooms" type="button">Confirm & Generate ${prepared.length} Rooms</button></div>`;
      $('#bConfirmRooms', panel).onclick = () => {
        const choices = [...previewBox.querySelectorAll('.rm-floor-choice')];
        const missing = choices.findIndex(x => !String(x.value || '').trim());
        if (missing >= 0) { toast(`Select a Floor for Room ${prepared[missing].roomNo}.`); choices[missing].focus(); return; }
        const currentCount = rowsOf(m).length;
        const licL = licRooms(); if (licL && currentCount + prepared.length > licL) { toast(`License count is exceeding: this property is licensed for ${licL} rooms and ${currentCount} are already entered. You can add only ${Math.max(0, licL - currentCount)} more.`); return; }
        if (currentCount + prepared.length > m.max) { toast(`Cannot add ${prepared.length} rooms. Room Master allows ${m.max} rows and ${currentCount} are already entered.`); return; }
        if (!confirm(`Add ${prepared.length} ${String(type.value)} room(s) with the selected Floor and any individual Floor changes? Existing room records will not be changed.`)) return;
        d.notApplicable = false;
        const last = d.rows[d.rows.length - 1]; if (last && !isUsed(m, last.v)) d.rows.pop();
        prepared.forEach((r,i) => { const row = blank(m); row.v[colIdx(m,'P')] = r.roomNo; row.v[colIdx(m,'Q')] = String(type.value).trim(); row.v[colIdx(m,'R')] = String(block?.value || '').trim().toUpperCase(); row.v[colIdx(m,'S')] = choices[i].value; row.v[paxCol] = maxPax; d.rows.push(row); });
        const added = prepared.length; prepared = []; d.page = Math.floor((d.rows.length - 1) / PAGE); UI.showAll[m.id] = true; render(); renderSide(); saveSoon(); toast(`${added} room(s) added with Floor assignments.`);
      };
    });
  }
  on('#bClear', () => { if (!confirm(`Clear all data entered on "${m.sheet}"? Other modules are not affected.`)) return; d.rows = []; d.map = {}; d.page = 0; render(); saveSoon(); });
  on('#bPaste', () => pasteDialog(m));
  on('#bImport', () => window.IDS_IMPORT.open(m.id));
  on('#bAddPlans', () => {
    const codes = valsOf('meal_plans', 'N'), have = new Set(valsOf('plan_rate_master', 'E')), E = colIdx(m, 'E'), F = colIdx(m, 'F');
    const last = d.rows[d.rows.length - 1]; if (last && !isUsed(m, last.v)) d.rows.pop();
    codes.filter(c => !have.has(c)).forEach(c => { const r = blank(m); r.v[E] = c; r.v[F] = 'INR'; d.rows.push(r); });
    d.page = Math.floor((d.rows.length - 1) / PAGE); render(); saveSoon();
  });
  on('#bGoParent', () => go(m.link.to));
  on('#bPrev', () => step(-1)); on('#bNext', () => saveCurrentScreenAndNext(m));
  panel.querySelectorAll('[data-yn]').forEach(b => b.onclick = () => {
    const [ciText, value] = b.dataset.yn.split(':'); const ci = +ciText;
    const tr = b.closest('tr'), sel = tr && tr.querySelector(`[data-ci="${ci}"]`); if (!sel) return;
    sel.value = value; sel.dispatchEvent(new Event('change', {bubbles:true}));
    tr.querySelectorAll(`[data-yn^="${ci}:"]`).forEach(x => { const yes = x.dataset.yn === `${ci}:${value}`; x.classList.toggle('selected', yes); x.setAttribute('aria-pressed', yes ? 'true':'false'); });
  });
  panel.querySelectorAll('[data-pg]').forEach(b => b.onclick = () => { d.page = +b.dataset.pg; render(); window.scrollTo({ top: 0 }); });
  panel.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
    const r = d.rows.find(x => x.id === b.dataset.del);
    if (r && isUsed(m, r.v) && !confirm('Delete this row?')) return;
    d.rows = d.rows.filter(x => x !== r); render(); saveSoon();
  });
  panel.querySelectorAll('[data-ci]').forEach(inp => {
    const ci = +inp.dataset.ci, c = m.cols[ci];
    const tr = inp.closest('tr'), rid = tr.dataset.r, msg = inp.parentElement.querySelector('.msg');
    if (c.hint && msg) msg.dataset.hint = '';
    const apply = () => {
      const row = findRow(m, rid); if (!row) return;
      if (d.notApplicable) d.notApplicable = false;
      let v = c.k === 'check' ? (inp.checked ? 'Yes' : '') : inp.value;
      if (c.k === 'list' && c.k !== 'check' && inp.tagName === 'INPUT') { const hit = optsOf(m, c).find(o => o.toLowerCase() === v.trim().toLowerCase()); if (hit) v = hit; }
      row.v[ci] = v; refreshDerived(tr, row, m);
      if (m.id === 'room_master' && c.c === 'Q') {          // Default Max Pax from the Room Type, only when Max Pax is still blank
        const mp = colIdx(m, 'T');
        if (!String(row.v[mp] || '').trim()) {
          const rt = S.data.room_types.rows.find(x => String(x.v[0]).trim() === String(v).trim());
          const def = rt ? String(rt.v[colIdx(BY.room_types, 'J')] || '').trim() : '';
          if (def) { row.v[mp] = def; const t = tr.querySelector(`[data-ci="${mp}"]`); if (t) t.value = def; }
        }
      }
      saveSoon(); paintSoon();
    };
    inp.addEventListener('input', apply); inp.addEventListener('change', apply);
    inp.addEventListener('focus', () => { if (msg && !msg.classList.contains('e')) msg.textContent = HINT_OVR[m.id + '.' + c.c] || c.hint || ''; });
    inp.addEventListener('blur', () => {
      const row = findRow(m, rid); if (row && (c.k === 'text' || c.k === 'combo' || c.k === 'list') && inp.tagName === 'INPUT') { const t = inp.value.trim(); if (t !== inp.value) { inp.value = t; row.v[ci] = t; } if (c.k === 'list') { const hit = optsOf(m, c).find(o => o.toLowerCase() === t.toLowerCase()); if (hit) { inp.value = hit; row.v[ci] = hit; } } }
      UI.touched.add(rid + ':' + ci); paint(); if (msg && !msg.classList.contains('e')) msg.textContent = '';
    });
  });
}
function step(dir) { let i = MODS.findIndex(x => x.id === S.active) + dir; while (i >= 0 && i < MODS.length && HIDDEN.has(MODS[i].id)) i += dir; if (i >= 0 && i < MODS.length) go(MODS[i].id); }
async function saveCurrentScreenAndNext(m) {
  const button = $('#bNext');
  if (!button || button.disabled) return;
  const validation = validateModule(m.id);
  if (!S.data[m.id].notApplicable && validation.list.length) {
    UI.showAll[m.id] = true;
    paint();
    showErrors(validation.list);
    return;
  }

  const changeVersion = screenChangeVersions.get(m.id) || 0;
  button.disabled = true;
  button.textContent = 'Saving…';
  try {
    const result = await window.__fnBridge.saveScreen(m.id);
    if (!result.ok) {
      if (!result.cancelled) throw new Error(result.error || 'Could not save this table.');
      return;
    }

    if ((screenChangeVersions.get(m.id) || 0) === changeVersion) dirtyScreens.delete(m.id);
    if (!dirtyScreens.size) {
      markDatabaseSaved();
    } else {
      dbDirty = true;
      setSaveStatus(
        `Saved "${m.sheet}" to the database. ${dirtyScreens.size} table(s) still have unsaved changes.`,
        false
      );
    }
    toast(`Saved "${m.sheet}" to the database.`);
    const index = visibleMods.findIndex(item => item.id === m.id);
    if (S.active === m.id && index >= 0 && index < visibleMods.length - 1) step(1);
  } catch (error) {
    const message = error && error.message || 'Could not save this table.';
    setSaveStatus('Save failed: ' + message, false);
    $('#saveStatus').classList.add('save-error');
    toast(message);
  } finally {
    if (button.isConnected) {
      button.disabled = false;
      button.textContent = visibleMods.findIndex(item => item.id === m.id) < visibleMods.length - 1
        ? 'Save and Next'
        : 'Save this table';
    }
  }
}

/* ---------- paste from Excel ---------- */
function pasteDialog(m, prefill) {
  const E = ent(m).filter(i => !hasDerived(m, m.cols[i]));
  openModal(`Paste from Excel: ${m.sheet}`,
    `<p class="note">Copy the cells in Excel (without the header row) and paste below. Columns must be in this order:</p><p><b>${E.map(i => esc(dyn(m, i))).join(' → ')}</b></p><textarea id="pasteBox" placeholder="Paste here"></textarea>`,
    [{ t: 'Cancel' }, { t: 'Add rows', primary: 1, f: () => {
      const txt = $('#pasteBox').value.replace(/\r/g, '');
      const lines = txt.split('\n').filter(l => l.trim() !== '');
      if (!lines.length) return true;
      const d = S.data[m.id]; d.notApplicable = false; let added = 0;
      for (const ln of lines) {
        if (d.rows.filter(r => isUsed(m, r.v)).length + added >= m.max) { toast(`Stopped: maximum ${m.max} rows.`); break; }
        const cells = ln.split('\t'), r = blank(m);
        E.forEach((ci, k) => {
          const c = m.cols[ci]; let t = (cells[k] || '').trim().replace(/^"|"$/g, '');
          if (c.k === 'date') t = looseDate(t); else if (c.k === 'time') t = looseTime(t);
          else if (c.k === 'dec' || c.k === 'int') { t = t.replace(/,/g, ''); if (c.pct) t = t.replace('%', ''); }
          else if (c.k === 'list' || c.k === 'check') { const hit = optsOf(m, c).find(o => o.toLowerCase() === t.toLowerCase()); if (hit) t = hit; }
          r.v[ci] = t;
        });
        const last = d.rows[d.rows.length - 1];
        if (last && !isUsed(m, last.v) && added === 0) d.rows.pop();
        d.rows.push(r); added++;
      }
      d.page = Math.floor((d.rows.length - 1) / PAGE); UI.showAll[m.id] = true; render(); saveSoon(); toast(`${added} row(s) added. Please review any red cells.`); return true;
    } }]);
  if (prefill) $('#pasteBox').value = prefill;
}

/* ---------- modal / toast ---------- */
function openModal(title, body, btns) {
  $('#mTitle').textContent = title; $('#mBody').innerHTML = body;
  const f = $('#mFoot'); f.innerHTML = '';
  btns.forEach(b => { const e = document.createElement('button'); e.type = 'button'; e.className = 'btn' + (b.primary ? ' primary' : ''); e.textContent = b.t; e.onclick = () => { if (!b.f || b.f() !== false) closeModal(); }; f.appendChild(e); });
  $('#modal .card').classList.remove('wide'); $('#modal').hidden = false;
}
function closeModal() { $('#modal').hidden = true; }
let toastT; function toast(t) { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => e.hidden = true, 4500); }

/* ---------- errors dialog ---------- */
function showErrors(list) {
  const shown = list.slice(0, 40);
  let html = `<p class="note">Please fix these ${list.length} issue(s) first${list.length > shown.length ? ' (first ' + shown.length + ' shown)' : ''}:</p><ul class="errlist">`;
  shown.forEach((e, i) => {
    const m = BY[e.mod], c = m.cols[e.ci], rows = m.link ? rowsOf(m) : S.data[m.id].rows, pos = rows.findIndex(r => r.id === e.row.id) + 1;
    html += `<li><span class="t"><b>${esc(m.sheet)}, row ${pos}: ${esc(dyn(m, e.ci))}</b>${esc(e.msg)}</span><button class="btn sm" data-go="${i}" type="button">Go</button></li>`;
  });
  html += `</ul>`;
  openModal('Some entries need attention', html, [{ t: 'Close' }]);
  $('#mBody').querySelectorAll('[data-go]').forEach(b => b.onclick = () => {
    const e = shown[+b.dataset.go], m = BY[e.mod], rows = m.link ? rowsOf(m) : S.data[m.id].rows, pos = rows.findIndex(r => r.id === e.row.id);
    UI.showAll[e.mod] = true; closeModal(); go(e.mod, Math.floor(pos / PAGE), e.row.id);
  });
}

/* ---------- Excel generation ---------- */
const NS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const colNum = L => L.split('').reduce((a, ch) => a * 26 + ch.charCodeAt(0) - 64, 0);
function convert(c, v) {
  v = String(v == null ? '' : v).trim(); if (v === '') return null;
  switch (c.k) {
    case 'int': case 'dec': { let n = +v; if (c.pct) n = Number((n / 100).toFixed(6)); return n; }
    case 'date': return isoToSerial(v);
    case 'time': return timeNum(v);
    case 'check': return v === 'Yes' ? 'Yes' : null;
    default: if (/^(0|[1-9]\d{0,14})$/.test(v) && (c.k === 'text' || c.k === 'combo' || c.k === 'list')) return Number(v); return v;
  }
}

class Styles {
  constructor(xml) {
    this.doc = new DOMParser().parseFromString(xml, 'application/xml');
    this.root = this.doc.documentElement;
    this.xfs = this.doc.getElementsByTagNameNS(NS, 'cellXfs')[0];
    let nf = this.doc.getElementsByTagNameNS(NS, 'numFmts')[0];
    if (!nf) { nf = this.doc.createElementNS(NS, 'numFmts'); this.root.insertBefore(nf, this.root.firstChild); }
    this.nf = nf; this.codes = new Map(); let mx = 163;
    for (const e of nf.children) { const id = +e.getAttribute('numFmtId'); this.codes.set(id, e.getAttribute('formatCode')); if (id > mx) mx = id; }
    this.next = mx + 1; this.cache = new Map(); this.dirty = false;
  }
  fmtId(code) {
    for (const [id, c] of this.codes) if (c === code) return id;
    const e = this.doc.createElementNS(NS, 'numFmt'); const id = this.next++;
    e.setAttribute('numFmtId', id); e.setAttribute('formatCode', code); this.nf.appendChild(e); this.nf.setAttribute('count', this.nf.children.length); this.codes.set(id, code); return id;
  }
  isDateId(id) {
    if ((id >= 14 && id <= 22) || (id >= 27 && id <= 36) || (id >= 45 && id <= 47) || (id >= 50 && id <= 58)) return true;
    const c = this.codes.get(id); return !!c && /[dmy]/i.test(c.replace(/"[^"]*"|\[[^\]]*\]|General/g, '')) && !/^[0#.,%\s]+$/.test(c);
  }
  // want: 'date' | 'time' | 'other'
  get(s, want) {
    const key = s + '|' + want; if (this.cache.has(key)) return this.cache.get(key);
    const base = this.xfs.children[s] || this.xfs.children[0]; const cur = +(base.getAttribute('numFmtId') || 0);
    let target = null;
    if (want === 'date') { if (!this.isDateId(cur)) target = this.fmtId('dd/mm/yyyy'); }
    else if (want === 'time') { if (this.codes.get(cur) !== '00.00') target = this.fmtId('00.00'); }
    else if (this.isDateId(cur)) target = 0;
    let out = s;
    if (target != null) {
      const n = base.cloneNode(true); n.setAttribute('numFmtId', target); n.setAttribute('applyNumberFormat', '1');
      this.xfs.appendChild(n); this.xfs.setAttribute('count', this.xfs.children.length); out = this.xfs.children.length - 1; this.dirty = true;
    }
    this.cache.set(key, out); return out;
  }
  toXml() { return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r\n' + new XMLSerializer().serializeToString(this.doc).replace(/^\s*<\?xml[^>]*\?>\s*/, ''); }
}
function calcVal(m, c, o) {
  const link = m.link ? BY[m.link.to] : null, pv = L => o.parent ? String(o.parent.v[colIdx(link, L)] || '').trim() : '';
  const conv = (L) => { const x = convert(link.cols[colIdx(link, L)], pv(L)); return x == null ? '' : x; };
  if (m.id === 'connecting_opposite_rooms' || m.id === 'reservations_1') return derived(m, c, o.v) || '';
  if (m.id === 'reservations_2') return conv(c.c);
  if (m.id === 'guest_history_2') return c.c === 'D' ? conv('B') : ['C', 'D', 'E', 'F'].map(pv).join(' ');
  if (m.id === 'room_wise_features') return conv(c.c === 'C' ? 'P' : 'Q');
  return null;
}
function setFormulaCache(doc, ce, val) {
  let v = null; for (const x of ce.children) if (x.localName === 'v') v = x;
  if (!v) { v = doc.createElementNS(NS, 'v'); ce.appendChild(v); }
  v.textContent = String(val);
  if (typeof val === 'number') ce.removeAttribute('t'); else ce.setAttribute('t', 'str');
}
function patchSheet(xml, m, rows, styles, objs) {
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  if (doc.getElementsByTagName('parsererror').length) throw new Error('Template sheet could not be read: ' + m.sheet);
  const sd = doc.getElementsByTagNameNS(NS, 'sheetData')[0];
  const rowEls = new Map(); for (const r of sd.children) rowEls.set(+r.getAttribute('r'), r);
  const E = ent(m).filter(i => m.cols[i].k !== 'formula');
  // Clear pre-shipped/stale values only inside each sheet's Property Specific Input Table.
  // Keep Example Tables above the input start row, formatting, validations, and formula cells intact.
  for (const [rn, re] of rowEls) {
    if (rn < m.start || rn >= m.start + m.max) continue;
    for (const c of m.cols) {
      if (c.k === 'formula') continue;
      const ref = c.c + rn;
      for (const ce of re.children) {
        if (ce.getAttribute('r') === ref) {
          while (ce.firstChild) ce.removeChild(ce.firstChild);
          ce.removeAttribute('t');
        }
      }
    }
  }
  const total = Math.max(rows.length, m.pre || 0);
  for (let k = 0; k < total; k++) {
    const rn = m.start + k; let re = rowEls.get(rn);
    const vals = rows[k] || null;
    if (!re) {
      if (!vals) continue;
      re = doc.createElementNS(NS, 'row'); re.setAttribute('r', rn);
      let after = null; for (const r of sd.children) { if (+r.getAttribute('r') > rn) { after = r; break; } }
      sd.insertBefore(re, after); rowEls.set(rn, re);
    }
    let touched = false;
    E.forEach(ci => {
      const c = m.cols[ci], ref = c.c + rn, val = vals ? vals[ci] : null;
      let ce = null; for (const x of re.children) { if (x.getAttribute('r') === ref) { ce = x; break; } }
      if (!ce) {
        if (val == null) return;
        ce = doc.createElementNS(NS, 'c'); ce.setAttribute('r', ref);
        let after = null; for (const x of re.children) { const cn = colNum(x.getAttribute('r').replace(/\d+/g, '')); if (cn > colNum(c.c)) { after = x; break; } }
        re.insertBefore(ce, after);
      }
      while (ce.firstChild) ce.removeChild(ce.firstChild);
      ce.removeAttribute('t');
      if (val == null) return;
      touched = true;
      const ns = styles.get(+(ce.getAttribute('s') || 0), c.k === 'date' ? 'date' : c.k === 'time' ? 'time' : 'other');
      if (ns !== +(ce.getAttribute('s') || 0)) ce.setAttribute('s', ns);
      if (typeof val === 'number') { const ve = doc.createElementNS(NS, 'v'); ve.textContent = String(val); ce.appendChild(ve); }
      else { ce.setAttribute('t', 'inlineStr'); const is = doc.createElementNS(NS, 'is'), t = doc.createElementNS(NS, 't'); t.setAttributeNS('http://www.w3.org/XML/1998/namespace', 'xml:space', 'preserve'); t.textContent = val; is.appendChild(t); ce.appendChild(is); }
    });
    if (touched) re.removeAttribute('spans');
    if (objs && objs[k]) ent0(m, true).forEach(ci => {      // refresh cached results of template formulas
      const c = m.cols[ci], ref = c.c + rn; let ce = null; for (const x of re.children) { if (x.getAttribute('r') === ref) { ce = x; break; } }
      if (!ce || !Array.from(ce.children).some(x => x.localName === 'f')) return;
      const cv = calcVal(m, c, objs[k]); if (cv != null) setFormulaCache(doc, ce, cv);
    });
  }
  if (m.id === 'room_wise_features') {       // header cells hold formulas that pull feature names
    const hr = rowEls.get(m.hdr);
    if (hr) for (let ci = 2; ci < m.cols.length; ci++) {
      const ref = m.cols[ci].c + m.hdr; for (const ce of hr.children) if (ce.getAttribute('r') === ref && Array.from(ce.children).some(x => x.localName === 'f')) setFormulaCache(doc, ce, dyn(m, ci));
    }
  }
  let outXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r\n' + new XMLSerializer().serializeToString(doc).replace(/^\s*<\?xml[^>]*\?>\s*/, '');
  // Template header/instruction text is left exactly as shipped by IDS (text replacement here would also alter hotel-entered data).
  return outXml;
}
async function buildWorkbook() {
  const zip = await JSZip.loadAsync(window.TEMPLATE_B64, { base64: true });
  let total = 0;
  const styles = new Styles(await zip.file('xl/styles.xml').async('string'));
  for (const m of MODS) {
    const objs = rowsOf(m);
    const rows = objs.map(r => m.cols.map((c, i) => c.k === 'formula' ? null : convert(c, r.v[i])));
    total += rows.length;
    const path = 'xl/' + m.file; const f = zip.file(path); if (!f) throw new Error('Template is missing ' + path);
    zip.file(path, patchSheet(await f.async('string'), m, rows, styles, objs), { createFolders: false });
  }
  if (styles.dirty) zip.file('xl/styles.xml', styles.toXml(), { createFolders: false });
  const wf = zip.file('xl/workbook.xml'); let wx = await wf.async('string');
  wx = /<calcPr[^>]*\/>/.test(wx) ? wx.replace(/<calcPr([^>]*?)\s*\/>/, (a, b) => /fullCalcOnLoad/.test(b) ? a : `<calcPr${b} fullCalcOnLoad="1"/>`) : wx.replace('</workbook>', '<calcPr fullCalcOnLoad="1"/></workbook>');
  zip.file('xl/workbook.xml', wx, { createFolders: false });
  const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 }, mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  return { blob, total };
}
const fname = () => {
  const safe = x => String(x || '').trim().replace(/[^\w\- ]+/g, '').replace(/\s+/g, '_');
  const base = safe(S.hotel) || 'Hotel', code = safe(S.propertyCode);
  return base + (code ? '_' + code : '') + '_IDS_Front_Office_Module.xlsx';
};
let reviewApproved = false;
async function generate() {
  if (!S.hotel.trim()) { toast('Please enter the hotel name at the top first.'); $('#hotel').focus(); return; }
  const errs = validateAll(); updatePills(); MODS.forEach(m => UI.showAll[m.id] = true); paint();
  if (errs.length) { showErrors(errs); return; }
  if (!reviewApproved) {
    const skipped = visibleMods.filter(m => S.data[m.id].notApplicable || !rowsOf(m).length);
    const ref = 'IDSN-' + Date.now().toString(36).toUpperCase();
    const summary = visibleMods.map(m => `<li>${stepNum(m)}. ${esc(m.sheet)} — ${S.data[m.id].notApplicable ? 'Not applicable' : rowsOf(m).length ? rowsOf(m).length + ' row(s)' : 'Skipped / no data'}</li>`).join('');
    openModal('Review & send to IDS', `<p>Review the status of all ${visibleMods.length} screens before generating the Excel file.</p><p><b>Reference number:</b> ${ref}</p><p><b>${skipped.length} screen(s)</b> have been marked not applicable or contain no data. Confirm these omissions are intentional.</p><ul class="review-list">${summary}</ul><p class="note">After confirmation, the Excel file will be generated and downloaded/shared by you with IDS. This tool does not automatically transmit the file to IDS.</p>`,
      [{t:'Go back', f:()=>{}},{t:'Confirm & generate Excel',primary:1,f:()=>{ window.__reviewRef=ref; reviewApproved=true; closeModal(); generate(); return false; }}]);
    return;
  }
  reviewApproved = false;
  const btn = $('#btnGen'); btn.disabled = true; const old = btn.textContent; btn.textContent = 'Preparing…';
  try {
    await new Promise(r => setTimeout(r, 30));
    const { blob, total } = await buildWorkbook();
    if (!total) { toast('There is no data yet. Fill at least one module.'); return; }
    const file = new File([blob], fname(), { type: blob.type });
    const body = `<p><b>${esc(fname())}</b> is ready (${total.toLocaleString()} data rows across all modules).</p><p><b>Review reference:</b> ${esc(window.__reviewRef || 'Not assigned')}</p><p class="note">Use <b>Share</b> on a phone to send it by email or WhatsApp with the file attached. On a computer, Email / WhatsApp download the file and open the app; just attach the file there.</p>`;
    const btns = [{ t: 'Close' }];
    const dl = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fname(); document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); };
    const subj = `IDS Front Office data - ${S.hotel.trim()}`, text = `Hello, please find the IDS Front Office module data for ${S.hotel.trim()} attached (${fname()}).`;
    const canShare = !!(navigator.canShare && navigator.canShare({ files: [file] }));
    const fallback = (kind) => {
      dl();
      setTimeout(() => {
        if (kind === 'mail') location.href = `mailto:${encodeURIComponent(SEND_TO_EMAIL)}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(text + '\n\n(Please attach the downloaded Excel file.)')}`;
        else window.open(`https://wa.me/${SEND_TO_WA.replace(/\D/g, '')}?text=${encodeURIComponent(text + ' (Attach the downloaded Excel file.)')}`, '_blank');
      }, 700);
      toast('File downloaded. Attach it in the window that opens.');
    };
    if (canShare) btns.push({ t: 'Share (Email / WhatsApp)', primary: 1, f: () => { navigator.share({ files: [file], title: subj, text }).catch(err => { if (err && err.name === 'AbortError') return; dl(); toast('Sharing is not available here, so the file was downloaded instead.'); }); return false; } });
    btns.push({ t: 'Email', f: () => { fallback('mail'); return false; } });
    btns.push({ t: 'WhatsApp', f: () => { fallback('wa'); return false; } });
    btns.push({ t: 'Download', primary: canShare ? 0 : 1, f: () => { dl(); return false; } });
    openModal('Your Excel file is ready', body, btns);
    window.__lastBlob = blob;
  } catch (e) { console.error(e); openModal('Could not create the file', `<p>${esc(e.message || e)}</p>`, [{ t: 'Close' }]); }
  finally { btn.disabled = false; btn.textContent = old; }
}

function showProgress() {
  const total = visibleMods.length;
  const completed = visibleMods.filter(m => S.data[m.id].notApplicable || (rowsOf(m).length && validateModule(m.id).list.length === 0)).length;
  const html = `<p class="note">Progress across ${total} visible screens. A screen counts as complete when it has valid data or is explicitly marked not applicable.</p><div class="progress-summary"><b>${completed} / ${total} screens complete</b><div class="progress-track"><span style="width:${Math.round(completed/Math.max(1,total)*100)}%"></span></div></div><ul class="progress-list">${visibleMods.map(m => { const n=rowsOf(m).length, bad=validateModule(m.id).list.length, na=S.data[m.id].notApplicable; return `<li><span>${stepNum(m)}. ${esc(m.sheet)}</span><span class="stt ${na?'un':bad?'rev':n?'ok':'un'}">${na?'Not applicable':bad?bad+' issues':n?'Data entered':'Not started'}</span><button class="btn sm" data-resume="${m.id}">Edit Data</button></li>`; }).join('')}</ul>`;
  openModal('Progress overview — choose where to start', html, [{t:'Close'}]);
  $('#mBody').querySelectorAll('[data-resume]').forEach(b => b.onclick = () => { const id=b.dataset.resume; closeModal(); go(id); });
}
/* ---------- drafts ---------- */
function saveDraftFile() {
  const o = { app: 'ids-fo', v: 2, hotel: S.hotel, propertyCode: S.propertyCode || '', data: {} };
  MODS.forEach(m => { const d = S.data[m.id]; o.data[m.id] = { rows: d.rows, map: d.map, notApplicable: !!d.notApplicable }; });
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(o)], { type: 'application/json' }));
  a.download = fname().replace('.xlsx', '_draft.json'); document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 3000);
}

/* ---------- init ---------- */
/* ---------- login gate (browser-only; NOT secure authentication - see README_LOGIN.md) ---------- */
const AUTH_KEY = 'dbs_auth';
function applyPropertyIdentity() {
  const hotel = $('#hotel'), code = $('#propertyCode');
  if (hotel) { hotel.value = S.hotel || ''; hotel.readOnly = true; hotel.setAttribute('aria-readonly','true'); }
  if (code) code.textContent = S.propertyCode ? `Property code: ${S.propertyCode}` : 'Property code not set';
  const lh = $('#lHotel'), lc = $('#lCode');
  if (lh && !lh.value) lh.value = S.hotel || '';
  if (lc && !lc.value) lc.value = S.propertyCode || '';
}
function setLocked(on) {
  document.body.classList.toggle('locked', on);
  try { on ? sessionStorage.removeItem(AUTH_KEY) : sessionStorage.setItem(AUTH_KEY, '1'); } catch (e) { }
  if (on) { $('#lPass').value = ''; $('#lErr').hidden = true; $('#menu').hidden = true; closeModal(); setTimeout(() => $('#lUser').focus(), 0); }
}
function initLogin() {
  let ok = false;
  try { ok = sessionStorage.getItem(AUTH_KEY) === '1' && !!sessionStorage.getItem('ids_suite_context') && !!S.hotel && !!S.propertyCode; } catch (e) { }
  document.body.classList.toggle('locked', !ok);
  $('#loginForm').addEventListener('submit', e => {
    e.preventDefault();
    const er = $('#lErr');
    er.textContent = 'Sign in through the Fortune Next dashboard to open Front Office.';
    er.hidden = false;
  });
  const out = () => {
    if (dbDirty && !confirm('Front Office has unsaved changes. Exit without saving them to the database?')) return;
    setLocked(true);
  };
  $('#btnLogout').onclick = out; $('#btnLogout2').onclick = out;
  if (!ok) setTimeout(() => $('#lUser').focus(), 0);
}
function init() {
  if (window.parent === window) {
    window.location.replace('../index.html#fo');
    return;
  }
  // Keep focus where it is when a footer button is pressed, so the field's blur-time layout change cannot swallow the first click.
  document.addEventListener('mousedown', e => { if (e.target.closest && e.target.closest('#panel .bar button, #panel #bPrev, #panel #bNext, #panel #bAdd, #panel #bNA, #panel #bCols')) e.preventDefault(); });
  initState();
  let suiteIdentity = null;
  try { suiteIdentity = JSON.parse(localStorage.getItem('ids_suite_identity') || 'null'); } catch (e) { }
  if (suiteIdentity && suiteIdentity.hotel && suiteIdentity.code) {
    S.hotel = suiteIdentity.hotel;
    S.propertyCode = suiteIdentity.code;
  }
  let restoredLegacyDraft = false;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const draft = JSON.parse(raw);
      if (!suiteIdentity || draft.propertyCode === suiteIdentity.code) {
        restore(draft);
        restoredLegacyDraft = true;
        if (suiteIdentity) {
          S.hotel = suiteIdentity.hotel;
          S.propertyCode = suiteIdentity.code;
        }
      }
    }
  } catch (e) { }
  const hasSavedData = MODS.some(m => S.data[m.id].notApplicable || S.data[m.id].rows.some(r => isUsed(m, r.v)));
  if (dbDirty || (restoredLegacyDraft && hasSavedData)) {
    if (!dbDirty) markDraftScreensChanged();
    markUnsaved('Previous browser draft loaded — save it to the database.');
  } else {
    setSaveStatus('No unsaved changes', true);
  }
  window.addEventListener('beforeunload', e => {
    if (dbDirty) { e.preventDefault(); e.returnValue = ''; }
  });
  $('#hotel').value = S.hotel;
  applyPropertyIdentity();
  $('#lHotel').value = S.hotel || '';
  $('#lCode').value = S.propertyCode || '';
  $('#hotel').addEventListener('input', e => { if (e.target.readOnly) return; S.hotel = e.target.value; saveSoon(); });
  $('#btnGen').onclick = generate;
  $('#btnCheck').onclick = () => {
    const errs = validateAll(); MODS.forEach(m => UI.showAll[m.id] = true); paint(); updatePills();
    if (errs.length) showErrors(errs); else toast('All good. No errors found.');
  };
  const menu = $('#menu');
  $('#btnMore').onclick = e => { e.stopPropagation(); menu.hidden = !menu.hidden; };
  document.addEventListener('click', () => menu.hidden = true);
  $('#btnProgress').onclick = showProgress;
  const progressTop = $('#btnProgressTop'); if (progressTop) progressTop.onclick = showProgress;
  $('#btnClearPage').onclick = () => {
    const m = BY[S.active], d = S.data[m.id];
    if (!confirm(`Delete all data entered on "${m.sheet}"? Other modules are not affected.`)) return;
    if (m.link) d.map = {}; else d.rows = [];
    d.map = {}; d.page = 0; UI.touched.clear(); render(); renderSide(); saveSoon();
  };
  $('#btnSaveDraft').onclick = saveDraftFile;
  $('#btnLoadDraft').onclick = () => $('#fileDraft').click();
  $('#fileDraft').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(t => { const o = JSON.parse(t); if (o.app !== 'ids-fo') throw 0; initState(); restore(o); $('#hotel').value = S.hotel; $('#lHotel').value = S.hotel; $('#lCode').value = S.propertyCode || ''; applyPropertyIdentity(); UI.touched.clear(); go(S.active); save(); toast('Draft loaded.'); }).catch(() => toast('That file is not a valid draft.'));
    e.target.value = '';
  };
  $('#btnResetAll').onclick = () => { if (!confirm('Delete everything you entered?')) return; initState(); S.hotel = ''; S.propertyCode = ''; $('#hotel').value = ''; applyPropertyIdentity(); UI.touched.clear(); UI.showAll = {}; UI.errCount = {}; save(); go(MODS[0].id); setLocked(true); };
  $('#mSel').onchange = e => go(e.target.value);
  $('#mPrev').onclick = () => step(-1); $('#mNext').onclick = () => step(1);
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  initLogin();
  validateAll();   // so the sidebar never shows a premature "Done" before the first check
  renderSide(); render();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
}
window.__ids = { S, MODS, validateAll, buildWorkbook, rowsOf, go };
// Narrow bridge used by import.js (Smart Excel Import). Read-only helpers plus the existing paste dialog.
window.__idsApi = { MODS, BY, S, ent, hasDerived, optsOf, cellMsg, rowRules, rowsOf, isUsed, colIdx, dyn, esc, looseDate, looseTime, isoToSerial, openModal, closeModal, toast, go, pasteDialog, valsOf };
/* FN server bridge (shared by every module). Lets the Fortune Next dashboard read this module's CHECKED rows and load rows back,
   through postMessage (works from file:// too). Does nothing when the module runs on its own. */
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
      const src = data[m.id]; if (!src || !Array.isArray(src.rows) || m.link) return;
      S.data[m.id].rows = src.rows.map(o => {
        const v = cell(m, o);
        if (m.dyn && dh && o['@dyn']) for (let ci = colIdx(m, m.dyn.first); ci <= colIdx(m, m.dyn.last); ci++) { const h = dh(m, ci); if (h && o['@dyn'][h] != null) v[ci] = String(o['@dyn'][h]); }
        return { id: nid(), v };
      });
      S.data[m.id].map = {}; S.data[m.id].page = 0; S.data[m.id].notApplicable = !!src.notApplicable; cnt[m.id] = src.rows.length;
    });
    ident = ident || {};      // Property Code / Property Name are not stored in the Property Details table: they come from the login
    const pd = BY.property_details;
    if (pd && cnt.property_details) S.data.property_details.rows.forEach(r => pd.cols.forEach((c, ci) => { if (!str(r.v[ci]) && c.h === 'Property Code' && ident.code) r.v[ci] = ident.code; if (!str(r.v[ci]) && c.h === 'Property Name' && ident.hotel) r.v[ci] = ident.hotel; }));
    MODS.forEach(m => {      // linked sheets: attach each row to its parent row by the parent's key values
      const src = data[m.id]; if (!m.link || !src || !Array.isArray(src.rows)) return;
      const p = BY[m.link.to], d = S.data[m.id]; d.map = {}; let n = 0;
      src.rows.forEach(o => {
        const pk = o['@p'] || {}, pr = S.data[p.id].rows.find(r => Object.keys(pk).every(L => str(r.v[+L]) === str(pk[L])));
        if (pr) { d.map[pr.id] = cell(m, o); n++; }
      });
      d.page = 0; d.notApplicable = !!src.notApplicable; cnt[m.id] = n;
    });
    if (typeof validateAll === 'function') validateAll();
    renderSide(); render(); markDatabaseSaved();
    return cnt;
  }
  let moduleSaveRequestId = 0;
  const moduleSaveWaiters = new Map();
  function saveScreen(screenKey) {
    if (window.parent === window) return Promise.reject(new Error('Save and Next is available from the Fortune Next dashboard.'));
    return new Promise((resolve, reject) => {
      const rid = ++moduleSaveRequestId;
      const timer = setTimeout(() => {
        moduleSaveWaiters.delete(rid);
        reject(new Error('The server did not respond. Please try again.'));
      }, 30000);
      moduleSaveWaiters.set(rid, { resolve, reject, timer });
      window.parent.postMessage({ ids: 'suite', t: 'module-save-next', rid, module: 'fo', screen: screenKey }, location.origin);
    });
  }
  window.__fnBridge = { exportAll, importAll, isDirty: () => dbDirty, saveScreen };
  window.addEventListener('message', e => {
    const d = e.data; if (e.source !== window.parent || e.origin !== location.origin || !d || d.ids !== 'suite') return;
    if (d.t === 'srv-export') { let data = null, err = ''; try { data = exportAll(); } catch (x) { err = String(x && x.message || x); } window.parent.postMessage({ ids: 'suite', t: 'srv-export-r', rid: d.rid, data, err }, '*'); }
    else if (d.t === 'srv-import') { let cnt = null, err = ''; try { cnt = importAll(d.data || {}, d.ident); } catch (x) { err = String(x && x.message || x); } window.parent.postMessage({ ids: 'suite', t: 'srv-import-r', rid: d.rid, cnt, err }, '*'); }
    else if (d.t === 'db-saved') markDatabaseSaved();
    else if (d.t === 'module-save-next-result') {
      const waiter = moduleSaveWaiters.get(d.rid);
      if (!waiter) return;
      clearTimeout(waiter.timer);
      moduleSaveWaiters.delete(d.rid);
      waiter.resolve(d);
    }
  });
})();
init();
})();
