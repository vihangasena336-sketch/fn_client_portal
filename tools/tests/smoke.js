const L=require('./lib.js');
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p);
 await p.waitForSelector('#frame-gs');
 const fr=p.frameLocator('#frame-gs');
 await fr.locator('#side button').first().waitFor();
 console.log('GS side count', await fr.locator('#side button').count());
 await p.screenshot({path:'/tmp/s_gs1.png'});
 await p.click('.mod[data-mod=pos]'); await p.frameLocator('#frame-pos').locator('#side button').first().waitFor();
 console.log('POS side', await p.frameLocator('#frame-pos').locator('#side button').count());
 await p.screenshot({path:'/tmp/s_pos1.png'});
 await p.click('.mod[data-mod=fo]'); await p.frameLocator('#frame-fo').locator('#side button').first().waitFor();
 console.log('FO side', await p.frameLocator('#frame-fo').locator('#side button').count());
 await p.screenshot({path:'/tmp/s_fo1.png'});
 console.log(errs.join('\n')||'no errors');
 await b.close();
})();
