// Version selection: picker after login, module visibility per version, add-ons, persistence, hidden-module data kept, mobile.
const L = require('./lib.js');
(async () => {
  const { b, ctx, p, errs } = await L.open(); let pass = 0, fail = 0; const ok = (n, c, x) => { if (c) { pass++; console.log('PASS', n); } else { fail++; console.log('FAIL', n, x || ''); } };
  const vis = () => p.evaluate(() => [...document.querySelectorAll('.mod')].filter(b => !b.hidden && b.offsetParent).map(b => b.dataset.mod));
  const G = ['gs', 'fo', 'pos', 'acr', 'mm'], E = [...G, 'bqt', 'fin', 'hk', 'hr'], P = [...E, 'mnt'];
  const same = (a, c) => JSON.stringify([...a].sort()) === JSON.stringify([...c].sort());
  await L.login(p, 'Ver Hotel', 'VER', null);
  await p.waitForSelector('#vpick:not([hidden])');
  ok('V1 picker appears after first login, no Cancel', await p.locator('#vCancel').isHidden() && await p.locator('#vOpts .vopt').count() === 3);
  ok('V2 Continue disabled until a version is chosen', await p.locator('#vOk').isDisabled());
  await p.click('#vOpts .vopt[data-ed="genie"]');
  ok('V3 Genie offers 5 add-on choices incl. Finance', await p.locator('#vAddList label').count() === 5 && /Financial/.test(await p.locator('#vAddList').innerText()));
  await L.ok(p); await p.waitForTimeout(200);
  ok('V4 Genie shows GS, FO, POS, ACR, Materials only', same(await vis(), G), JSON.stringify(await vis()));
  ok('V5 version chip shows Genie', /Genie/.test(await p.locator('#ubVer').innerText()));
  // add-on Finance for Genie
  await p.click('#ubVer'); ok('V6 Cancel visible when changing', await p.locator('#vCancel').isVisible());
  await p.locator('#vAddList label', { hasText: 'Financial' }).locator('input').check(); await L.ok(p); await p.waitForTimeout(200);
  ok('V7 Genie + Finance add-on shows 6 modules', same(await vis(), [...G, 'fin']), JSON.stringify(await vis()));
  await p.click('.mod[data-mod="fin"]'); await p.waitForTimeout(300);
  ok('V8 Finance module opens', await p.locator('#frame-fin').count() === 1 && /FINANCIAL/.test(await p.locator('#mhead').innerText()));
  // reload keeps choice
  await p.reload(); await p.waitForTimeout(500);
  ok('V9 version + add-on survive reload (no picker)', same(await vis(), [...G, 'fin']) && await p.locator('#vpick').isHidden());
  // Express
  await p.click('#ubVer'); await p.click('#vOpts .vopt[data-ed="express"]');
  ok('V10 Express add-on list only Maintenance', await p.locator('#vAddList label').count() === 1 && /Maintenance/.test(await p.locator('#vAddList').innerText()));
  await L.ok(p); await p.waitForTimeout(200);
  ok('V11 Express shows Genie + Banquets, Finance, HR, Housekeeping', same(await vis(), E), JSON.stringify(await vis()));
  // Professional: all, no add-ons
  await p.click('#ubVer'); await p.click('#vOpts .vopt[data-ed="professional"]');
  ok('V12 Professional has no add-on section', await p.locator('#vAdd').isHidden());
  await L.ok(p); await p.waitForTimeout(200); ok('V13 Professional shows all 10', same(await vis(), P));
  // Cancel keeps previous
  await p.click('#ubVer'); await p.click('#vOpts .vopt[data-ed="genie"]'); await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  ok('V14 Esc cancels the change', same(await vis(), P) && /Professional/.test(await p.locator('#ubVer').innerText()));
  // hiding the active module moves to a visible one; data kept
  await p.click('.mod[data-mod="hr"]'); const f = p.frameLocator('#frame-hr'); await f.locator('#side button').first().waitFor();
  await f.locator('#side button').first().click(); await f.locator('#bPaste').click(); await f.locator('#pasteBox').fill('FED\tFederal Bank\tFedBank\tAddr\t\tCity\tState\t560001\tIndia\t8000000000\t\t\t'); await f.locator('#mFoot button.primary').click(); await p.waitForTimeout(400);
  const hadRows = await f.locator('#cnt').innerText();
  await p.click('#ubVer'); await p.click('#vOpts .vopt[data-ed="genie"]'); await L.ok(p); await p.waitForTimeout(300);
  ok('V15 active module hidden -> moves to a visible module', G.includes(await p.evaluate(() => location.hash.slice(1))), await p.evaluate(() => location.hash));
  ok('V16 hidden module cannot be opened by URL hash', await (async () => { await p.evaluate(() => { location.hash = '#hr'; }); await p.waitForTimeout(300); return (await p.evaluate(() => document.querySelector('.mod.on').dataset.mod)) !== 'hr' && !(await p.locator('#frame-hr.on').count()); })() && same(await vis(), G));
  const draft = await p.evaluate(() => localStorage.getItem('ids_hr_draft_v1')); ok('V17 hidden module keeps its saved data', !!draft && /FED/.test(draft));
  await p.click('#ubVer'); await p.click('#vOpts .vopt[data-ed="express"]'); await L.ok(p); await p.waitForTimeout(300);
  await p.click('.mod[data-mod="hr"]'); const f2 = p.frameLocator('#frame-hr'); await f2.locator('#side button').first().waitFor(); await f2.locator('#side button').first().click(); await p.waitForTimeout(300);
  ok('V18 data is back when the module is shown again', /FED/.test(await f2.locator('#panel').innerText() + await f2.locator('#panel input').first().inputValue().catch(() => '')) || /1 row/.test(await f2.locator('#cnt').innerText()), await f2.locator('#cnt').innerText());
  // logout/login keeps version; new browser profile asks again
  await p.click('#ubOut'); await p.waitForTimeout(700); await L.login(p, 'Ver Hotel', 'VER', null); await p.waitForTimeout(400);
  ok('V19 login again keeps the chosen version (no picker)', await p.locator('#vpick').isHidden() && same(await vis(), E));
  // mobile
  await p.setViewportSize({ width: 390, height: 800 }); await p.click('#ubVer'); await p.waitForTimeout(200);
  const sw = await p.evaluate(() => document.documentElement.scrollWidth); ok('V20 picker fits 390px phone', sw <= 392, sw);
  await p.screenshot({ path: '/tmp/ver_mobile.png' }); await p.keyboard.press('Escape');
  ok('V21 no JS errors', errs.length === 0, errs.join('|'));
  await b.close(); console.log(`${pass} pass ${fail} fail`); process.exit(fail ? 1 : 0);
})();
