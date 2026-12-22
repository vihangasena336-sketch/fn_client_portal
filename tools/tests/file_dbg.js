const { chromium } = require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1440,height:900}});const p=await ctx.newPage();
const log=[];p.on('pageerror',e=>log.push('PAGEERR '+e.message.slice(0,200)));p.on('console',m=>log.push(m.type()+': '+m.text().slice(0,200)));
ctx.on('weberror',e=>log.push('WEBERR '+String(e.error()).slice(0,200)));
await p.goto('file:///tmp/claude-0/-home-claude/8a6e93dc-970b-528a-829d-2bc32ad6e93e/scratchpad/build/suite/index.html');
await p.fill('#lHotel','Hotel Alpha');await p.fill('#lCode','ALP');await p.fill('#lUser','IDS');await p.fill('#lPass','dbshipment');await p.click('#lGo');
await p.click('.mod[data-mod=pos]');const f=p.frameLocator('#frame-pos');await f.locator('#side button').first().waitFor();
await f.locator('#side button').nth(12).click();await p.waitForTimeout(300);await f.locator('[data-mmv=import]').click();await p.waitForTimeout(300);
await f.locator('#mmPhoto').setInputFiles('/tmp/ocrt/clean.png');
for(let i=0;i<8;i++){await p.waitForTimeout(4000);const t=await f.locator('#mmOcrMsg').innerText().catch(()=>'(gone)');console.log(i*4+4+'s',t);if(t==='(gone)')break}
console.log(log.slice(0,10).join('\n'));await b.close()})();
