const L=require('./lib.js');
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP'); await p.click('.mod[data-mod=gs]');
 const f=p.frameLocator('#frame-gs'); await f.locator('#side button').first().waitFor(); await f.locator('#side button').nth(5).click();
 await f.locator('#panel tr[data-r] input').first().fill('X'); // partial optional row
 const fr=p.frames().find(x=>x.url().includes('/gs/'));
 const id=await fr.evaluate(()=>window.__ids.MODS[5].id); const e1=await fr.evaluate(i=>window.__ids.validateModule(i).list.length,id);
 p.on('dialog',d=>{console.log('dialog',d.type());d.accept()}); await f.locator('#bNA').click(); await p.waitForTimeout(300);
 const e2=await fr.evaluate(i=>window.__ids.validateModule(i).list.length,id), n=await fr.evaluate(i=>window.__ids.rowsOf(window.__ids.BY[i]).length,id);
 console.log('NA flag',await fr.evaluate(i=>window.__ids.S.data[i].notApplicable,id));console.log(id,'partial errors',e1,'-> after NA',e2,'rows in output',n); console.log(errs.join(';')||'no js errors'); await b.close();
})();
