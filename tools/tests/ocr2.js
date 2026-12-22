const L=require('./lib.js'); let pass=0,fail=0; const ok=(n,c,x)=>{console.log((c?'PASS ':'FAIL ')+n+(x?' — '+x:''));c?pass++:fail++};
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP'); await p.click('.mod[data-mod=pos]');
 const f=p.frameLocator('#frame-pos'); await f.locator('#side button').first().waitFor(); p.on('dialog',d=>d.accept());
 const fr=p.frames().find(x=>x.url().includes('/pos/'));
 const nav=async n=>{ await f.locator('#side button').nth(n-1).click(); await p.waitForTimeout(200); };
 const paste=async rows=>{ await f.locator('#bPaste').click(); await f.locator('#pasteBox').fill(rows.map(r=>r.join('\t')).join('\n')); await f.locator('#mFoot button.primary').click(); await p.waitForTimeout(200); };
 await nav(1); await paste([['COF','Coffee Shop','CoffeeShop','Normal','Yes','Yes','Nearer','1','F&B Service','Coffee Shop','Yes','No','Yes']]);
 await nav(11); await paste([['MKT','Main Kitchen','MainKitchn']]);
 await nav(13); await f.locator('[data-mmv=import]').click(); await p.waitForTimeout(300);
 for(const file of (process.env.OCRFILES||'/tmp/ocrt/clean.png,/tmp/ocrt/scan.pdf,/tmp/ocrt/phone.jpg').split(',')){
  await f.locator('#mmPhoto').setInputFiles(file);
  await f.locator('#mmOcrMsg').waitFor({timeout:15000}).catch(()=>{}); await f.locator('#mmOcrMsg').waitFor({state:'detached',timeout:180000});
  await p.waitForTimeout(300);
  const rows=await fr.evaluate(()=>window.__idsApi.S.mm.stage.map(r=>[r.v[4],r.v[2],r.v[3],r.v[16],r.low?'⚠':'']));
  console.log(file.split('/').pop(),rows.length,'items; groups:',[...new Set(rows.map(r=>r[0]))].join('|'));
  rows.forEach(r=>console.log('   ',r.join(' | ')));
  ok(file.split('/').pop()+': items went straight into the list with groups from the menu headings',rows.length>=10&&rows.every(r=>r[0]));
  ok(file.split('/').pop()+': read-from-picture warning shown',await f.locator('.info',{hasText:'Check every line'}).count()===1);
  await f.locator('#mmClear').click(); await p.waitForTimeout(300);
 }
 // two files at once (menu book pages)
 await f.locator('#mmPhoto').setInputFiles(['/tmp/ocrt/clean.png','/tmp/ocrt/scan.pdf']); await f.locator('#mmOcrMsg').waitFor({timeout:15000}).catch(()=>{}); await f.locator('#mmOcrMsg').waitFor({state:'detached',timeout:180000}); await p.waitForTimeout(300);
 const n2=await fr.evaluate(()=>window.__idsApi.S.mm.stage.length); ok('two files in one go are both read',n2>=24,n2+' items');
 ok('no js errors',errs.length===0,errs.slice(0,3).join(';')); console.log(pass,'pass',fail,'fail'); await b.close();
})();
