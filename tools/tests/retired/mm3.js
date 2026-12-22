const L=require('./lib.js'); let pass=0,fail=0; const ok=(n,c,x)=>{console.log((c?'PASS ':'FAIL ')+n+(x?' — '+x:''));c?pass++:fail++};
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP'); await p.click('.mod[data-mod=pos]');
 const f=p.frameLocator('#frame-pos'); await f.locator('#side button').first().waitFor(); p.on('dialog',d=>d.accept());
 const fr=p.frames().find(x=>x.url().includes('/pos/'));
 const nav=async n=>{ await f.locator('#side button').nth(n-1).click(); await p.waitForTimeout(200); };
 const paste=async rows=>{ await f.locator('#bPaste').click(); await f.locator('#pasteBox').fill(rows.map(r=>r.join('\t')).join('\n')); await f.locator('#mFoot button.primary').click(); await p.waitForTimeout(200); };
 await nav(1); await paste([['COF','Coffee Shop','CoffeeShop','Normal','Yes','Yes','Nearer','1','F&B Service','Coffee Shop','Yes','No','Yes'],['BAR','Bar','Bar','Normal','Yes','Yes','Nearer','1','F&B Service','Bar','Yes','No','Yes']]);
 await nav(7); await paste([['1','Soup','Soup'],['2','Starter','Starter']]); await nav(9); await paste([['1','Soups','Soups']]); await nav(11); await paste([['MKT','Main Kitchen','MainKitchn']]);
 await nav(13); await f.locator('[data-mmv=import]').click(); await p.waitForTimeout(200);
 ok('two outlets: none pre-selected',await f.locator('#mmOutlet').inputValue()==='');
 // paste text
 await f.locator('#mmPasteBtn').click(); await f.locator('#mmPasteBox').fill('SOUP\nTomato Soup 150\nSweet Corn Soup 160\nSTARTER\nPaneer Tikka 320\nLassi 60 / 90'); await f.locator('#mmPasteGo').click(); await p.waitForTimeout(200);
 ok('paste: 3 items, multi-price skipped',/Add 3 item/.test(await f.locator('#pAdd').innerText()) && /1 line\(s\) not imported/.test(await f.locator('.mm-skip').innerText()));
 await f.locator('#pAdd').click(); await p.waitForTimeout(300);
 // set group per category quickly
 await f.locator('select[data-cd="SOUP"][data-cl="F"]').selectOption('Soup'); await f.locator('select[data-cd="STARTER"][data-cl="F"]').selectOption('Starter'); await f.locator('#cdApply').click(); await p.waitForTimeout(200);
 // overlapping ranges
 const rc=n=>f.locator(`[data-rc="${n}"]`);
 await rc('Soup').first().fill('1001'); await rc('Soup').first().press('Tab'); await rc('Soup').nth(1).fill('1005'); await rc('Soup').nth(1).press('Tab');
 await rc('Starter').first().fill('1003'); await rc('Starter').first().press('Tab'); await rc('Starter').nth(1).fill('1010'); await rc('Starter').nth(1).press('Tab'); await p.waitForTimeout(300);
 ok('overlap reported',/overlap/i.test(await f.locator('.mm').innerText()));
 await rc('Starter').first().fill('1006'); await rc('Starter').first().press('Tab'); await p.waitForTimeout(200); await rc('Starter').nth(1).fill('1006'); await rc('Starter').nth(1).press('Tab'); await p.waitForTimeout(200);
 ok('no overlap now',!/overlap/i.test(await f.locator('.mm').innerText()));
 // too-small range
 await rc('Soup').nth(1).fill('1001'); await rc('Soup').nth(1).press('Tab'); await p.waitForTimeout(200);
 ok('too-small flagged',await f.locator('.chip.miss',{hasText:'too small'}).count()>=1);
 await f.locator('#mmPrepare').click(); await p.waitForTimeout(300);
 const info=await f.locator('.mm-card').last().innerText(); ok('prepare reports range too small',/room for only/.test(info),info.slice(0,200));
 // undo prepare
 await f.locator('#mmPrepare').click(); // again
 // outlet missing -> confirm blocked
 await f.locator('#mmCheck').click(); await p.waitForTimeout(200);
 ok('issues listed (outlet/touch/kitchen/type missing)',!/\(0 issue/.test(await f.locator('#mmCheck').innerText()));
 // persistence of rules
 await f.locator('input[data-ru="0"][data-rl="P"]').fill('Plate'); await f.locator('input[data-ru="0"][data-rl="P"]').press('Tab'); await p.waitForTimeout(800);
 const saved=await p.evaluate(()=>JSON.parse(localStorage.getItem('ids_pos_draft_v1')).mm.rules[0].v.P); ok('rules persisted in draft',saved==='Plate',saved);
 // PDF
 await f.locator('#mmClear').click().catch(()=>{}); await p.waitForTimeout(200);
 await f.locator('#mmPdf').setInputFiles('/tmp/menu_in.pdf'); await p.waitForTimeout(2000);
 ok('pdf read',/Tomato Soup/.test(await f.locator('.mm-card').first().innerText()));
 ok('no js errors',errs.length===0,errs.join(';')); console.log(pass,'pass',fail,'fail'); await b.close();
})();
