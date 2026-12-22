/* IDS NEXT suite shell. Login gate (client-side only, same as Front Office), module navigation, one isolated frame per module.
   Each module keeps its own data in its own localStorage key and builds only its own Excel workbook. */
(function () {
'use strict';
const AUTH_KEY = 'dbs_auth', ID_KEY = 'ids_suite_identity', ACTIVE_KEY = 'ids_suite_active';
const API_KEY = 'ids_suite_api', UNAME_KEY = 'ids_suite_uname', USERS_KEY = 'ids_suite_users';
let authContext = null, usersCache = [], moduleRevisions = { gs: null, fo: null, fin: null, hr: null, mnt: null, pos: null, acr: null, hk: null, bqt: null, mm: null };
const MODS = { gs: { src: 'gs/index.html', title: 'GENERAL SETUP', note: '17 screens · 9 are "if applicable"' },
               fo: { src: 'fo/index.html', title: 'FRONT OFFICE', note: '26 screens (approved module, unchanged)' },
               pos: { src: 'pos/index.html', title: 'POINT OF SALE (POS)', note: '16 screens · 4 are "if applicable"' },
               acr: { src: 'acr/index.html', title: 'ACCOUNTS RECEIVABLES', note: '5 screens · all are "if applicable"' },
               fin: { src: 'fin/index.html', title: 'FINANCIAL MANAGEMENT', note: '5 screens · 2 are "if applicable"' },
               hk: { src: 'hk/index.html', title: 'HOUSEKEEPING & LAUNDRY', note: '5 screens' },
               bqt: { src: 'bqt/index.html', title: 'BANQUETS', note: '21 screens · 6 are "if applicable"' },
               mm: { src: 'mm/index.html', title: 'MATERIALS MANAGEMENT', note: '6 screens · 1 is "if applicable"' },
               hr: { src: 'hr/index.html', title: 'HR & PAYROLL', note: '12 screens' },
               mnt: { src: 'mnt/index.html', title: 'MAINTENANCE MANAGEMENT', note: '11 screens' } };
/* Version -> module mapping (the only place to change it). Customers can also tick extra purchased modules as add-ons. */
const EDITIONS = {
  genie: { name: 'Genie', mods: ['gs', 'fo', 'pos', 'acr', 'mm'], blurb: 'Core hotel setup' },
  express: { name: 'Express', mods: ['gs', 'fo', 'pos', 'acr', 'mm', 'bqt', 'fin', 'hk', 'hr'], blurb: 'Genie plus Banquets, Finance, HR & Payroll, Housekeeping' },
  professional: { name: 'Professional', mods: ['gs', 'fo', 'pos', 'acr', 'mm', 'bqt', 'fin', 'hk', 'hr', 'mnt'], blurb: 'All modules' }
};
const ED_KEY = 'ids_suite_edition', ADD_KEY = 'ids_suite_addons', ROLE_KEY = 'ids_suite_role';
function getUsers() { return usersCache; }
function putUsers(a) { usersCache = a; }
function propCode() { return String(identity().code || '').trim().toLowerCase(); }
function findUser(u, code) { u = String(u || '').toLowerCase(); code = String(code || '').toLowerCase(); return getUsers().find(x => x.u === u && String(x.prop).toLowerCase() === code) || null; }
function curUser() {
  if (role() !== 'user' || !authContext || !authContext.account) return null;
  const a = authContext.account;
  return {
    u: a.username,
    first: a.firstName || '',
    last: a.lastName || '',
    desig: a.designation || '',
    exp: a.restrictedAt || '',
    mods: a.modules || [],
    blocked: !!a.blocked,
    prop: propCode()
  };
}
/* returns '' when the user may work, otherwise the reason */
function userProblem(u) { if (!u) return 'This user does not exist for this property.'; if (u.blocked) return 'This user is blocked. Please contact IDS.'; if (u.exp && todayStr() > u.exp) return 'Access for this user was restricted on ' + u.exp + '. Please contact IDS.'; if (!u.mods || !u.mods.length) return 'No module is assigned to this user. Please contact IDS.'; return ''; }
function role() { try { return sessionStorage.getItem(ROLE_KEY) || ''; } catch (e) { return ''; } }
const isIds = () => role() === 'ids';
const $ = (s, r) => (r || document).querySelector(s);
let active = null;
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } } };
const authed = () => { try { return sessionStorage.getItem(AUTH_KEY) === '1' && !!identity().hotel; } catch (e) { return false; } };
function identity() { try { return JSON.parse(store.get(ID_KEY) || '{}') || {}; } catch (e) { return {}; } }
function writeIdentity(hotel, code) {
  store.set(ID_KEY, JSON.stringify({ hotel, code }));
}
function editionKey(name) {
  const found = Object.keys(EDITIONS).find(key => EDITIONS[key].name.toLowerCase() === String(name || '').toLowerCase());
  return found || '';
}
function setAuthContext(data) {
  authContext = { account: data.account, property: data.property };
  const account = data.account || {}, property = data.property || {};
  moduleRevisions = { gs: null, fo: null, fin: null, hr: null, mnt: null, pos: null, acr: null, hk: null, bqt: null, mm: null };
  const roleName = account.role === 'ids_admin' ? 'ids' : 'user';
  const previousCode = String(identity().code || '').toLowerCase();
  if (previousCode && previousCode !== String(property.code || '').toLowerCase()) {
    store.set(ED_KEY, ''); store.set(ADD_KEY, '[]'); store.set(LIC_KEY, '{}');
    try { localStorage.removeItem(EXP_KEY); } catch (e) { }
  }
  writeIdentity(property.name || '', property.code || '');
  try {
    sessionStorage.setItem(AUTH_KEY, '1');
    sessionStorage.setItem(ROLE_KEY, roleName);
    sessionStorage.setItem(UNAME_KEY, account.username || '');
    sessionStorage.setItem('ids_suite_context', JSON.stringify(authContext));
  } catch (e) { }
  const ed = editionKey(property.edition);
  if (ed) store.set(ED_KEY, ed); else store.set(ED_KEY, '');
  const enabledModules = Array.isArray(property.modules)
    ? property.modules
    : Array.isArray(account.modules) ? account.modules : [];
  store.set(ADD_KEY, JSON.stringify(ed
    ? enabledModules.filter(k => MODS[k] && !EDITIONS[ed].mods.includes(k))
    : []));
  const lic = curLic(); lic.fo = property.frontOfficeRoomLimit || ''; lic.pos = property.posOutletLimit || ''; lic.bqt = property.banquetVenueLimit || '';
  store.set(LIC_KEY, JSON.stringify(lic));
  if (property.activationExpiresAt) store.set(EXP_KEY, property.activationExpiresAt);
  else { try { localStorage.removeItem(EXP_KEY); } catch (e) { } }
}
async function restoreAuthContext() {
  const r = await api('GET', '/api/me');
  if (r.s !== 200) throw new Error(r.j.error || 'Your login session has expired.');
  setAuthContext(r.j);
}
function clearAuthContext() {
  authContext = null; usersCache = []; moduleRevisions = { gs: null, fo: null, fin: null, hr: null, mnt: null, pos: null, acr: null, hk: null, bqt: null, mm: null };
  try {
    sessionStorage.removeItem(AUTH_KEY);
    sessionStorage.removeItem(ROLE_KEY);
    sessionStorage.removeItem(UNAME_KEY);
    sessionStorage.removeItem('ids_suite_context');
  } catch (e) { }
}
/* IDS licence counts: Front Office rooms, POS outlets, Banquet venues */
const LIC_KEY = 'ids_suite_license', LIC_MODS = { fo: 'Rooms', pos: 'POS outlets', bqt: 'Banquet venues' };
function curLic() { try { const o = JSON.parse(store.get(LIC_KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
function licOk(n) { return Number.isInteger(n) && n > 0 && n <= 100000; }
function licMissing(vis) { const o = curLic(); return Object.keys(LIC_MODS).filter(k => vis.has(k) && !licOk(+o[k])); }
/* Activation validity: IDS sets an expiry date (default 10 days). After it, customer logins are blocked until IDS sets a new date. */
const EXP_KEY = 'ids_suite_expiry';
function ymd(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function todayStr() { return ymd(new Date()); }
function defExp() { const d = new Date(); d.setDate(d.getDate() + 10); return ymd(d); }
function curExp() { const v = store.get(EXP_KEY); return /^\d{4}-\d{2}-\d{2}$/.test(v || '') ? v : null; }
function expired() { const e = curExp(); return !!e && todayStr() > e; }
function curEdition() { const e = store.get(ED_KEY); return EDITIONS[e] ? e : null; }
function curAddons() { try { const a = JSON.parse(store.get(ADD_KEY) || '[]'); return Array.isArray(a) ? a.filter(k => MODS[k]) : []; } catch (e) { return []; } }
function visibleMods(ed, add) { const s = new Set(ed ? EDITIONS[ed].mods : []); (add || []).forEach(k => s.add(k)); return s; }
function allowedMods() { const v = visibleMods(curEdition(), curAddons()), r = role(); if (r === 'ids') return v; const u = curUser(); return new Set(u && !userProblem(u) ? u.mods.filter(k => v.has(k)) : []); }
function applyVersion() {
  const ed = curEdition(), vis = allowedMods();
  document.querySelectorAll('.mod').forEach(b => { b.hidden = !vis.has(b.dataset.mod); });
  const chip = $('#ubVer'); if (chip) { chip.textContent = (ed ? EDITIONS[ed].name : 'Version') + ' ▾'; chip.hidden = !isIds(); const ub = $('#ubUsers'); if (ub) ub.hidden = !isIds(); }
  const un = $('#ubUser'); if (un) { const cu = curUser(); un.textContent = 'User: ' + (isIds() ? 'IDS' : cu ? (cu.first + ' ' + cu.last).trim() + (cu.desig ? ' (' + cu.desig + ')' : '') : ''); }
  return vis;
}
/* version picker */
let pick = null;
function modName(k) { const b = $('.mod[data-mod="' + k + '"]'); return b ? b.dataset.tip : k; }
function modIcon(k) { const b = $('.mod[data-mod="' + k + '"] svg'); return b ? b.outerHTML : ''; }
function openPicker() {
  const first = !curEdition(); pick = { ed: curEdition() || 'professional', add: new Set(curAddons()), first, lic: Object.assign({}, curLic()), exp: curExp() || defExp() };
  if (first) pick.ed = null;
  $('#vCancel').hidden = first || licMissing(allowedMods()).length > 0 || expired(); $('#vpick').hidden = false; renderPicker();
  const t = $('#vOpts .vopt.on') || $('#vOpts .vopt'); if (t) t.focus();
}
function renderPicker() {
  const box = $('#vOpts'); box.innerHTML = '';
  Object.keys(EDITIONS).forEach(k => {
    const e = EDITIONS[k], b = document.createElement('button'); b.type = 'button'; b.className = 'vopt' + (pick.ed === k ? ' on' : ''); b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', pick.ed === k ? 'true' : 'false'); b.dataset.ed = k;
    b.innerHTML = '<span class="vn">' + e.name + '</span><span class="vb">' + e.blurb + '</span><span class="vi">' + e.mods.map(m => '<i title="' + modName(m) + '">' + modIcon(m) + '</i>').join('') + '</span><span class="vc">' + e.mods.length + ' modules</span>';
    b.onclick = () => { pick.ed = k; EDITIONS[k].mods.forEach(m => pick.add.delete(m)); renderPicker(); const n = $('#vOpts .vopt.on'); if (n) n.focus(); };
    box.appendChild(b);
  });
  const list = $('#vAddList'); list.innerHTML = '';
  const extra = pick.ed ? Object.keys(MODS).filter(k => !EDITIONS[pick.ed].mods.includes(k)) : [];
  $('#vAdd').hidden = !extra.length;
  extra.forEach(k => { const l = document.createElement('label'); l.className = 'vx'; const c = document.createElement('input'); c.type = 'checkbox'; c.checked = pick.add.has(k); c.onchange = () => { c.checked ? pick.add.add(k) : pick.add.delete(k); };
    l.appendChild(c); l.insertAdjacentHTML('beforeend', modIcon(k)); l.appendChild(document.createTextNode(' ' + modName(k))); list.appendChild(l); });
  const box2 = $('#vLicBox'), lv = $('#vLic'); lv.innerHTML = '';
  const inc = pick.ed ? visibleMods(pick.ed, [...pick.add]) : new Set(); const need = Object.keys(LIC_MODS).filter(k => inc.has(k));
  box2.hidden = !need.length;
  need.forEach(k => { const l = document.createElement('label'); l.className = 'vl'; l.appendChild(document.createTextNode(modName(k) + ' – licensed ' + LIC_MODS[k].toLowerCase() + ' '));
    const i = document.createElement('input'); i.type = 'number'; i.min = 1; i.max = 100000; i.step = 1; i.dataset.lic = k; i.setAttribute('aria-label', 'Licensed ' + LIC_MODS[k]); i.value = pick.lic[k] || '';
    i.oninput = () => { pick.lic[k] = i.value === '' ? '' : +i.value; chk(); }; l.appendChild(i); lv.appendChild(l); });
  const ex = $('#vExp'); ex.min = todayStr(); ex.value = pick.exp; ex.oninput = () => { pick.exp = ex.value; chk(); };
  $('#vExpMsg').textContent = expired() ? 'The activation expired on ' + curExp() + '. Choose a new date to reactivate this property.' : '';
  function chk() { $('#vOk').disabled = !pick.ed || need.some(k => !licOk(+pick.lic[k])) || !pick.exp || pick.exp < todayStr(); }
  chk(); $('#vNote').hidden = pick.first;
}
function closePicker(save) {
  if (save) {
    if (!pick.ed) return;
    const inc = visibleMods(pick.ed, [...pick.add]); if (Object.keys(LIC_MODS).some(k => inc.has(k) && !licOk(+pick.lic[k]))) return;
    if (!pick.exp || pick.exp < todayStr()) return;
    const saveButton = $('#vOk'); saveButton.disabled = true;
    api('PUT', '/api/property/settings', {
      edition: EDITIONS[pick.ed].name,
      frontOfficeRoomLimit: +pick.lic.fo,
      posOutletLimit: inc.has('pos') ? +pick.lic.pos : null,
      banquetVenueLimit: inc.has('bqt') ? +pick.lic.bqt : null,
      activationExpiresAt: pick.exp,
      modules: [...inc]
    }).then(r => {
      if (r.s !== 200) throw new Error(r.j.error || 'Could not save property settings.');
      store.set(EXP_KEY, pick.exp);
      const lic = curLic(); Object.keys(LIC_MODS).forEach(k => { if (inc.has(k)) lic[k] = +pick.lic[k]; }); store.set(LIC_KEY, JSON.stringify(lic));
      store.set(ED_KEY, pick.ed); store.set(ADD_KEY, JSON.stringify([...pick.add].filter(k => !EDITIONS[pick.ed].mods.includes(k))));
      if (authContext && authContext.property) {
        authContext.property.edition = EDITIONS[pick.ed].name;
        authContext.property.modules = [...inc];
        authContext.property.activationExpiresAt = pick.exp;
        authContext.property.frontOfficeRoomLimit = +pick.lic.fo;
        authContext.property.posOutletLimit = inc.has('pos') ? +pick.lic.pos : null;
        authContext.property.banquetVenueLimit = inc.has('bqt') ? +pick.lic.bqt : null;
        try { sessionStorage.setItem('ids_suite_context', JSON.stringify(authContext)); } catch (e) { }
      }
      const vis = applyVersion(); $('#vpick').hidden = true;
      if (!isIds()) return; if (!active || !vis.has(active)) select([...document.querySelectorAll('.mod')].map(b => b.dataset.mod).find(k => vis.has(k)) || 'gs'); else select(active);
    }).catch(e => {
      $('#vExpMsg').textContent = 'Could not save property settings: ' + e.message;
    }).finally(() => { saveButton.disabled = false; });
  } else if (curEdition() && !licMissing(allowedMods()).length && !expired()) $('#vpick').hidden = true;
}
/* ---- Users panel (IDS only) ---- */
let ued = null;
function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function mapServerUser(x) {
  return { id: x.id, u: x.username, first: x.firstName || '', last: x.lastName || '', desig: x.designation || '',
    exp: x.restrictedAt || '', blocked: !!x.blocked, prop: identity().code };
}
async function openUsers() {
  ued = null; $('#upanel').hidden = false; $('#uMsg').textContent = 'Loading users...';
  try { await refreshUsers(); renderUsers(); } catch (e) { $('#uMsg').textContent = e.message; }
}
function closeUsers() { $('#upanel').hidden = true; }
async function refreshUsers() {
  const r = await api('GET', '/api/users');
  if (r.s !== 200) throw new Error(r.j.error || 'Could not load property users.');
  putUsers((r.j.users || []).map(mapServerUser));
}
function renderUsers() {
  const id = identity();
  $('#uProp').textContent = (id.hotel || '') + ' · Property code: ' + (id.code || '');
  const list = getUsers(), body = $('#uRows'); body.innerHTML = '';
  if (!list.length) body.innerHTML = '<tr><td colspan="6" class="uempty">No users yet for this property. Add the first user below.</td></tr>';
  list.forEach(x => { const tr = document.createElement('tr'); const st = x.blocked ? 'Blocked' : (x.exp && todayStr() > x.exp ? 'Restricted' : 'Active');
    tr.innerHTML = '<td>' + esc(x.u) + '</td><td>' + esc((x.first + ' ' + x.last).trim()) + '</td><td>' + esc(x.desig) + '</td><td>' + esc(x.exp) + '</td><td><span class="ust ' + st.toLowerCase() + '">' + st + '</span></td><td class="uact"></td>';
    const a = tr.lastChild, eb = document.createElement('button'); eb.type = 'button'; eb.className = 'btn sm'; eb.textContent = 'Edit'; eb.dataset.edit = x.u; eb.onclick = () => { ued = x.u; fillForm(x); };
    const bb = document.createElement('button'); bb.type = 'button'; bb.className = 'btn sm'; bb.textContent = x.blocked ? 'Unblock' : 'Block'; bb.dataset.block = x.u; bb.onclick = async () => {
      bb.disabled = true;
      try {
        const r = await api('PATCH', '/api/users/' + encodeURIComponent(x.id), { blocked: !x.blocked });
        if (r.s !== 204) throw new Error(r.j.error || 'Could not update user status.');
        await refreshUsers(); renderUsers();
      } catch (e) { $('#uMsg').textContent = e.message; bb.disabled = false; }
    };
    a.appendChild(eb); a.appendChild(bb); body.appendChild(tr); });
  fillForm(ued ? list.find(x => x.u === ued) : null);
}
function fillForm(x) {
  ued = x ? x.u : null; $('#uMsg').textContent = '';
  $('#uFirst').value = x ? x.first : ''; $('#uLast').value = x ? x.last : ''; $('#uDesig').value = x ? x.desig : ''; $('#uName').value = x ? x.u : ''; $('#uName').disabled = !!x;
  const d = new Date(); d.setFullYear(d.getFullYear() + 1); $('#uExp').value = x ? x.exp : ymd(d); $('#uExp').min = todayStr();
  $('#uPassword').value = ''; $('#uPassword').required = !x; $('#uPassword').autocomplete = x ? 'new-password' : 'new-password';
  $('#uPasswordLabel').firstChild.textContent = x ? 'Reset password (optional)' : 'Initial password';
  $('#uSave').textContent = x ? 'Save changes' : 'Create user'; $('#uNew').hidden = !x;
}
async function saveUser() {
  const m = $('#uMsg'), bad = t => { m.textContent = t; return false; };
  const first = $('#uFirst').value.trim(), last = $('#uLast').value.trim(), desig = $('#uDesig').value.trim(), u = $('#uName').value.trim().toLowerCase(), exp = $('#uExp').value;
  if (!first) return bad('First name is mandatory.'); if (!last) return bad('Last name is mandatory.'); if (!desig) return bad('Designation is mandatory.');
  if (!/^[a-z0-9._]{3,20}$/.test(u)) return bad('Username: 3 to 20 letters / digits (. and _ allowed).'); if (u === 'ids') return bad('This username is reserved.');
  if (!exp || exp < todayStr()) return bad('Choose a restriction date from today onwards.');
  const password = $('#uPassword').value;
  if (!ued && password.length < 12) return bad('Set an initial password of at least 12 characters.');
  if (password && password.length < 12) return bad('Passwords must contain at least 12 characters.');
  const body = { username: u, firstName: first, lastName: last, designation: desig, restrictedAt: exp };
  if (password) body.password = password;
  const saveButton = $('#uSave'); saveButton.disabled = true; m.textContent = 'Saving...';
  try {
    const r = await api(ued ? 'PATCH' : 'POST', ued ? '/api/users/' + encodeURIComponent((getUsers().find(x => x.u === ued) || {}).id || '') : '/api/users', body);
    if (r.s !== (ued ? 204 : 201)) throw new Error(r.j.error || 'Could not save this user.');
    await refreshUsers(); ued = null; renderUsers(); m.textContent = 'Saved.';
    return true;
  } catch (e) { return bad(e.message); }
  finally { saveButton.disabled = false; }
}
function showApp() {
  const id = identity(); $('#ubHotel').textContent = id.hotel || ''; $('#ubCode').textContent = id.code ? 'Property code: ' + id.code : '';
  document.body.classList.remove('locked');
  const vis = applyVersion(), ok = k => MODS[k] && vis.has(k);
  let start = (location.hash || '').replace('#', ''); if (!ok(start)) start = (function () { try { return sessionStorage.getItem(ACTIVE_KEY); } catch (e) { return null; } })(); if (!ok(start)) start = 'gs';
  $('#noAcc').hidden = true;
  if (!isIds()) {
    const u = curUser(), pr = userProblem(u);
    if (pr) return denied('', pr);
    if (!curEdition()) return denied('', 'The IDS version for this property is not set yet. Please ask IDS to log in once and set it.');
    if (expired()) return denied('', 'The activation of this property expired on ' + curExp() + '. Please ask IDS to reactivate it.');
    if (licMissing(vis).some(k => u.mods.includes(k))) return denied('', 'The licence count for a module assigned to you is not set yet. Please ask IDS to log in once and set it.');
    if (!vis.size || !allowedMods().size) return denied('', 'None of your assigned modules is included in the IDS version of this property. Please contact IDS.');
    const al = allowedMods(); return select(al.has(start) ? start : [...document.querySelectorAll('.mod')].map(b => b.dataset.mod).find(k => al.has(k)));
  }
  if (!curEdition() || licMissing(vis).length || expired()) { active = null; openPicker(); return; }
  select(start);
}
/* Module buttons live in the dashboard top row and press the same buttons in the module frame through postMessage (also works from file://). */
let ctlSeen = 0;
function frameWin() { const f = active && $('#frame-' + active); return f ? f.contentWindow : null; }
function pressT(id) { const w = frameWin(); if (w) w.postMessage({ ids: 'suite', t: 'press', id }, '*'); }
window.addEventListener('message', e => {
  const d = e.data, w = frameWin(); if (!w || e.source !== w || !d || d.ids !== 'suite') return;
  if (d.t === 'module-save-next') { if (e.origin === location.origin) saveModuleScreenFromFrame(e.source, d); return; }
  if (d.t !== 'state') return;
  ctlSeen = Date.now(); $('#mGen').textContent = d.gen || 'Generate Excel'; $('#mGen').disabled = !!d.dis; $('#mStat').textContent = d.stat || '';
});
function syncCtl() {
  const w = frameWin(); if (w) w.postMessage({ ids: 'suite', t: 'hello' }, '*');
  const show = !!(w && active !== 'fo' && Date.now() - ctlSeen < 1500); $('#mctl').hidden = !show; if (!show) $('#mMenu').hidden = true;
}
setInterval(syncCtl, 300);
function denied(name, msg) {
  active = null; ctlSeen = 0; $('#mctl').hidden = true; document.querySelectorAll('.frames iframe').forEach(x => x.classList.remove('on'));
  $('#mhead').textContent = 'FORTUNE NEXT – ' + (name || 'MODULE'); $('#mnote').textContent = '';
  $('#naT').textContent = name ? name + ' is not available' : 'Not available'; $('#naP').textContent = msg; $('#noAcc').hidden = false;
}
function select(k) {
  if (!MODS[k] || !allowedMods().has(k)) return; if (active !== k) ctlSeen = 0; active = k; $('#noAcc').hidden = true;
  document.querySelectorAll('.mod').forEach(b => { const on = b.dataset.mod === k; b.classList.toggle('on', on); b.setAttribute('aria-current', on ? 'page' : 'false'); });
  $('#mhead').textContent = 'FORTUNE NEXT – MODULE – ' + MODS[k].title; $('#mnote').textContent = MODS[k].note;
  try { sessionStorage.setItem(ACTIVE_KEY, k); } catch (e) { } history.replaceState(null, '', '#' + k);
  let f = $('#frame-' + k);
  if (!f) {
    f = document.createElement('iframe'); f.id = 'frame-' + k; f.title = MODS[k].title; f.src = MODS[k].src;
    if (k === 'fo') f.addEventListener('load', () => hookFrontOffice(f));
    $('#frames').appendChild(f);
  }
  document.querySelectorAll('.frames iframe').forEach(x => x.classList.toggle('on', x === f));
}
// Route Front Office's private logout buttons through the suite so unsaved edits can be protected.
function hookFrontOffice(f) {
  try { f.contentDocument.addEventListener('click', e => { if (e.target.closest && e.target.closest('#btnLogout, #btnLogout2')) { e.stopImmediatePropagation(); e.preventDefault(); logout(); } }, true); } catch (e) { }
}
async function logout() {
  const fo = $('#frame-fo');
  if (fo && fo.contentWindow.__fnBridge && fo.contentWindow.__fnBridge.isDirty() &&
      !confirm('Front Office has unsaved changes. Exit without saving them to the database?')) return;
  let logoutError = '';
  if (sessionStorage.getItem(AUTH_KEY) === '1') {
    try {
      const r = await api('POST', '/api/logout');
      if (r.s !== 204) logoutError = r.j.error || 'The server session could not be revoked.';
    } catch (e) { logoutError = e.message; }
  }
  clearAuthContext();
  try { document.querySelectorAll('.frames iframe').forEach(f => { f.contentWindow && f.contentWindow.dispatchEvent(new Event('pagehide')); }); } catch (e) { }
  $('#vpick').hidden = true; $('#upanel').hidden = true;
  document.querySelectorAll('.frames iframe').forEach(f => f.remove());
  document.body.classList.add('locked'); $('#lPass').value = ''; $('#lUser').focus();
  if (logoutError) { $('#lErr').textContent = 'Signed out here, but the server could not revoke the session: ' + logoutError; $('#lErr').hidden = false; }
}
window.addEventListener('beforeunload', e => {
  const fo = $('#frame-fo');
  if (fo && fo.contentWindow.__fnBridge && fo.contentWindow.__fnBridge.isDirty()) {
    e.preventDefault();
    e.returnValue = '';
  }
});

/* ---------- Server (central SQL database) ---------- */
const APP_VER = '0.3';
let rid = 0; const waiters = new Map();
const apiBase = () => {
  const serverField = $('#sApi');
  const raw = (serverField && serverField.value.trim()) || store.get(API_KEY) ||
    (location.protocol === 'http:' || location.protocol === 'https:' ? location.origin : 'http://localhost:3000');
  return raw.replace(/\/+$/, '');
};
function slog(t) { $('#sLog').textContent = t; }
window.addEventListener('message', e => {
  const d = e.data; if (!d || d.ids !== 'suite' || !/^srv-(export|import)-r$/.test(d.t)) return;
  const w = waiters.get(d.rid); if (w) { waiters.delete(d.rid); clearTimeout(w.t); w.ok(d); }
});
function askFrame(t, extra) {
  const w = frameWin(); if (!w) return Promise.reject(new Error('Open a module first.'));
  return new Promise((ok, no) => { const id = ++rid, tm = setTimeout(() => { waiters.delete(id); no(new Error('The module did not answer. Reload the page and try again.')); }, 10000); waiters.set(id, { ok, t: tm }); w.postMessage(Object.assign({ ids: 'suite', t, rid: id }, extra || {}), '*'); });
}
async function api(method, path, body) {
  let r; try { r = await fetch(apiBase() + path, { method, credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }); }
  catch (e) { throw new Error('Cannot reach the API at ' + apiBase() + '. Is START_API running? (' + e.message + ')'); }
  let j = {}; try { j = await r.json(); } catch (e) { }
  return { s: r.status, j };
}
function moduleFieldKey(mod, label) {
  if (mod === 'pos' && label === 'KOT# Type') return 'KOTTypeMode';
  return String(label).replace(/[^A-Za-z0-9]+([A-Za-z0-9])/g, (_match, next) => next.toUpperCase()).replace(/[^A-Za-z0-9]/g, '');
}
function moduleConfig(mod) {
  return mod === 'hr' ? window.HR_CONFIG : mod === 'pos' ? window.POS_CONFIG : mod === 'acr' ? window.ACR_CONFIG : mod === 'hk' ? window.HK_CONFIG : mod === 'bqt' ? window.BQT_CONFIG : mod === 'mm' ? window.MM_CONFIG : null;
}
function moduleConfigScreen(mod, screenKey) {
  const config = moduleConfig(mod);
  const screen = config && Array.isArray(config.modules) && config.modules.find(item => item.id === screenKey);
  if (!screen) throw new Error((MODS[mod] ? MODS[mod].title : mod) + ' screen configuration is missing for "' + screenKey + '".');
  return screen;
}
function moduleOrder(mod) {
  if (mod === 'gs') return (FN_SCHEMA.order.gs || []).map(screen => screen.startsWith('gs/') ? screen.slice(3) : screen);
  if (mod === 'hr' || mod === 'pos' || mod === 'acr' || mod === 'hk' || mod === 'bqt' || mod === 'mm') {
    const config = moduleConfig(mod);
    if (!config || !Array.isArray(config.modules)) throw new Error(MODS[mod].title + ' screen configuration is not available.');
    return config.modules.map(screen => screen.id);
  }
  if (mod === 'fo') return (FN_SCHEMA.order.fo || []).map(screen => screen.startsWith('fo/') ? screen.slice(3) : screen);
  if (mod === 'fin' || mod === 'mnt') {
    return (FN_SCHEMA.order[mod] || []).map(screen => screen.startsWith(mod + '/') ? screen.slice(mod.length + 1) : screen);
  }
  return FN_SCHEMA.order[mod] || [];
}
function moduleSchema(mod, screenKey) {
  if (mod === 'hr' || mod === 'pos' || mod === 'acr' || mod === 'hk' || mod === 'bqt' || mod === 'mm') {
    const screen = moduleConfigScreen(mod, screenKey);
    return {
      sheet: screen.sheet,
      cols: screen.cols.map((column, index) => ({ n: moduleFieldKey(mod, column.h), l: index, k: column.k })),
      fk: [],
      refs: []
    };
  }
  return FN_SCHEMA.screens[mod + '/' + screenKey] || null;
}
function toServerRows(mod, id, rows) {
  if (mod === 'hr' || mod === 'pos' || mod === 'acr' || mod === 'hk' || mod === 'bqt' || mod === 'mm') {
    const screen = moduleConfigScreen(mod, id);
    return rows.map(source => {
      const row = {};
      screen.cols.forEach((column, index) => {
        if (column.k !== 'formula') row[moduleFieldKey(mod, column.h)] = source[index] == null ? '' : source[index];
      });
      if (mod === 'hr' && screen.link) {
        const formula = screen.cols.find(column => column.k === 'formula' && moduleFieldKey(mod, column.h) === 'EmployeeID');
        const parentColumn = formula && screen.link.calc[formula.c] && screen.link.calc[formula.c][0];
        const parent = moduleConfigScreen(mod, screen.link.to);
        const parentIndex = parent.cols.findIndex(column => column.c === parentColumn);
        const parentValue = source['@p'] && source['@p'][parentIndex];
        if (!formula || parentIndex < 0 || parentValue == null || String(parentValue).trim() === '') {
          throw new Error('A linked HR employee row is missing its Employee ID.');
        }
        row[moduleFieldKey(mod, formula.h)] = parentValue;
      }
      return row;
    });
  }
  const sc = moduleSchema(mod, id);
  if (!sc) throw new Error('No server field mapping exists for ' + mod + '/' + id + '.');
  return rows.map((o, i) => {
    const r = {};
    sc.cols.forEach(c => {
      if (c.l === '*') { const k = sc.link.keys.find(x => x[0] === c.n); r[c.n] = (o['@p'] || {})[k[1]]; }
      else if (c.l === '-') r[c.n] = String(i + 1);
      else r[c.n] = o[c.l];
    });
    if (o['@dyn']) r['@dyn'] = o['@dyn'];
    return r;
  });
}
function fromServerRows(mod, id, rows) {
  if (mod === 'hr' || mod === 'pos' || mod === 'acr' || mod === 'hk' || mod === 'bqt' || mod === 'mm') {
    const screen = moduleConfigScreen(mod, id);
    return rows.map(source => {
      const row = {};
      screen.cols.forEach((column, index) => {
        if (column.k !== 'formula') row[index] = source[moduleFieldKey(mod, column.h)];
      });
      if (mod === 'hr' && screen.link) {
        const formula = screen.cols.find(column => column.k === 'formula' && moduleFieldKey(mod, column.h) === 'EmployeeID');
        const parentColumn = formula && screen.link.calc[formula.c] && screen.link.calc[formula.c][0];
        const parent = moduleConfigScreen(mod, screen.link.to);
        const parentIndex = parent.cols.findIndex(column => column.c === parentColumn);
        const parentValue = formula && source[moduleFieldKey(mod, formula.h)];
        if (!formula || parentIndex < 0 || parentValue == null) {
          throw new Error('A saved HR employee row is missing its Employee ID.');
        }
        row['@p'] = { [parentIndex]: parentValue };
      }
      return row;
    });
  }
  const sc = moduleSchema(mod, id);
  if (!sc) throw new Error('No server field mapping exists for ' + mod + '/' + id + '.');
  return rows.map(r => {
    const o = {};
    sc.cols.forEach(c => {
      if (c.l === '*') { const k = sc.link.keys.find(x => x[0] === c.n); (o['@p'] = o['@p'] || {})[k[1]] = r[c.n]; }
      else if (c.l !== '-') o[c.l] = r[c.n];
    });
    if (r['@dyn']) o['@dyn'] = r['@dyn'];
    return o;
  });
}
async function exportAdminWorkbook(request) {
  const mod = request.moduleKey;
  const property = request.property || {};
  const screens = request.screens;
  if (!MODS[mod] || !screens || typeof screens !== 'object') throw new Error('Choose a supported module to export.');

  const params = new URLSearchParams({
    'admin-export': '1',
    hotel: String(property.name || ''),
    code: String(property.propertyCode || ''),
    fo: String(property.frontOfficeRoomLimit || ''),
    pos: String(property.posOutletLimit || ''),
    bqt: String(property.banquetVenueLimit || '')
  });
  const frame = document.createElement('iframe');
  frame.id = 'frame-' + mod;
  frame.hidden = true;
  frame.title = MODS[mod].title + ' Excel export';
  const previousActive = active;
  active = mod;
  try {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('The Excel template took too long to load.')), 30000);
      frame.addEventListener('load', () => { clearTimeout(timer); resolve(); }, { once: true });
      frame.addEventListener('error', () => { clearTimeout(timer); reject(new Error('Could not load the Excel template.')); }, { once: true });
      frame.src = MODS[mod].src + '?' + params.toString();
      $('#frames').appendChild(frame);
    });

    const moduleWindow = frame.contentWindow;
    if (!moduleWindow || !moduleWindow.__fnBridge || !moduleWindow.__ids || typeof moduleWindow.__ids.buildWorkbook !== 'function') {
      throw new Error('The Excel workbook generator is not available for this module.');
    }

    const data = {};
    for (const screenKey of moduleOrder(mod)) {
      const screen = screens[screenKey];
      if (!screen || !Array.isArray(screen.rows)) throw new Error('Saved data is incomplete for ' + screenKey + '.');
      data[screenKey] = {
        rows: fromServerRows(mod, screenKey, screen.rows),
        notApplicable: screen.notApplicable === true
      };
    }

    moduleWindow.__fnBridge.importAll(data, {
      code: property.propertyCode,
      hotel: property.name
    });
    const workbook = await moduleWindow.__ids.buildWorkbook();
    const filePart = mod === 'fo' ? 'Front_Office' : moduleWindow.__ids.META.file;
    const safe = value => String(value || '').trim().replace(/[^\w\- ]+/g, '').replace(/\s+/g, '_');
    const propertyName = safe(property.name) || 'Hotel';
    const propertyCode = safe(property.propertyCode);
    const fileName = propertyName + (propertyCode ? '_' + propertyCode : '') + '_IDS_' + filePart + '_Module.xlsx';
    const savedRows = Object.values(screens).reduce((total, screen) => total + screen.rows.length, 0);
    return { blob: workbook.blob, fileName, savedRows };
  } finally {
    frame.remove();
    active = previousActive;
  }
}
function openServer() {
  $('#sApi').value = store.get(API_KEY) || apiBase();
  const id = identity();
  $('#sSub').textContent = 'Property ' + (id.code || '?') + ' · ' + (id.hotel || '') + ' · ' + (curEdition() ? EDITIONS[curEdition()].name : '') + (active ? ' · module: ' + MODS[active].title : ' · no module open');
  slog('Your account session is used for module data sync.'); $('#spanel').hidden = false;
}
async function srvRun(fn) {
  const b = ['#sTest', '#sSave', '#sLoad']; b.forEach(x => $(x).disabled = true); store.set(API_KEY, $('#sApi').value.trim());
  try { await fn(); } catch (e) { slog('FAILED\n' + e.message); } finally { b.forEach(x => $(x).disabled = false); }
}
async function srvTest() { slog('Connecting...'); const r = await api('GET', '/api/health'); if (r.s !== 200) throw new Error('API answered ' + r.s + ': ' + JSON.stringify(r.j)); slog('API and database are connected.'); }
async function srvSave() {
  if (!active) throw new Error('Open a module first.'); const mod = active;
  if (mod !== 'gs' && mod !== 'fo' && mod !== 'fin' && mod !== 'hr' && mod !== 'mnt' && mod !== 'pos' && mod !== 'acr' && mod !== 'hk' && mod !== 'bqt' && mod !== 'mm') throw new Error('Database saving is currently enabled for General Setup, Front Office, Point of Sale, Accounts Receivables, Financial Management, HR & Payroll, Housekeeping & Laundry, Banquets, Materials Management, and Maintenance Management.');
  slog('Reading the checked rows of ' + MODS[mod].title + '...');
  const ex = await askFrame('srv-export'); if (ex.err) throw new Error(ex.err);
  const screens = {}; let n = 0, bad = 0, lines = [];
  const have = {};      // screen key -> Map(column name -> Set of lower-cased values) of rows that will really be saved
  moduleOrder(mod).forEach(id => {
    const sc = moduleSchema(mod, id), s = ex.data[id] || { rows: [], bad: 0 };
    if (!sc) throw new Error('No server field mapping exists for ' + mod + '/' + id + '.');
    const k = mod + '/' + id;
    const all = toServerRows(mod, id, s.rows), deps = sc.fk.concat(sc.refs || []);   // a row is saved only if every row it depends on is saved too
    let rows = all;
    for (;;) {
      const n0 = rows.length, cur = rows;
      rows = cur.filter(r => deps.every(f => { const ph = f.parent === k ? { rows: cur } : have[f.parent]; return f.cols.every(c => r[c] === '' || r[c] == null) || (ph && ph.rows.some(pr => f.cols.every((c, i) => String(pr[f.pcols[i]] == null ? '' : pr[f.pcols[i]]).toLowerCase() === String(r[c] == null ? '' : r[c]).toLowerCase()))); }));
      if (rows.length === n0) break;
    }
    const dropped = all.length - rows.length;
    have[k] = { rows }; screens[id] = { rows, notApplicable: !!s.na }; n += rows.length; bad += (s.bad || 0) + dropped;
    if (rows.length || s.bad || dropped) lines.push('  ' + sc.sheet + ': ' + rows.length + ' to save' + (s.bad ? ', ' + s.bad + ' with errors NOT saved' : '') + (dropped ? ', ' + dropped + ' skipped because the row they depend on is not saved' : ''));
  });
  if (!n && !bad && !confirm('Nothing is filled in this module. Saving will EMPTY this module on the server for this property. Continue?')) { slog('Cancelled.'); return; }
  if (bad && !confirm(n + ' rows will be saved. ' + bad + ' rows have errors and will NOT be saved (they will also be removed from the server copy if saved before). Continue?')) { slog('Cancelled. Use "Check my entries" to fix the errors first.'); return; }
  if (!authed()) throw new Error('Your login session has expired. Sign in again.');
  if (moduleRevisions[mod] === null) {
    const current = await api('GET', '/api/sync/' + mod);
    if (current.s !== 200) throw new Error(current.j.error || 'Could not read the current ' + MODS[mod].title + ' version.');
    moduleRevisions[mod] = current.j.revision;
    const serverRows = Object.keys(current.j.screens || {}).reduce((sum, id) => sum + ((current.j.screens[id].rows || []).length), 0);
    if (serverRows && !confirm('The server already has ' + MODS[mod].title + ' data. Saving will replace that shared copy with the rows currently on this device. Continue?')) { slog('Cancelled.'); return; }
  }
  slog('Saving ' + n + ' rows...');
  const r = await api('PUT', '/api/sync/' + mod, { screens, revision: moduleRevisions[mod] });
  if (r.s === 401) throw new Error('Your login session has expired. Sign in again.');
  if (r.s !== 200) throw new Error(r.s === 422 ? 'The server refused some rows (nothing was saved):\n' + (r.j.errors || []).slice(0, 12).map(e => '  ' + ((moduleSchema(mod, e.screen) || {}).sheet || e.screen) + (e.row ? ' row ' + e.row : '') + ': ' + e.error).join('\n') : (r.j.error || r.s));
  moduleRevisions[mod] = r.j.revision;
  const fw = frameWin(); if (fw) fw.postMessage({ ids: 'suite', t: 'db-saved' }, '*');
  slog('SAVED to the server (property ' + identity().code + ', ' + MODS[mod].title + ').\n' + lines.join('\n') + '\nTotal rows saved: ' + n + (bad ? '\nRows skipped because of errors: ' + bad : ''));
}
async function saveModuleScreenFromFrame(source, request) {
  let result = { ok: false, error: 'Could not save this table.' };
  try {
    const moduleKey = String(request.module || '');
    if ((moduleKey !== 'gs' && moduleKey !== 'fo' && moduleKey !== 'fin' && moduleKey !== 'hr' && moduleKey !== 'mnt' && moduleKey !== 'pos' && moduleKey !== 'acr' && moduleKey !== 'hk' && moduleKey !== 'bqt' && moduleKey !== 'mm') || active !== moduleKey || !authed()) {
      throw new Error('Your login session has expired. Sign in again.');
    }
    const screenKey = String(request.screen || '');
    const schema = moduleSchema(moduleKey, screenKey);
    if (!schema) throw new Error('Unknown ' + MODS[moduleKey].title + ' table.');

    const ex = await askFrame('srv-export');
    if (ex.err) throw new Error(ex.err);
    const screen = ex.data && ex.data[screenKey];
    if (!screen) throw new Error('Could not read the current table data.');
    if (screen.bad) throw new Error('Fix the errors in this table before saving. Use "Check my entries" to review them.');

    if (moduleRevisions[moduleKey] === null) {
      const current = await api('GET', '/api/sync/' + moduleKey);
      if (current.s !== 200) throw new Error(current.j.error || 'Could not read the current ' + MODS[moduleKey].title + ' version.');
      moduleRevisions[moduleKey] = current.j.revision;
      const savedRows = current.j.screens && current.j.screens[screenKey] && current.j.screens[screenKey].rows || [];
      if (savedRows.length && !confirm('The server already has rows in "' + schema.sheet + '". Saving will replace only this table; other ' + MODS[moduleKey].title + ' tables will stay unchanged. Continue?')) {
        moduleRevisions[moduleKey] = null;
        result = { ok: false, cancelled: true };
        return;
      }
    }

    const response = await api('PUT', '/api/sync/' + moduleKey + '/' + encodeURIComponent(screenKey), {
      revision: moduleRevisions[moduleKey],
      rows: toServerRows(moduleKey, screenKey, screen.rows),
      notApplicable: !!screen.na
    });
    if (response.s === 401) throw new Error('Your login session has expired. Sign in again.');
    if (response.s !== 200) {
      const details = response.j.errors;
      throw new Error(response.j.error || (Array.isArray(details)
        ? details.slice(0, 8).map(item => (moduleSchema(moduleKey, item.screen) || schema).sheet + ': ' + item.error).join('\n')
        : 'Save failed (' + response.s + ').'));
    }
    moduleRevisions[moduleKey] = response.j.revision;
    result = { ok: true, saved: response.j.saved, revision: response.j.revision };
  } catch (error) {
    result = { ok: false, error: error.message || 'Could not save this table.' };
  } finally {
    if (source && source.postMessage) {
      source.postMessage({ ids: 'suite', t: 'module-save-next-result', rid: request.rid, ...result }, location.origin);
    }
  }
}
async function srvLoad() {
  if (!active) throw new Error('Open a module first.'); const mod = active;
  if (mod !== 'gs' && mod !== 'fo' && mod !== 'fin' && mod !== 'hr' && mod !== 'mnt' && mod !== 'pos' && mod !== 'acr' && mod !== 'hk' && mod !== 'bqt' && mod !== 'mm') throw new Error('Database loading is currently enabled for General Setup, Front Office, Point of Sale, Accounts Receivables, Financial Management, HR & Payroll, Housekeeping & Laundry, Banquets, Materials Management, and Maintenance Management.');
  const fw = frameWin(), bridge = fw && fw.__fnBridge;
  if (bridge && bridge.isDirty && bridge.isDirty() && !confirm('Loading from the database will replace unsaved ' + MODS[mod].title + ' changes. Continue?')) { slog('Cancelled.'); return; }
  if (!authed()) throw new Error('Your login session has expired. Sign in again.');
  slog('Loading...'); const r = await api('GET', '/api/sync/' + mod);
  if (r.s === 401) throw new Error('Your login session has expired. Sign in again.');
  if (r.s !== 200) throw new Error(r.j.error || r.s);
  const data = {}; let total = 0;
  Object.keys(r.j.screens).forEach(id => {
    const screen = r.j.screens[id], rows = screen.rows || [];
    data[id] = { rows: fromServerRows(mod, id, rows), notApplicable: !!screen.notApplicable };
    total += rows.length;
  });
  if (!total && !confirm('The server has no saved rows for this module. Clear all ' + MODS[mod].title + ' data currently on screen?')) { slog('Cancelled.'); return; }
  const ans = await askFrame('srv-import', { data, ident: { code: identity().code, hotel: identity().hotel } }); if (ans.err) throw new Error(ans.err);
  moduleRevisions[mod] = r.j.revision;
  slog('LOADED from the server (property ' + identity().code + ', ' + MODS[mod].title + ').\n' + Object.keys(ans.cnt || {}).map(id => '  ' + (moduleSchema(mod, id) || {}).sheet + ': ' + ans.cnt[id] + ' rows').join('\n') + '\nAll ' + MODS[mod].title + ' screens now match the server copy.');
}

function init() {
  if (new URLSearchParams(location.search).get('admin-export') === '1') return;
  const savedApi = store.get(API_KEY) || (location.protocol === 'http:' || location.protocol === 'https:' ? location.origin : 'http://localhost:3000');
  $('#sApi').value = savedApi;
  try { authContext = JSON.parse(sessionStorage.getItem('ids_suite_context') || 'null'); } catch (e) { authContext = null; }
  $('#loginForm').addEventListener('submit', async e => {
    e.preventDefault();
    const er = $('#lErr'), button = $('#lGo'), username = $('#lUser').value.trim().toLowerCase();
    const password = $('#lPass').value;
    if (!username || !password) {
      er.textContent = 'Enter your username and password.';
      er.hidden = false; return;
    }
    store.set(API_KEY, apiBase());
    $('#sApi').value = apiBase();
    button.disabled = true; er.hidden = true;
    try {
      const r = await api('POST', '/api/login', { username, password });
      if (r.s !== 200) throw new Error(r.j.error || 'Login failed.');
      setAuthContext(r.j);
      $('#lUser').value = ''; $('#lPass').value = ''; er.hidden = true; showApp();
    } catch (error) {
      er.textContent = error.message || 'Login failed.';
      er.hidden = false; $('#lPass').value = ''; $('#lPass').focus();
    } finally { button.disabled = false; }
  });
  document.querySelectorAll('.mod').forEach(b => b.onclick = () => select(b.dataset.mod));
  $('#mProg').onclick = () => pressT('btnProgressTop'); $('#mCheck').onclick = () => pressT('btnCheck'); $('#mGen').onclick = () => pressT('btnGen');
  $('#mMore').onclick = e => { e.stopPropagation(); $('#mMenu').hidden = !$('#mMenu').hidden; };
  document.querySelectorAll('#mMenu button').forEach(b => b.onclick = () => { $('#mMenu').hidden = true; pressT(b.dataset.t); });
  document.addEventListener('click', () => { $('#mMenu').hidden = true; });
  $('#ubSrv').onclick = openServer; $('#sClose').onclick = () => { $('#spanel').hidden = true; }; $('#sTest').onclick = () => srvRun(srvTest); $('#sSave').onclick = () => srvRun(srvSave); $('#sLoad').onclick = () => srvRun(srvLoad);
  $('#ubOut').onclick = logout; $('#ubUsers').onclick = () => { if (isIds()) openUsers(); }; $('#uClose').onclick = closeUsers; $('#uSave').onclick = saveUser; $('#uNew').onclick = () => fillForm(null); $('#ubVer').onclick = () => { if (isIds()) openPicker(); }; $('#vOk').onclick = () => closePicker(true); $('#vCancel').onclick = () => closePicker(false);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#upanel').hidden) closeUsers(); else if (e.key === 'Escape' && !$('#vpick').hidden) closePicker(false); });
  window.addEventListener('hashchange', () => { const k = (location.hash || '').replace('#', ''); if (authed() && MODS[k] && k !== active && allowedMods().has(k)) select(k); });
  if (authed()) {
    restoreAuthContext().then(showApp).catch(error => {
      clearAuthContext(); document.body.classList.add('locked');
      $('#lErr').textContent = error.message || 'Could not verify the server session.';
      $('#lErr').hidden = false;
    });
  } else { document.body.classList.add('locked'); setTimeout(() => $('#lUser').focus(), 0); }
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
}
window.__idsAdminExport = exportAdminWorkbook;
window.__suite = { select, logout, MODS, EDITIONS, visible: () => [...allowedMods()], role };
init();
})();
