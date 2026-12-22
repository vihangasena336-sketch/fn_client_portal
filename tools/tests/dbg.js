const L=require('./lib.js');
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP'); await p.click('.mod[data-mod=pos]');
 const f=p.frameLocator('#frame-pos'); await f.locator('#side button').first().waitFor(); p.on('dialog',d=>d.accept());
 const nav=async n=>{ await f.locator('#side button').nth(n-1).click(); await p.waitForTimeout(200); };
 const paste=async rows=>{ await f.locator('#bPaste').click(); await f.locator('#pasteBox').fill(rows.map(r=>r.join('\t')).join('\n')); await f.locator('#mFoot button.primary').click(); await p.waitForTimeout(200); };
 await nav(1); await paste([['COF','Coffee Shop','CoffeeShop','Normal','Yes','Yes','Nearer','1','F&B Service','Coffee Shop','Yes','No','Yes']]);
 await nav(7); await paste([['1','Soup','Soup'],['2','Starter','Starter'],['3','Main Course','MainCourse'],['4','Dessert','Dessert']]);
 await nav(9); await paste([['1','Soups','Soups']]); await nav(11); await paste([['MKT','Main Kitchen','MainKitchn']]);
 await nav(13); await f.locator('[data-mmv=import]').click(); await f.locator('#mmExcel').setInputFiles('/tmp/menu_in.xlsx'); await p.waitForTimeout(500); await f.locator('#xAdd').click(); await p.waitForTimeout(300);
 const cats=await f.locator('[data-rc][data-rf=from]').count(); let base=1001;
 for(let i=0;i<cats;i++){ await f.locator('[data-rc][data-rf=from]').nth(i).fill(String(base)); await f.locator('[data-rc][data-rf=from]').nth(i).press('Tab'); await f.locator('[data-rc][data-rf=to]').nth(i).fill(String(base+19)); await f.locator('[data-rc][data-rf=to]').nth(i).press('Tab'); base+=20; }
 await f.locator('#mmAssign').click(); await p.waitForTimeout(300);
 const DEF={I:'30',L:'1'};
 for(const Lc of ['B','F','G','H','I','J','K','L','M','N','P','Q']){ await f.locator('#bkField').selectOption(Lc); const v=f.locator('#bkVal'); const tag=await v.evaluate(e=>e.tagName); if(tag==='SELECT') await v.selectOption({index:0}); else await v.fill(DEF[Lc]||'1'); await f.locator('#bkApply').click(); await p.waitForTimeout(200); }
 await f.locator('#bkShort').click(); await f.locator('#bkGroup').click(); await p.waitForTimeout(300);
 const fr=p.frames().find(x=>x.url().includes('/pos/'));
 console.log(await fr.evaluate(()=>{const e=window.IDS_MENU._stageErrors();return e.list.map(x=>x.msg+' @'+window.__idsApi.BY.menu_master.cols[x.ci].h).join('\n')}));
 console.log(await fr.evaluate(()=>JSON.stringify(window.__idsApi.S.mm.stage[0].v)));
 await b.close();
})();
