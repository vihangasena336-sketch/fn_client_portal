const L=require('./lib.js');
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP'); await p.setViewportSize({width:1366,height:768}); await p.click('.mod[data-mod=pos]');
 const f=p.frameLocator('#frame-pos'); await f.locator('#side button').first().waitFor(); p.on('dialog',d=>d.accept());
 const nav=async n=>{ await f.locator('#side button').nth(n-1).click(); await p.waitForTimeout(200); };
 const paste=async rows=>{ await f.locator('#bPaste').click(); await f.locator('#pasteBox').fill(rows.map(r=>r.join('\t')).join('\n')); await f.locator('#mFoot button.primary').click(); await p.waitForTimeout(200); };
 await nav(1); await paste([['COF','Coffee Shop','CoffeeShop','Normal','Yes','Yes','Nearer','1','F&B Service','Coffee Shop','Yes','No','Yes']]);
 await nav(7); await paste([['1','Soup','Soup'],['2','Starter','Starter']]); await nav(9); await paste([['1','Soups','Soups']]); await nav(11); await paste([['MKT','Main Kitchen','MainKitchn']]);
 await nav(13); await f.locator('[data-mmv=import]').click(); await f.locator('#mmExcel').setInputFiles('/tmp/menu_in.xlsx'); await p.waitForTimeout(500); await f.locator('#xAdd').click(); await p.waitForTimeout(300);
 await f.locator('#mmItems').scrollIntoViewIfNeeded(); await p.screenshot({path:'/tmp/ui1.png'});
 await f.locator('.mm-card').nth(3).scrollIntoViewIfNeeded(); await p.screenshot({path:'/tmp/ui2.png'}); await b.close();})();
