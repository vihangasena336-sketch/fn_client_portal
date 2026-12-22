const L=require('./lib.js');
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP'); await p.waitForTimeout(4000);
 console.log(await p.evaluate(async()=>{ const rs=await navigator.serviceWorker.getRegistrations(); return JSON.stringify(rs.map(r=>({scope:r.scope,active:r.active&&r.active.scriptURL,installing:!!r.installing,waiting:!!r.waiting})))+JSON.stringify(await caches.keys()); }));
 console.log(errs.join('\n')); await b.close();
})();
