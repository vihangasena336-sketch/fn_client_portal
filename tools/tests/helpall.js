const L=require('./lib.js');
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP');
 for(const [w,h] of [[1366,768],[1100,800]]){ await p.setViewportSize({width:w,height:h});
 for(const m of ['gs','pos']){ await p.click('.mod[data-mod='+m+']'); const f=p.frameLocator('#frame-'+m); await f.locator('#side button').first().waitFor(); const n=await f.locator('#side button').count();
  const bad=[]; for(let i=0;i<n;i++){ await f.locator('#side button').nth(i).click(); await p.waitForTimeout(120);
   const r=await f.locator('#helpPanel').evaluate(e=>{const b=e.getBoundingClientRect();return {x:b.x|0,w:b.width|0,n:e.children.length,d:getComputedStyle(e).display}}); const sx=await f.locator('#panel').evaluate(e=>e.getBoundingClientRect().x|0);
   if(r.n<3||r.d==='none'||r.x<sx+300) bad.push(i+1+':'+JSON.stringify(r)); }
  console.log(w,m,n,'screens; bad:',bad.join(' ')||'none'); } }
 await b.close();
})();
