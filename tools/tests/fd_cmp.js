const L=require('./lib.js');
(async()=>{const {b,p,errs}=await L.open();await L.login(p,'FD Hotel','FDH');
 await p.click('.mod[data-mod="pos"]');const f=p.frameLocator('#frame-pos');await f.locator('#side button').first().waitFor();
 // which screen is Menu Master
 const names=await f.locator('#side button').allInnerTexts();const idx=names.findIndex(n=>/Menu Master/.test(n));console.log('menu master at',idx+1);
 await f.locator('#side button').nth(idx).click();await p.waitForTimeout(300);
 console.log('tabs:',(await f.locator('.tabs').innerText()).replace(/\n/g,' | '));
 await f.locator('[data-mmv="import"]').click();await p.waitForTimeout(300);
 console.log('way-ins:',(await f.locator('.mm-methods').innerText()).replace(/\n/g,' | '));
 await f.locator('#mmExcel').setInputFiles('/tmp/fd_menu.xlsx');await p.waitForTimeout(500);
 console.log((await f.locator('.mm-map').innerText()).replace(/\n/g,' | '));console.log((await f.locator('#panel .count').allInnerTexts()).join(' // ').slice(0,500));
 await b.close();console.log(errs.join('|')||'no js errors');})();
