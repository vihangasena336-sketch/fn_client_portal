/* IDS NEXT - "Upload your own Excel file" for General Setup / POS table screens.
   Reads a customer .xlsx locally, lets the user map its columns to the IDS fields, previews, then adds rows
   (same result as Paste from Excel). Nothing is guessed: unmapped IDS fields stay blank and are flagged by validation. */
(function () {
'use strict';
const A = () => window.__idsApi, $ = (s, r) => (r || document).querySelector(s);
const norm = s => String(s == null ? '' : s).toLowerCase().replace(/#/g, 'no').replace(/%/g, 'pct').replace(/[^a-z0-9]/g, '');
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

let X = null;
function targets(m) { const a = A(); return a.ent(m).filter(i => !a.hasDerived(m, m.cols[i])); }
function autoMapT(m, headers) {
  const a = A(), nh = headers.map(norm), used = new Set(), map = {};
  const T = targets(m);
  T.forEach(ci => { const h = norm(a.dynHdr(m, ci)); const i = nh.findIndex((x, ix) => x && x === h && !used.has(ix)); if (i >= 0) { map[ci] = i; used.add(i); } });
  T.forEach(ci => { if (map[ci] != null) return; const h = norm(a.dynHdr(m, ci)); if (h.length < 4) return; const i = nh.findIndex((x, ix) => x && !used.has(ix) && (x.includes(h) || h.includes(x)) && x.length >= 4); if (i >= 0) { map[ci] = i; used.add(i); } });
  return map;
}
function convertCell(m, c, row, raw) {
  const a = A(); let t = String(raw == null ? '' : raw).trim().replace(/^"|"$/g, '');
  if (c.k === 'time') { if (/^\d*\.?\d+$/.test(t) && +t >= 0 && +t < 1) { const mins = Math.round(+t * 1440); t = String(Math.floor(mins / 60)).padStart(2, '0') + ':' + String(mins % 60).padStart(2, '0'); } else { const x = /^(\d{1,2})[:.](\d{2})/.exec(t); if (x) t = String(x[1]).padStart(2, '0') + ':' + x[2]; } }
  else if (c.k === 'dec' || c.k === 'int') { t = t.replace(/,/g, ''); if (c.pct) t = t.replace('%', ''); }
  else if (c.k === 'date') t = a.toIsoDate(t);
  else if (c.k === 'color') t = a.normColor(t);
  else if (c.k === 'list') { const hit = a.optsOf(m, c, row).find(o => o.toLowerCase() === t.toLowerCase()); if (hit) t = hit; }
  return t;
}
function open(modId) {
  const a = A(), m = a.BY[modId];
  const html = `<p class="note">Choose an Excel (.xlsx) file from your own system. You will match its columns to the IDS fields and see a preview before anything is added. The file stays on this computer.</p><input type="file" id="upFile" accept=".xlsx"><div id="upBody"></div>`;
  a.openModal(`Upload Excel: ${m.sheet}`, html, [{ t: 'Cancel' }, { t: 'Add rows', primary: 1, f: () => addRows(m) }], true);
  $('#upFile').onchange = async e => {
    const f = e.target.files[0]; if (!f) return; const body = $('#upBody');
    try { if (f.size > 25 * 1024 * 1024) throw new Error('File is larger than 25 MB.'); const sheets = await parseXlsx(await f.arrayBuffer());
      let si = 0, best = -1; sheets.forEach((sh, i) => { if (sh.rows.length > best) { best = sh.rows.length; si = i; } });
      X = { m, name: f.name, sheets, si, hdr: guessHeader(sheets[si].rows), map: {} }; X.map = autoMapT(m, hdrs()); paint(); }
    catch (err) { X = null; body.innerHTML = `<div class="info bad-banner"><b>${a.esc(err.message || err)}</b></div>`; }
  };
}
const hdrs = () => (X.sheets[X.si].rows[X.hdr] || []).map(x => String(x == null ? '' : x).trim());
function paint() {
  const a = A(), m = X.m, body = $('#upBody'), H = hdrs(), rows = X.sheets[X.si].rows.slice(X.hdr + 1).filter(r => r && r.some(x => String(x || '').trim() !== ''));
  const T = targets(m);
  const opt = (sel) => `<option value="">— not in my file —</option>` + H.map((h, i) => h ? `<option value="${i}" ${sel === i ? 'selected' : ''}>${a.esc(h)} (col ${i + 1})</option>` : '').join('');
  body.innerHTML = `<p style="margin-top:10px"><b>${a.esc(X.name)}</b> — ${rows.length} data row(s).
    ${X.sheets.length > 1 ? `Sheet <select id="upSheet">${X.sheets.map((s, i) => `<option value="${i}" ${i === X.si ? 'selected' : ''}>${a.esc(s.name)}</option>`).join('')}</select>` : ''}
    Header is on row <input id="upHdr" type="number" min="1" value="${X.hdr + 1}" style="width:60px"></p>
    <table class="formtable" style="width:100%"><thead><tr><th>IDS field</th><th>Your file's column</th></tr></thead><tbody>${T.map(ci => `<tr><td>${a.esc(a.dynHdr(m, ci))}${m.cols[ci].req ? ' <span class="req">*</span>' : ''}</td><td><select data-up="${ci}">${opt(X.map[ci])}</select></td></tr>`).join('')}</tbody></table>
    <p class="note" style="margin-top:8px">Fields marked * are mandatory. A field left as "not in my file" stays blank and will be reported by Check my entries. Values are never guessed.</p>
    <p class="help-label">Preview (first 5 rows)</p><div style="overflow:auto"><table class="formtable"><thead><tr>${T.map(ci => `<th>${a.esc(a.dynHdr(m, ci))}</th>`).join('')}</tr></thead><tbody>${rows.slice(0, 5).map(r => `<tr>${T.map(ci => `<td>${a.esc(X.map[ci] != null ? String(r[X.map[ci]] == null ? '' : r[X.map[ci]]) : '')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  body.querySelectorAll('[data-up]').forEach(s => s.onchange = () => { X.map[+s.dataset.up] = s.value === '' ? null : +s.value; paint(); });
  const sh = $('#upSheet'); if (sh) sh.onchange = () => { X.si = +sh.value; X.hdr = guessHeader(X.sheets[X.si].rows); X.map = autoMapT(m, hdrs()); paint(); };
  $('#upHdr').onchange = e => { X.hdr = Math.max(0, (+e.target.value || 1) - 1); X.map = autoMapT(m, hdrs()); paint(); };
}
function addRows(m) {
  const a = A(); if (!X) { a.toast('Choose a file first.'); return false; }
  if (!Object.values(X.map).some(v => v != null)) { a.toast('Match at least one column first.'); return false; }
  const d = a.S.data[m.id], T = targets(m); let added = 0;
  const rows = X.sheets[X.si].rows.slice(X.hdr + 1).filter(r => r && r.some(x => String(x || '').trim() !== ''));
  for (const src of rows) {
    if (d.rows.filter(r => a.isUsed(m, r.v)).length + added >= m.max) { a.toast(`Stopped: maximum ${m.max} rows.`); break; }
    const r = a.blank(m);
    T.forEach(ci => { if (X.map[ci] != null) r.v[ci] = convertCell(m, m.cols[ci], r, src[X.map[ci]]); });
    if (added === 0) d.rows = d.rows.filter(x => a.isUsed(m, x.v));
    d.rows.push(r); added++;
  }
  d.notApplicable = false; d.page = Math.floor((d.rows.length - 1) / a.PAGE); a.UI.showAll[m.id] = true; a.render(); a.renderSide(); a.saveSoon();
  a.toast(`${added} row(s) added. Please review any red cells.`); X = null; return true;
}
window.IDS_UPLOAD = { open, supports: id => { const m = A().BY[id]; return !!m && !m.link && !m.form && id !== 'menu_master'; } };
})();
