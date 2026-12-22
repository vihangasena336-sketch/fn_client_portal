const { chromium } = require('/opt/node-tools/node_modules/playwright');
const BASE=process.env.BASE||'file:///tmp/claude-0/-home-claude/8a6e93dc-970b-528a-829d-2bc32ad6e93e/scratchpad/build/suite/index.html';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1440,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,160))});
console.log('opening',BASE.slice(0,40));await p.goto(BASE);
await p.fill('#lHotel','Hotel Alpha');await p.fill('#lCode','ALP');await p.fill('#lUser','IDS');await p.fill('#lPass','dbshipment');await p.click('#lGo');
await p.click('.mod[data-mod=pos]');const f=p.frameLocator('#frame-pos');await f.locator('#side button').first().waitFor();
const fr=()=>p.frames().find(x=>x.url().includes('/pos/'));
await f.locator('#side button').nth(12).click();await p.waitForTimeout(300);await f.locator('[data-mmv=import]').click();await p.waitForTimeout(300);
for(const file of ['/tmp/ocrt/clean.png','/tmp/ocrt/phone.jpg','/tmp/ocrt/scan.pdf','/tmp/ocrt/text.pdf']){
  const t0=Date.now();await f.locator('#mmPhoto').setInputFiles(file);await f.locator('#mmOcrMsg').waitFor({timeout:20000}).catch(()=>{});
  await f.locator('#mmOcrMsg').waitFor({state:'detached',timeout:150000}).catch(()=>{});await p.waitForTimeout(400);
  const n=await fr().evaluate(()=>window.__idsApi.S.mm.stage.length);const note=(await f.locator('.info').allInnerTexts()).filter(t=>!/Open "Add menu"/.test(t)).join(' / ').slice(0,160);
  console.log(file.split('/').pop(),'->',n,'items in',((Date.now()-t0)/1000).toFixed(1)+'s',n?'':'NOTE: '+note);
  if(n) await f.locator('#mmClear').click().then(()=>p.waitForTimeout(200));
}
console.log('page errors:',errs.slice(0,4).join(' || ')||'none');await b.close()})();
