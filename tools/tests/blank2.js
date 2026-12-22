const L=require('./lib.js');(async()=>{const {b,p,errs}=await L.open();await L.login(p,'Hotel Alpha','ALP');await p.click('.mod[data-mod=pos]');const f=p.frameLocator('#frame-pos');await f.locator('#side button').first().waitFor();p.on('dialog',d=>d.accept());
const fr=p.frames().find(x=>x.url().includes('/pos/'));
const nav=async n=>{await f.locator('#side button').nth(n-1).click();await p.waitForTimeout(250)};
const paste=async rows=>{await f.locator('#bPaste').click();await f.locator('#pasteBox').fill(rows.map(r=>r.join('\t')).join('\n'));await f.locator('#mFoot button.primary').click();await p.waitForTimeout(250)};
const st=async(id)=>fr.evaluate(id=>{const A=window.__idsApi,m=A.BY[id],d=A.S.data[id];return JSON.stringify({total:d.rows.length,used:d.rows.filter(r=>A.isUsed(m,r.v)).length,unusedIdx:d.rows.map((r,i)=>A.isUsed(m,r.v)?-1:i).filter(i=>i>=0)})},id);
await nav(1);await paste([['COF','Coffee Shop','CoffeeShop','Normal','Yes','Yes','Nearer','1','F&B Service','Coffee Shop','Yes','No','Yes']]);
await nav(11);await paste([['MKT','Main Kitchen','MainKitchn']]);
// --- table master quick add
await nav(10);await f.locator('#tbOutlet').selectOption('COF').catch(()=>{});await f.locator('#tbPrefix').fill('T');await f.locator('#tbStart').fill('1');await f.locator('#tbCount').fill('5');await f.locator('#tbCovers').fill('4');await f.locator('#tbLoc').fill('Indoor').catch(()=>{});await p.waitForTimeout(300);
console.log('TM before add',await st('table_master'));
await f.locator('#bPrepareTables').click();await p.waitForTimeout(300);await f.locator('#bConfirmTables').click();await p.waitForTimeout(500);
console.log('TM after add ',await st('table_master'));
await f.locator('#panel').first().evaluate(e=>e.scrollIntoView());await p.screenshot({path:'/tmp/tm_after.png',fullPage:false});console.log('TM visible rows',await f.locator('#panel tr[data-r]').count());
// --- menu master
await nav(13);console.log('MM on open',await st('menu_master'),'visible',await f.locator('#panel tr[data-r]').count());
await f.locator('[data-mmv=import]').click();await p.waitForTimeout(300);
await f.locator('#mmExcel').setInputFiles('/tmp/IDS_Menu_Sample_3col.xlsx');await p.waitForTimeout(500);await f.locator('#xAdd').click();await p.waitForTimeout(300);await f.locator('#mmNext1').click();await p.waitForTimeout(300);
await f.locator('[data-df=G]').selectOption('MKT');await f.locator('[data-df=J]').selectOption('Food');await f.locator('[data-df=I]').fill('30');await f.locator('[data-df=I]').press('Tab');await f.locator('#mmApply').click();await p.waitForTimeout(200);
await f.locator('#mmNext2').click();await p.waitForTimeout(400);
console.log('MM before confirm',await st('menu_master'));
await f.locator('#mmConfirm').click();await p.waitForTimeout(600);
console.log('MM after confirm',await st('menu_master'),'visible rows',await f.locator('#panel tr[data-r]').count());
await p.screenshot({path:'/tmp/mm_after_confirm.png'});
await b.close()})();
