const L=require('./lib.js'); let pass=0,fail=0; const ok=(n,c,x)=>{console.log((c?'PASS ':'FAIL ')+n+(x?' — '+x:''));c?pass++:fail++};
const FILES=(process.env.OCRFILES||'/tmp/ocrt/clean.png,/tmp/ocrt/phone.jpg,/tmp/ocrt/scan.pdf,/tmp/ocrt/fancy.png').split(',');
const WANT=['Tomato Soup','Sweet Corn Veg Soup','Paneer Tikka','Chilli Chicken','Fish Fingers','Veg Spring Roll','Butter Chicken','Dal Makhani','Veg Biryani','Prawn Masala','Fresh Lime Soda','Cold Coffee'];
const PRICE={'Tomato Soup':120,'Sweet Corn Veg Soup':140,'Paneer Tikka':280,'Chilli Chicken':320,'Fish Fingers':360,'Veg Spring Roll':220,'Butter Chicken':380,'Dal Makhani':240,'Veg Biryani':260,'Prawn Masala':450,'Fresh Lime Soda':90,'Cold Coffee':130};
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP'); await p.click('.mod[data-mod=pos]');
 const f=p.frameLocator('#frame-pos'); await f.locator('#side button').first().waitFor(); p.on('dialog',d=>d.accept());
 await f.locator('#side button').nth(12).click(); await p.waitForTimeout(300);
 await f.locator('[data-mmv=import]').click().catch(()=>{}); await p.waitForTimeout(200);
 ok('Photo / scan button exists',await f.locator('label[for=mmPhoto]').count()===1);
 for(const file of FILES){
  const isPdf=file.endsWith('.pdf'); const t0=Date.now();
  await f.locator(isPdf?'#mmPdf':'#mmPhoto').setInputFiles(file);
  await f.locator('#mmOcrMsg').waitFor({timeout:15000}).catch(()=>{});
  const done=await f.locator('#mmOcrMsg').waitFor({state:'detached',timeout:180000}).then(()=>true).catch(()=>false); const res=done?((await f.locator('#pAdd').count())?'preview':'note'):'timeout';
  await p.waitForTimeout(300);
  let rows=[]; if(await f.locator('#pAdd').count()) rows=await f.locator('#pAdd').evaluate(e=>{const t=e.closest('.mm-card').querySelector('table.mm-t');return t?[...t.tBodies[0].rows].map(r=>[...r.cells].map(c=>c.innerText.trim())):[]});
  const hit=WANT.filter(n=>rows.some(r=>r[1].toLowerCase().replace(/[^a-z]/g,'').includes(n.toLowerCase().replace(/[^a-z]/g,'').slice(0,10))&&+r[2]===PRICE[n])).length;
  console.log(`[${file.split('/').pop()}] ${res} in ${((Date.now()-t0)/1000).toFixed(1)}s — ${rows.length} items read, ${hit}/12 exactly right (name+price)`);
  rows.slice(0,14).forEach(r=>console.log('   ',r.join(' | ')));
  const note=await f.locator('.info').allInnerTexts(); if(res!=='preview') console.log('   note:',note.join(' / '));
  ok(file.split('/').pop()+' ran without hanging',res!=='timeout');
  await f.locator('#pCancel').click().catch(()=>{}); await p.waitForTimeout(200);
 }
 ok('no js errors',errs.length===0,errs.slice(0,3).join(';')); console.log(pass,'pass',fail,'fail'); await b.close();
})();
