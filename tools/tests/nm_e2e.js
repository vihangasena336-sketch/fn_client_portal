// End-to-end test of the six added modules: generate valid sample rows from each module's config, enter them through the real UI
// (paste / typing), run "Check my entries", generate the Excel, and write the expected cell values for verify_new.py.
const L = require('./lib.js'), fs = require('fs');
const KEY = process.argv[2], EMP = +(process.argv[3] || 3), ROWS = 3;
const src = fs.readFileSync(`${__dirname}/../suite/${KEY}/config.js`, 'utf8');
const CFG = new Function('window', src + '; return window.IDS_CONFIG;')({});
const PAL = ['#FF0000', '#FFA500', '#FFFF00', '#92D050', '#00B050', '#9DC3E6', '#0070C0', '#7030A0', '#FF99CC', '#996633', '#A6A6A6', '#000000'];
const BY = {}; CFG.modules.forEach(m => BY[m.id] = m);
const col = (m, l) => m.cols.findIndex(c => c.c === l);
const pad = (n, w) => String(n).padStart(w, '0');
function txt(m, c, r) {
  if (c.email || c.emails) return `user${r + 1}@test.com`;
  if (/currency/i.test(c.h) && c.min === 3 && c.max === 3) return 'INR';
  if (c.starts) return c.starts + pad(r + 1, (c.min || 7) - c.starts.length);
  if (m.id === 'chart_of_accounts' && c.c === 'B') return '1110000' + (r + 1);
  const min = c.min || 1, max = c.max || 30, suf = String(r + 1);
  let head = c.h.replace(/[^A-Za-z]/g, '') || 'Item'; head = head.slice(0, Math.max(0, Math.min(10, max - suf.length)));
  let s = head + suf; while (s.length < min) s += 'x';
  return s.slice(0, max);
}
function genRows(m, n) {
  const rows = [];
  for (let r = 0; r < n; r++) {
    const v = [];
    m.cols.forEach((c, ci) => {
      if (c.k === 'formula') { v.push(''); return; }
      if (!c.req && r % 2 === 1) { v.push(''); return; }       // every second row leaves the optional cells empty
      let x = '';
      if (c.k === 'list') {
        if (c.opts) x = c.opts[r % c.opts.length];
        else if (c.ref) {
          const sm = BY[c.ref[0]], si = col(sm, c.ref[1]);
          let pool = (GEN[sm.id] || []).map(q => q[si]).filter(Boolean);
          if (c.refBy) { const by = v[col(m, c.refBy)], bi = col(sm, c.refByCol); pool = (GEN[sm.id] || []).filter(q => q[bi] === by).map(q => q[si]).filter(Boolean); }
          pool = [...new Set(pool)]; x = pool.length ? pool[r % pool.length] : '';
        }
      } else if (c.k === 'int') {
        let lo = c.min != null ? Math.max(c.min, 1) : 1; x = String(Math.min(lo + r, c.max != null ? c.max : lo + 1000));
        if (m.id === 'item_groups' && c.c === 'L') x = String(101 + r);
      } else if (c.k === 'dec') { x = String(Math.min((c.min || 0) + 10.5 + r, c.max != null ? c.max : 1e12)); }
      else if (c.k === 'time') x = pad(7 + r, 2) + ':30';
      else if (c.k === 'date') x = `2015-06-${pad((r % 27) + 1, 2)}`;
      else if (c.k === 'color') x = PAL[r % PAL.length];
      else x = txt(m, c, r);
      v.push(x);
    });
    (m.rules || []).forEach(q => { if (q.t === 'prefix') {       // item code must start with the Group Code of the chosen group
      const sm = BY[q.mod], g = (GEN[sm.id] || []).find(z => z[col(sm, q.key)] === v[col(m, q.by)]); if (g) v[col(m, q.col)] = String(+g[col(sm, q.ret)] * 100000 + r + 1); } });
    rows.push(v);
  }
  return rows;
}
const GEN = {};
const expect = {};   // sheet -> [{cell,v,t}]
const wrap = (b, ...a) => b;
(async () => {
  const { b, ctx, p, errs } = await L.open(); await L.login(p, 'Hotel Test', 'TST');
  await p.click(`.mod[data-mod="${KEY}"]`); const f = p.frameLocator('#frame-' + KEY); await f.locator('#side button').first().waitFor({ timeout: 10000 });
  let fail = 0; const ok = (c, m) => { if (!c) { fail++; console.log('FAIL', m); } };
  const nav = async id => { const i = CFG.modules.findIndex(m => m.id === id); await f.locator('#side button').nth(i).click(); await p.waitForTimeout(120); };
  const isoToPaste = (s, r) => r % 2 === 0 ? s.split('-').reverse().join('-') : s;     // exercise both dd-mm-yyyy and ISO paste formats
  for (const m of CFG.modules) {
    if (m.link) continue;
    const n = (KEY === 'hr' && m.id === 'employee_master_1') ? EMP : ROWS;
    GEN[m.id] = genRows(m, n);
    await nav(m.id);
    const E = m.cols.map((c, i) => i).filter(i => m.cols[i].k !== 'formula');
    await f.locator('#bPaste').click();
    await f.locator('#pasteBox').fill(GEN[m.id].map((row, r) => E.map(i => m.cols[i].k === 'date' && row[i] ? isoToPaste(row[i], r) : row[i]).join('\t')).join('\n'));
    await f.locator('#mFoot button.primary').click(); await p.waitForTimeout(150);
    const got = await f.locator('#cnt').innerText();
    ok(new RegExp(`^${n} rows? entered`).test(got), `${m.id}: ${got}`);
  }
  // link screens (Employee Master 2 / 3): type into the real inputs for the first rows, set the rest through the page API
  for (const m of CFG.modules.filter(x => x.link)) {
    GEN[m.id] = genRows(m, EMP);
    await nav(m.id);
    const nrows = await f.locator('#panel tr[data-r]').count(); ok(nrows >= Math.min(EMP, 20), `${m.id}: link rows ${nrows}`);
    for (let r = 0; r < Math.min(EMP, 3); r++) {
      const tr = f.locator('#panel tr[data-r]').nth(r);
      for (let ci = 0; ci < m.cols.length; ci++) {
        const c = m.cols[ci]; if (c.k === 'formula' || !GEN[m.id][r][ci]) continue;
        const inp = tr.locator(`[data-ci="${ci}"]`), tag = await inp.evaluate(e => e.tagName);
        if (tag === 'SELECT') await inp.selectOption(GEN[m.id][r][ci]); else await inp.fill(GEN[m.id][r][ci]);
        await inp.blur();
      }
    }
    if (EMP > 3) await f.locator('body').evaluate((_, a) => { const api = window.__idsApi, mm = api.BY[a.id], rows = api.rowsOf(mm); rows.forEach((row, i) => { if (i >= 3 && a.rows[i]) a.rows[i].forEach((x, ci) => { row.v[ci] = x; }); }); api.render(); api.saveSoon(); }, { id: m.id, rows: GEN[m.id] });
  }
  // validate
  await f.locator('#btnCheck').dispatchEvent('click'); await p.waitForTimeout(500);
  const bad = await f.locator('#mBody').innerText().catch(() => ''); const toast = await f.locator('#toast').innerText().catch(() => '');
  if (/need attention|issue/i.test(bad) && bad.length > 5) { console.log('CHECK ERRORS:\n' + bad.slice(0, 1500)); fail++; }
  else console.log('check:', toast);
  // generate
  await f.locator('#btnGen').dispatchEvent('click'); await f.locator('#mFoot button.primary').click();
  const dlp = p.waitForEvent('download'); await f.locator('#mFoot button:has-text("Download")').click(); const d = await dlp;
  const out = `/tmp/nm_${KEY}.xlsx`; await d.saveAs(out); console.log('downloaded', d.suggestedFilename());
  // expected values
  for (const m of CFG.modules) {
    const items = [];
    GEN[m.id].forEach((row, r) => m.cols.forEach((c, ci) => {
      if (c.k === 'formula' || row[ci] === '' || row[ci] == null) return;
      const cell = c.c + (m.start + r); let v = row[ci], t = 's';
      if (c.k === 'int' || c.k === 'dec') { v = +v; t = 'n'; } else if (c.k === 'date') t = 'd'; else if (c.k === 'time') t = 'tm'; else if (c.k === 'color') { t = 'c'; v = v.slice(1); }
      else if (/^(0|[1-9]\d{0,14})$/.test(v)) { v = +v; t = 'n'; }
      items.push({ cell, v, t });
    }));
    expect[m.sheet] = { items, n: GEN[m.id].length, start: m.start, max: m.max, cols: m.cols.map(c => [c.c, c.k]) };
  }
  // helper values for formula checks
  const em1 = BY['employee_master_1'];
  const extra = {};
  if (em1) { extra.names = GEN['employee_master_1'].map(r => [r[col(em1, 'B')], [r[col(em1, 'C')], r[col(em1, 'D')], r[col(em1, 'E')], r[col(em1, 'F')]].join(' ')]); }
  fs.writeFileSync(`/tmp/nm_${KEY}_expect.json`, JSON.stringify({ sheets: expect, extra }));
  await b.close(); console.log(errs.join('\n') || 'no js errors'); console.log(fail ? 'FAILS ' + fail : 'UI OK');
  process.exit(fail ? 1 : 0);
})();
