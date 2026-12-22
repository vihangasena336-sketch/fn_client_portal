const L=require('./lib.js');
(async()=>{
 const {b,p}=await L.open({deviceScaleFactor:2}); await L.login(p,'Hotel Alpha','ALP');
 await p.click('.mod[data-mod="acr"]'); await p.waitForTimeout(600);
 await p.hover('.mod[data-mod="hk"]'); await p.waitForTimeout(200);
 await p.screenshot({path:'/tmp/nm_nav.png',clip:{x:0,y:0,width:900,height:160}});
 await b.close();
})();
