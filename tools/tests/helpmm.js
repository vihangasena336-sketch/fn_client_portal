const L=require('./lib.js');
(async()=>{
 const {b,ctx,p}=await L.open(); await L.login(p,'Hotel Alpha','ALP'); await p.click('.mod[data-mod=pos]');
 const f=p.frameLocator('#frame-pos'); await f.locator('#side button').first().waitFor(); await f.locator('#side button').nth(12).click();
 await f.locator('[data-mmv=import]').click(); await p.waitForTimeout(300);
 console.log(await f.locator('#helpPanel').evaluate(e=>{const b=e.getBoundingClientRect();return [b.x|0,b.width|0,e.children.length]}), await f.locator('#bHelp').count());
 await p.screenshot({path:'/tmp/mmimp.png'}); await b.close();})();
