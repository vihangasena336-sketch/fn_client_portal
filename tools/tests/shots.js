const L=require('./lib.js');
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP'); await p.click('.mod[data-mod=pos]');
 const f=p.frameLocator('#frame-pos'); await f.locator('#side button').first().waitFor();
 await f.locator('#side button').nth(12).click(); await p.waitForTimeout(200);
 await p.screenshot({path:'/tmp/pos_mm.png'});
 await f.locator('[data-mmv=import]').click(); await p.waitForTimeout(200);
 await p.screenshot({path:'/tmp/pos_mm_imp.png',fullPage:false});
 await p.setViewportSize({width:390,height:800}); await p.waitForTimeout(300); await p.screenshot({path:'/tmp/pos_mobile.png'});
 console.log(errs.join('\n')||'no js errors'); await b.close();
})();
