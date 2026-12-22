const L=require('./lib.js');
(async()=>{ const {b,ctx,p,errs}=await L.open(); p.on('console',m=>console.log('console',m.text().slice(0,150)));
 await L.login(p,'Hotel Alpha','ALP'); await p.waitForTimeout(6000);
 console.log(await p.evaluate(async()=>{ const ks=await caches.keys(); const out={}; for(const k of ks){ out[k]=(await (await caches.open(k)).keys()).length; } const rs=await navigator.serviceWorker.getRegistrations(); return JSON.stringify({out,regs:rs.map(r=>r.scope+' '+(r.active&&r.active.state))}); }));
 await b.close(); })();
