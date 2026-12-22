const L=require('./lib.js'); const fs=require('fs');
const R=[]; const ok=(n,c,x='')=>{R.push((c?'PASS ':'FAIL ')+n+(x?' — '+x:'')); };
(async()=>{
 { const s=await L.open(); const {b,p,errs}=s; await L.login(p,'Hotel Alpha','ALP'); await p.click('.mod[data-mod=fo]'); const f=p.frameLocator('#frame-fo'); await f.locator('#side button').first().waitFor();
   ok('C-FO1 FO opens straight from suite login (no second login)', !(await p.frameLocator('#frame-fo').locator('#login').isVisible()));
   const n=await f.locator('#side button').count(); ok('C-FO2 FO shows its 26 screens', n===26, String(n));
   let bad=[]; for(let i=0;i<n;i++){ await f.locator('#side button').nth(i).click(); await p.waitForTimeout(60); const h=await f.locator('#panel h2').innerText(); if(!h) bad.push(i+1); }
   ok('C-FO3 every FO screen opens', bad.length===0, bad.join());
   await f.locator('#side button').nth(4).click(); await p.waitForTimeout(150);
   const qa=await f.locator('.room-bulk').count(); ok('C-FO4 Room Master "Quick Add Multiple Rooms" present', qa===1);
   const fl=await f.locator('#rmFloor option').allInnerTexts(); ok('C-FO5 Floor list has Basement 1-3 only', fl.includes('Basement 03')&&!fl.some(x=>/Basement\s*0?[4-9]/.test(x)), fl.filter(x=>/Basement/.test(x)).join());
   // FO workbook build still works inside the suite
   const r=await f.locator('body').evaluate(async()=>{ const I=window.__ids; I.S.data.meal_plans.rows=[{id:'z1',v:['EP','European Plan','EP','No','No','No']}]; const {blob,total}=await I.buildWorkbook(); const ab=await blob.arrayBuffer(); let s=''; const u=new Uint8Array(ab); for(let i=0;i<u.length;i+=32768) s+=String.fromCharCode.apply(null,u.subarray(i,i+32768)); return {total,b64:btoa(s)}; });
   fs.writeFileSync('/tmp/fo_out.xlsx',Buffer.from(r.b64,'base64')); ok('C-FO6 FO Excel builds inside the suite', r.total>=1&&fs.statSync('/tmp/fo_out.xlsx').size>100000, 'rows '+r.total);
   // FO logout intercepted
   await f.locator('#btnLogout').dispatchEvent('click'); await p.waitForTimeout(900); ok('C-FO7 FO "Save & exit" returns to suite login', await p.locator('#loginForm').isVisible());
   await b.close(); ok('C-FO8 no JS errors',errs.length===0,errs.join('|')); }
 // performance: big Menu Master
 { const s=await L.open(); const {b,p,errs}=s; await L.login(p,'Hotel Alpha','ALP'); await p.click('.mod[data-mod=pos]'); const f=p.frameLocator('#frame-pos'); await f.locator('#side button').first().waitFor();
   const t0=Date.now(); const r=await f.locator('body').evaluate(async()=>{ const I=window.__ids, S=I.S; const g=(id,v)=>({id:'q'+Math.random(),v}); S.data.setup_outlets.rows=[{id:'o1',v:['COF','Coffee Shop','Coffee','Normal','Yes','Yes','Nearer','1','F&B','Coffee','Yes','No','Yes']}];
     S.data.menu_groups.rows=[{id:'g1',v:['1','Soups','Soups']}]; S.data.kitchens.rows=[{id:'k1',v:['MKT','Main','Main']}]; S.data.touch_screen_groups.rows=[{id:'t1',v:['1','Soups','Soups']}];
     const rows=[]; for(let i=1;i<=4981;i++) rows.push({id:'m'+i,v:['COF',String(i<=4981?i%9999||1:i),'Item '+i,'It'+i,'Soups','MKT','Soups','30','Food','1','1','Yes','No',String(i),'Portions','INR','100']});
     S.data.menu_master.rows=rows; const t=performance.now(); const {blob,total}=await I.buildWorkbook(); return {ms:Math.round(performance.now()-t),total,size:blob.size}; });
   ok('P1 Excel with 4,981 Menu Master rows builds', r.total>=4981, JSON.stringify(r)); ok('P2 build time under 20 s', r.ms<20000, r.ms+' ms');
   await b.close(); }
 console.log(R.join('\n'));
})();
