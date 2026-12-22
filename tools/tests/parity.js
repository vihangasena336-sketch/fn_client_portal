const L=require('./lib.js'); let pass=0,fail=0; const ok=(n,c,x)=>{console.log((c?'PASS ':'FAIL ')+n+(x?' — '+x:''));c?pass++:fail++};
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP');
 for(const m of ['gs','pos']){
  await p.click('.mod[data-mod='+m+']'); const f=p.frameLocator('#frame-'+m); await f.locator('#side button').first().waitFor();
  const btns=f.locator('#side button');
  // optional screen: NA button
  const optIdx=m==='gs'?1:11; await btns.nth(optIdx).click();
  ok(m+' NA button on optional', await f.locator('#bNA').count()===1);
  await f.locator('#bNA').click(); await p.waitForTimeout(200);
  ok(m+' NA banner', await f.locator('.na-banner').count()>=1);
  ok(m+' NA pill in side', await btns.nth(optIdx).locator('.pill.na').count()===1);
  await f.locator('#bNA').click(); ok(m+' mark applicable again', await f.locator('.pill.na').count()===0);
  // mandatory screen has no NA
  await btns.nth(m==='gs'?2:0).click(); ok(m+' no NA on mandatory', await f.locator('#bNA').count()===0);
 }
 // GS departments upload
 await p.click('.mod[data-mod=gs]'); const f=p.frameLocator('#frame-gs'); await f.locator('#side button').nth(2).click();
 ok('upload button', await f.locator('#bUpload').count()===1);
 await f.locator('#bUpload').click(); await f.locator('#upFile').setInputFiles('/tmp/dept_in.xlsx'); await f.locator('#upBody table').first().waitFor();
 const sel=await f.locator('[data-up]').evaluateAll(a=>a.map(s=>s.options[s.selectedIndex].text)); ok('auto map', sel.every(t=>!/not in my file/.test(t)), sel.join('|'));
 await f.locator('#mFoot button.primary').click(); await p.waitForTimeout(300);
 const vals=await f.locator('#panel tr[data-r] input').evaluateAll(a=>a.map(i=>i.value)); ok('rows added', vals.join(',').includes('Front Desk')&&vals.includes('HK'), vals.join(','));
 ok('no js errors', errs.length===0, errs.join(';'));
 // NA excluded from generation: mark optional NA with data? (GS opt 2 auto email)
 console.log(pass,'passed',fail,'failed'); await b.close();
})();
