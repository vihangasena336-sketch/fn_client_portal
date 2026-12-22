const L=require('./lib.js');(async()=>{const {b,p}=await L.open();await L.login(p,'Hotel Alpha','ALP');
console.log('labels visible:',await p.locator('.mod span').count(),'tips:',await p.locator('.mod').evaluateAll(a=>a.map(e=>e.dataset.tip).join(' | ')));
await p.hover('.mod[data-mod=pos]');await p.waitForTimeout(400);await p.screenshot({path:'/tmp/icons_hover.png',clip:{x:0,y:0,width:900,height:200}});
await p.setViewportSize({width:420,height:800});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/icons_mobile.png',clip:{x:0,y:0,width:420,height:200}});await b.close()})();
