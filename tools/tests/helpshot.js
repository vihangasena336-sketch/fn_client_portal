const L=require('./lib.js');
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP');
 for(const [w,h] of [[1366,768],[1920,1000]]){ await p.setViewportSize({width:w,height:h});
 for(const m of ['gs','pos','fo']){ await p.click('.mod[data-mod='+m+']'); const f=p.frameLocator('#frame-'+m); await f.locator('#side button').first().waitFor(); await f.locator('#side button').nth(2).click(); await p.waitForTimeout(400);
  const info=await f.locator('#helpPanel').evaluate(e=>{const r=e.getBoundingClientRect();return [r.x|0,r.y|0,r.width|0,r.height|0,getComputedStyle(e).display,e.children.length]}); console.log(w,m,JSON.stringify(info));
  await p.screenshot({path:`/tmp/h_${m}_${w}.png`}); } }
 await b.close();
})();
