const L=require('./lib.js'); let pass=0,fail=0; const ok=(n,c,x)=>{console.log((c?'PASS ':'FAIL ')+n+(x?' — '+x:''));c?pass++:fail++};
(async()=>{const {b,p,errs}=await L.open();await L.login(p,'Hotel Alpha','ALP');await p.click('.mod[data-mod=pos]');const f=p.frameLocator('#frame-pos');await f.locator('#side button').first().waitFor();p.on('dialog',d=>d.accept());
const fr=p.frames().find(x=>x.url().includes('/pos/'));
const nav=async n=>{await f.locator('#side button').nth(n-1).click();await p.waitForTimeout(250)};
const paste=async rows=>{await f.locator('#bPaste').click();await f.locator('#pasteBox').fill(rows.map(r=>r.join('\t')).join('\n'));await f.locator('#mFoot button.primary').click();await p.waitForTimeout(250)};
const st=id=>fr.evaluate(id=>{const A=window.__idsApi,m=A.BY[id],d=A.S.data[id];return {total:d.rows.length,used:d.rows.filter(r=>A.isUsed(m,r.v)).length}},id);
await nav(1);await paste([['COF','Coffee Shop','CoffeeShop','Normal','Yes','Yes','Nearer','1','F&B Service','Coffee Shop','Yes','No','Yes']]);
await nav(11);await paste([['MKT','Main Kitchen','MainKitchn']]);
let s=await st('kitchens'); ok('paste into a screen that had a blank row: no blank row left',s.total===s.used&&s.total===1,JSON.stringify(s));
// Table Master
await nav(10); s=await st('table_master'); ok('empty Table Master shows 1 blank row and the example row',s.total===1&&s.used===0&&await f.locator('tr.example-row').count()===1);
await f.locator('#tbOutlet').selectOption('COF');await f.locator('#tbPrefix').fill('T');await f.locator('#tbStart').fill('1');await f.locator('#tbCount').fill('5');await f.locator('#tbCovers').fill('4');await f.locator('#tbLoc').fill('Indoor');
await f.locator('#bPrepareTables').click();await p.waitForTimeout(300);await f.locator('#bConfirmTables').click();await p.waitForTimeout(500);
s=await st('table_master'); ok('Table Master: 5 tables, no extra blank row',s.total===5&&s.used===5,JSON.stringify(s)); ok('screen shows exactly 5 rows',await f.locator('#panel tr[data-r]').count()===5);
ok('example row hidden once data exists',await f.locator('tr.example-row').count()===0);
// Enter in last row adds a blank row, leaving the screen removes it
await f.locator('#panel tr[data-r]').last().locator('[data-ci="2"]').press('Enter');await p.waitForTimeout(300);
s=await st('table_master'); ok('Enter in last row adds a row while editing',s.total===6&&s.used===5);
await nav(11); await nav(10); s=await st('table_master'); ok('...and the empty row is gone after leaving the screen',s.total===5&&s.used===5,JSON.stringify(s));
// Menu Master: Edit tab opened first (creates the blank row), then Add menu -> Confirm
await nav(13); s=await st('menu_master'); ok('Menu Master empty: 1 blank row',s.total===1&&s.used===0);
await f.locator('[data-mmv=import]').click();await p.waitForTimeout(300);
await f.locator('#mmManual').click();await p.waitForTimeout(300);
const r0=f.locator('#mmGrid tr[data-sid]').first();
await r0.locator('[data-sci="4"]').fill('Soups');await r0.locator('[data-sci="2"]').fill('Tomato Soup');await r0.locator('[data-sci="16"]').fill('120');await r0.locator('[data-sci="16"]').press('Enter');await p.waitForTimeout(400);
ok('Enter adds a second (empty) row in the list',await f.locator('#mmGrid tr[data-sid]').count()===2);
await f.locator('#mmNext1').click();await p.waitForTimeout(400);
ok('Next works: the empty row is dropped, not an error',/Default data/.test(await f.locator('.mm-steps li.on').innerText())&&await fr.evaluate(()=>window.__idsApi.S.mm.stage.length)===1);
await f.locator('[data-df=G]').selectOption('MKT');await f.locator('[data-df=I]').fill('30');await f.locator('[data-df=I]').press('Tab');await f.locator('#mmApply').click();await p.waitForTimeout(200);
await f.locator('#mmNext2').click();await p.waitForTimeout(400);await f.locator('[data-rc="Soups"][data-rf=from]').fill('1');await f.locator('[data-rc="Soups"][data-rf=from]').press('Tab');await f.locator('[data-rc="Soups"][data-rf=to]').fill('99');await f.locator('[data-rc="Soups"][data-rf=to]').press('Tab');await p.waitForTimeout(200);await f.locator('#mmNextR').click();await p.waitForTimeout(400);await f.locator('#mmConfirm').click();await p.waitForTimeout(600);
s=await st('menu_master'); ok('Menu Master: exactly 1 item, no blank row',s.total===1&&s.used===1,JSON.stringify(s)); ok('Edit menu shows 1 row and no example row',await f.locator('#panel tr[data-r]').count()===1&&await f.locator('tr.example-row').count()===0);
// generated Excel has no extra row
const buf=await fr.evaluate(async()=>{const {blob}=await window.__ids.buildWorkbook();return Array.from(new Uint8Array(await blob.arrayBuffer())).map(x=>String.fromCharCode(x)).join('')});
require('fs').writeFileSync('/tmp/gen_blank.xlsx',Buffer.from(buf,'binary'));
const out=require('child_process').execSync(`python3 -I -c "
import openpyxl,warnings;warnings.simplefilter('ignore')
wb=openpyxl.load_workbook('/tmp/gen_blank.xlsx')
def last(n,c0,c1,r0):
    ws=wb[n];l=0
    for r in ws.iter_rows(min_row=r0,max_row=ws.max_row,min_col=c0,max_col=c1):
        if any(c.value not in (None,'') for c in r): l=r[0].row
    return l
print(last('Restaurant Table Master',12,15,7), last('Menu Master',2,18,19))"`).toString().trim();
ok('Excel: Table Master data ends at row 11 (5 tables), Menu Master at row 19 (1 item)',out==='11 19',out);
ok('no js errors',errs.length===0,errs.slice(0,3).join(';'));console.log(pass,'pass',fail,'fail');await b.close()})();
