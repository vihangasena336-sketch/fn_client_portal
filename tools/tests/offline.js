const L=require('./lib.js');
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP');
 for(const m of ['pos','fo','gs']){ await p.click('.mod[data-mod='+m+']'); await p.frameLocator('#frame-'+m).locator('#side button').first().waitFor(); }
 for(let i=0;i<30;i++){ const n=await p.evaluate(async()=>{ if(!(await caches.keys()).includes('ids-suite-v1')) return 0; return (await (await caches.open('ids-suite-v1')).keys()).length; }); if(n>=24){ const ready=await p.evaluate(async()=>{const c=await caches.open('ids-suite-v1'); const need=['index.html','gs/template.js','pos/template.js','fo/template.js','pos/lib/pdf.worker.min.mjs','pos/lib/pdf.min.mjs']; const ks=(await c.keys()).map(r=>new URL(r.url).pathname); return need.every(x=>ks.includes('/'+x));}); if(ready) break; } await p.waitForTimeout(500); }
 const sw=await p.evaluate(async()=>{ const r=(await navigator.serviceWorker.getRegistrations()).find(x=>x.scope.endsWith(':8765/')); const keys=await caches.keys(); let n=0; for(const k of keys){ n+=(await (await caches.open(k)).keys()).length;} return {active:!!(r&&r.active),caches:keys,entries:n}; });
 console.log('SW',JSON.stringify(sw));
 const fails=[]; p.on('requestfailed',r=>fails.push(r.url()+' '+r.failure().errorText)); const pre=await p.evaluate(async()=>{const c=await caches.open('ids-suite-v1'); return (await c.keys()).map(r=>new URL(r.url).pathname).filter(x=>!/\/(fo|gs|pos)\//.test(x)).join(',')}); await ctx.setOffline(true); try{ await p.reload({timeout:10000}); }catch(e){ console.log('RELOAD FAILED; cache root keys:',pre,'| failed reqs:',fails.join('|')); await b.close(); return; } await p.waitForTimeout(1500);
 const vis=await p.locator('.mod').count(); console.log('offline reload: module buttons',vis);
 for(const m of ['gs','pos','fo']){ await p.click('.mod[data-mod='+m+']'); await p.frameLocator('#frame-'+m).locator('#side button').first().waitFor({timeout:8000}).catch(()=>{}); const c=await p.frameLocator('#frame-'+m).locator('#side button').count(); console.log('offline',m,'screens',c); }
 // PDF reading offline (library cached)
 await p.click('.mod[data-mod=pos]'); const f=p.frameLocator('#frame-pos'); await f.locator('#side button').nth(12).click(); await f.locator('[data-mmv=import]').click(); await f.locator('#mmPdf').setInputFiles('/tmp/menu_in.pdf'); await p.waitForTimeout(1500);
 console.log('offline PDF read:', /read \d+ item line/.test(await f.locator('.mm-card').first().innerText()));
 console.log(errs.filter(e=>!/net::ERR|Failed to load resource/.test(e)).join('\n')||'no js errors'); await b.close();
})();
