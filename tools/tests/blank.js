const L=require('./lib.js');(async()=>{const {b,p,errs}=await L.open();await L.login(p,'Hotel Alpha','ALP');await p.click('.mod[data-mod=pos]');const f=p.frameLocator('#frame-pos');await f.locator('#side button').first().waitFor();p.on('dialog',d=>d.accept());
const fr=p.frames().find(x=>x.url().includes('/pos/'));
const nav=async n=>{await f.locator('#side button').nth(n-1).click();await p.waitForTimeout(250)};
const paste=async rows=>{await f.locator('#bPaste').click();await f.locator('#pasteBox').fill(rows.map(r=>r.join('\t')).join('\n'));await f.locator('#mFoot button.primary').click();await p.waitForTimeout(250)};
const st=async(id)=>fr.evaluate(id=>{const A=window.__idsApi,m=A.BY[id],d=A.S.data[id];return {total:d.rows.length,used:d.rows.filter(r=>A.isUsed(m,r.v)).length,blankIdx:d.rows.map((r,i)=>A.isUsed(m,r.v)?-1:i).filter(i=>i>=0)}},id);
await nav(1);await paste([['COF','Coffee Shop','CoffeeShop','Normal','Yes','Yes','Nearer','1','F&B Service','Coffee Shop','Yes','No','Yes']]);
await nav(11);await paste([['MKT','Main Kitchen','MainKitchn']]);
console.log('menu_master before',JSON.stringify(await st('menu_master')),'table_master before',JSON.stringify(await st('table_master')));
// table master quick add
await nav(10);await p.waitForTimeout(300);console.log('table_master opened',JSON.stringify(await st('table_master')));
await f.locator('#tbQuick, button:has-text("Quick add")').first().click().catch(e=>console.log('no quick btn'));await p.waitForTimeout(400);
console.log(await f.locator('#tbPrefix, [id^=tb]').evaluateAll(a=>a.map(e=>e.id).join(',')));
await b.close()})();
