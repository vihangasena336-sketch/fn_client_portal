const L=require('./lib.js');
(async()=>{
 for(let k=0;k<6;k++){
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP');
 for(const m of ['pos','fo','gs']){ await p.click('.mod[data-mod='+m+']'); await p.frameLocator('#frame-'+m).locator('#side button').first().waitFor(); }
 await p.waitForTimeout(3000);
 const st=await p.evaluate(async()=>{ const c=await caches.open('ids-suite-v1'); const ks=(await c.keys()).map(r=>new URL(r.url).pathname); return {ctl:!!navigator.serviceWorker.controller, n:ks.length, idx:ks.includes('/index.html'), root:ks.includes('/')}; });
 const fails=[]; p.on('requestfailed',r=>fails.push(r.url()+' '+r.failure().errorText));
 await ctx.setOffline(true); let res='ok'; try{ await p.reload({timeout:8000}); }catch(e){ res='FAIL'; }
 console.log(k,JSON.stringify(st),res,fails.slice(0,3).join(' | '));
 await b.close(); }
})();
