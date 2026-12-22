const { chromium } = require('/opt/node-tools/node_modules/playwright');
exports.open = async (opts={}) => {
  const b = await chromium.launch(); const ctx = await b.newContext(Object.assign({viewport:{width:1440,height:900},acceptDownloads:true},opts)); const p = await ctx.newPage();
  const errs=[]; p.on('pageerror',e=>errs.push('PAGEERR '+e.message)); p.on('console',m=>{ if(m.type()==='error') errs.push('CONSOLE '+m.text()) });
  ctx.errs=errs; return {b,ctx,p,errs};
};
exports.login = async (p, hotel='Test Hotel', code='TST', edition='professional', user='IDS') => {
  await p.goto(process.env.BASE||'http://localhost:8765/index.html');
  await p.fill('#lHotel',hotel); await p.fill('#lCode',code); await p.fill('#lUser',user); await p.fill('#lPass','dbshipment'); await p.click('#lGo');
  if (edition) { await p.waitForSelector('#vpick:not([hidden]), .mod:not([hidden])'); if (await p.locator('#vpick:not([hidden])').count()) { await p.click('#vOpts .vopt[data-ed="' + edition + '"]'); await exports.ok(p); } }
};

exports.ok = async (p, n = 500) => { for (const i of await p.locator('#vLic input').all()) { if (!(await i.inputValue())) await i.fill(String(n)); } await p.click('#vOk'); };

exports.seed = async (p, code, users) => { await p.evaluate(([code, users]) => { const a = JSON.parse(localStorage.getItem('ids_suite_users') || '[]'); users.forEach(u => a.push(Object.assign({ first: u.u, last: 'Test', desig: 'Tester', exp: '2099-12-31', blocked: false, mods: [], prop: code }, u))); localStorage.setItem('ids_suite_users', JSON.stringify(a)); }, [code, users]); };
