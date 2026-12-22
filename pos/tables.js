/* IDS NEXT POS - Quick Add Multiple Tables (Restaurant Table Master). Same workflow as Front Office "Quick Add Multiple Rooms":
   enter outlet + starting number + count, review a preview (covers / location can be changed per table), then confirm.
   Duplicate outlet+table numbers are skipped; existing rows are never changed. */
(function () {
'use strict';
const A = () => window.__idsApi, $ = (s, r) => (r || document).querySelector(s);
let prepared = [];
function render() {
  const a = A(), m = a.BY.table_master, outs = a.optsOf(m, m.cols[a.colIdx(m, 'L')], null);
  return `<section class="room-bulk" aria-label="Bulk table creation">
    <div class="room-bulk-head"><div><h3>Quick Add Multiple Tables</h3><p>Choose the outlet, the first table number and how many tables. You can change Maximum Covers and Location View for individual tables in the preview.</p></div><span class="help-tag">BULK ENTRY</span></div>
    <div class="room-bulk-grid">
      <label>Outlet<select id="tbOutlet"><option value="">${outs.length ? 'Select outlet' : 'Add outlets first'}</option>${outs.map(x => `<option value="${a.esc(x)}">${a.esc(x)}</option>`).join('')}</select></label>
      <label>Prefix (optional)<input id="tbPrefix" type="text" maxlength="3" placeholder="e.g. T"></label>
      <label>Starting Table No.<input id="tbStart" type="text" maxlength="5" placeholder="e.g. 1" inputmode="numeric"></label>
      <label>Number of Tables<input id="tbCount" type="number" min="1" max="${m.max}" value="10"></label>
      <label>Maximum Covers<input id="tbCovers" type="number" min="0" max="99" placeholder="e.g. 4"></label>
      <label>Location View<input id="tbLoc" type="text" maxlength="30" placeholder="e.g. Left Side"></label>
    </div>
    <div class="room-bulk-foot"><span id="tbInfo" class="count">Enter starting table number and count.</span><button class="btn primary" id="bPrepareTables" type="button">Prepare Table Preview</button></div>
    <div id="tbPreview" class="room-bulk-preview"></div>
    <p class="room-bulk-note">This screen holds up to ${m.max} tables in total (the IDS template's own limit). Duplicate outlet + table numbers are skipped; existing records are never changed. Table # (prefix + number) can be at most 5 characters.</p>
  </section>`;
}
function bind(panel) {
  const a = A(), m = a.BY.table_master, d = a.S.data[m.id], toast = a.toast;
  const g = id => $('#' + id, panel); prepared = [];
  const info = g('tbInfo'), box = g('tbPreview');
  const upd = () => { const n = parseInt(g('tbCount').value || '0', 10) || 0, s = g('tbStart').value.trim(), p = g('tbPrefix').value.trim().toUpperCase();
    info.textContent = /^\d+$/.test(s) && n ? `Sequence: ${p}${s} to ${p}${+s + n - 1} (${n} tables)` : 'Enter a numeric starting table number and table count.'; prepared = []; box.innerHTML = ''; };
  ['tbPrefix', 'tbStart', 'tbCount', 'tbCovers', 'tbLoc', 'tbOutlet'].forEach(i => { const e = g(i); e && e.addEventListener('input', upd); });
  g('bPrepareTables').onclick = () => {
    const outlet = g('tbOutlet').value.trim(), pre = g('tbPrefix').value.trim().toUpperCase(), sTxt = g('tbStart').value.trim(), n = parseInt(g('tbCount').value || '0', 10);
    const cov = g('tbCovers').value.trim(), loc = g('tbLoc').value.trim();
    if (!outlet) { toast('Select an Outlet first.'); g('tbOutlet').focus(); return; }
    if (!/^\d+$/.test(sTxt)) { toast('Enter a numeric starting table number.'); g('tbStart').focus(); return; }
    if (!Number.isInteger(n) || n < 1) { toast('Enter the number of tables (1 or more).'); g('tbCount').focus(); return; }
    if (!/^[A-Z0-9]*$/.test(pre)) { toast('Prefix can contain letters and digits only.'); g('tbPrefix').focus(); return; }
    const first = parseInt(sTxt, 10), longest = pre + String(first + n - 1);
    if (longest.length > 5 || (pre + sTxt).length > 5) { toast(`Table # can be at most 5 characters; ${longest} is too long. Shorten the prefix or the numbers.`); return; }
    if (!/^\d+$/.test(cov) || +cov > 99) { toast('Enter Maximum Covers (0 to 99).'); g('tbCovers').focus(); return; }
    if (!loc || loc.length > 30) { toast('Enter Location View (up to 30 characters). You can change it per table in the preview.'); g('tbLoc').focus(); return; }
    const L = a.colIdx(m, 'L'), M = a.colIdx(m, 'M');
    const exist = new Set(a.rowsOf(m).map(r => (String(r.v[L] || '').trim() + '|' + String(r.v[M] || '').trim()).toLowerCase()));
    prepared = Array.from({ length: n }, (_, i) => pre + String(first + i)).filter(t => !exist.has((outlet + '|' + t).toLowerCase())).map(t => ({ t, cov, loc }));
    const dup = n - prepared.length;
    if (!prepared.length) { box.innerHTML = '<p class="room-bulk-note">All these tables already exist for this outlet. Nothing to add.</p>'; return; }
    const cur = a.rowsOf(m).length;
    box.innerHTML = `<div class="room-bulk-preview-head"><b>Review ${prepared.length} new table(s) for ${a.esc(outlet)}</b><span class="count">${dup} duplicate(s) skipped</span></div>
      ${cur + prepared.length > m.max ? `<div class="info bad-banner"><b>Too many tables: this screen allows ${m.max} and ${cur} are already entered. Reduce the count to ${Math.max(0, m.max - cur)} or less.</b></div>` : ''}
      <div class="room-bulk-preview-table"><table><thead><tr><th>Table #</th><th>Maximum Covers</th><th>Location View (change only if different)</th></tr></thead><tbody>${prepared.map((r, i) => `<tr><td>${a.esc(r.t)}</td><td><input class="tb-cov" data-i="${i}" type="number" min="0" max="99" value="${a.esc(r.cov)}"></td><td><input class="tb-loc" data-i="${i}" type="text" maxlength="30" value="${a.esc(r.loc)}"></td></tr>`).join('')}</tbody></table></div>
      <div class="room-bulk-foot"><span class="count">Change a table only if it differs from the values above.</span><button class="btn primary" id="bConfirmTables" type="button">Confirm &amp; Generate ${prepared.length} Tables</button></div>`;
    g('bConfirmTables').onclick = () => {
      const covs = [...box.querySelectorAll('.tb-cov')], locs = [...box.querySelectorAll('.tb-loc')];
      for (let i = 0; i < prepared.length; i++) {
        if (!/^\d+$/.test(covs[i].value.trim()) || +covs[i].value > 99) { toast(`Table ${prepared[i].t}: Maximum Covers must be 0 to 99.`); covs[i].focus(); return; }
        const l = locs[i].value.trim(); if (!l || l.length > 30) { toast(`Table ${prepared[i].t}: Location View is required (up to 30 characters).`); locs[i].focus(); return; }
      }
      const curN = a.rowsOf(m).length;
      if (curN + prepared.length > m.max) { toast(`Cannot add ${prepared.length} tables. This screen allows ${m.max} and ${curN} are already entered.`); return; }
      if (!confirm(`Add ${prepared.length} table(s) to outlet ${outlet}? Existing tables will not be changed.`)) return;
      d.notApplicable = false;
      d.rows = d.rows.filter(x => a.isUsed(m, x.v));
      prepared.forEach((r, i) => { const row = a.blank(m); row.v[L] = outlet; row.v[M] = r.t; row.v[a.colIdx(m, 'N')] = covs[i].value.trim(); row.v[a.colIdx(m, 'O')] = locs[i].value.trim(); d.rows.push(row); });
      const added = prepared.length; prepared = []; d.page = Math.floor((d.rows.length - 1) / a.PAGE); a.UI.showAll[m.id] = true; a.render(); a.renderSide(); a.saveSoon(); toast(`${added} table(s) added.`);
    };
  };
}
window.IDS_TABLES = { render, bind };
})();
