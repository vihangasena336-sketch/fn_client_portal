const L=require('./lib.js'); const fs=require('fs');
const R=[]; const ok=(n,c,x='')=>{R.push((c?'PASS ':'FAIL ')+n+(x?' — '+x:'')); };
const helpers=(p,fid)=>{ const f=p.frameLocator('#'+fid); return { f,
  nav: async n=>{ await f.locator('#side button').nth(n-1).click(); await p.waitForTimeout(120); },
  paste: async rows=>{ await f.locator('#bPaste').click(); await f.locator('#pasteBox').fill(rows.map(r=>r.join('\t')).join('\n')); await f.locator('#mFoot button.primary').click(); await p.waitForTimeout(120); },
  check: async()=>{ await f.locator('#btnCheck').dispatchEvent('click'); await p.waitForTimeout(250); return await f.locator('#mBody').innerText().catch(()=>''); },
  closeM: async()=>{ await f.locator('#mFoot button').first().click().catch(()=>{}); },
  gen: async(file)=>{ await f.locator('#btnGen').dispatchEvent('click'); await f.locator('#mFoot button.primary').click(); const dl=p.waitForEvent('download'); await f.locator('#mFoot button:has-text("Download")').click(); const d=await dl; await d.saveAs(file); return d.suggestedFilename(); } }; };
(async()=>{
 // ---- GS: tax structures dynamic columns, user creation link ----
 { const {b,p,errs}=await (async()=>{const s=await L.open(); await L.login(s.p,'Hotel Alpha','ALP'); return s;})(); const G=helpers(p,'frame-gs'), f=G.f; await f.locator('#side button').first().waitFor();
   await G.nav(11); const hdrs=await f.locator('#panel thead th').allInnerTexts(); ok('G1 Tax Structure headers follow Tax Codes (CGT,SGT,IGT,...)', /CGT/.test(hdrs.join())&&/SGT/.test(hdrs.join())&&/PKC/.test(hdrs.join())&&!/Column/.test(hdrs.join()), hdrs.join('|').replace(/\n/g,' ').slice(0,160));
   await G.nav(10); await f.locator('#panel tr[data-r]').nth(0).locator('input[data-ci="0"]').fill('XYZ'); await p.waitForTimeout(100); // rename first tax code
   await G.nav(11); const h2=(await f.locator('#panel thead th').allInnerTexts()).join(); ok('G2 renaming a Tax Code updates Tax Structures header', /XYZ/.test(h2));
   await G.nav(5); await G.paste([['AC','Ac Technician','AcTech','Payroll'],['GM','General Manager','GenMgr','Front Office']]);
   await G.nav(16); await G.paste([['Anil Kumar','Anil','General Manager','Yes','Yes','Yes','Yes','Yes','Yes','Yes','N/A','Yes','Yes','Yes','Yes','Yes','Yes'],['Beena Rao','Beena','Nobody','Yes','Yes','Yes','Yes','Yes','Yes','Yes','N/A','Yes','Yes','Yes','Yes','Yes','Yes']]);
   const t=await G.check(); ok('G3 designation must exist on Designations screen', /Select a value from the list/.test(t)); await G.closeM();
   await G.nav(17); const rows=await f.locator('#panel tr[data-r]').count(); ok('G4 User Creation 2 has one row per user', rows===2, String(rows));
   const first=await f.locator('#panel tr[data-r]').first().locator('td.ro').first().innerText(); ok('G5 User Creation 2 shows user name from User Creation 1', first==='Anil Kumar', first);
   await b.close(); ok('G6 no JS errors',errs.length===0,errs.join('|')); }
 // ---- Excel fidelity + persistence + draft ----
 { const s=await L.open(); const {b,p,errs}=s; await L.login(p,'Hotel Alpha','ALP'); const G=helpers(p,'frame-gs'), f=G.f; await f.locator('#side button').first().waitFor();
   const ins=f.locator('#panel input[data-ci]'); const vals=['ALP','Alpha Grand Hotel','Alpha','12 MG Road','','','Pune','Maharashtra','India']; for(let i=0;i<vals.length;i++) if(vals[i]) await ins.nth(i).fill(vals[i]);
   await G.nav(3); await G.paste([['Rooms','1','Rooms']]); await G.nav(4); await G.paste([['Front Office','1','FrontOff']]); await G.nav(5); await G.paste([['AC','Ac Technician','AcTech','Payroll'],['GM','General Manager','GenMgr','Front Office']]); await G.nav(7); await G.paste([['Front Office','GRQ','Guest Request']]); await G.nav(8); await G.paste([['INR','Indian Rupee','INR','Currency','Local','1','Lakhs','₹','Ps','2']]);
   await G.nav(11); await f.locator('#panel tr[data-r]').first().locator('input[data-ci="1"]').fill('6'); await f.locator('#panel tr[data-r]').first().locator('input[data-ci="2"]').fill('6');
   await G.nav(16); await G.paste([['Anil Kumar','Anil','General Manager','Yes','Yes','Yes','Yes','Yes','Yes','Yes','N/A','Yes','Yes','Yes','Yes','Yes','Yes']]);
   await G.nav(17); const sel=f.locator('#panel tr[data-r]').first().locator('select'); for(let i=0;i<5;i++) await sel.nth(i).selectOption('Yes');
   await G.nav(9); await G.paste([['INR','1']]);
   const t=await G.check(); ok('F0 GS fully valid with optional screens used', !/Some entries/.test(t), t.slice(0,200));
   await p.waitForTimeout(600); // autosave
   // reload persistence
   await p.reload(); await p.waitForTimeout(800); const G2=helpers(p,'frame-gs'); await G2.f.locator('#side button').first().waitFor(); await G2.nav(5); const n=await G2.f.locator('#panel tr[data-r]').count(); ok('I1 data persists after reload', n===2, String(n));
   // draft file save + clear + reload draft
   await G2.f.locator('#btnMore').dispatchEvent('click'); const dlp=p.waitForEvent('download'); await G2.f.locator('#btnSaveDraft').dispatchEvent('click'); const dd=await dlp; await dd.saveAs('/tmp/gs_draft.json'); ok('I2 draft file saved', fs.statSync('/tmp/gs_draft.json').size>500);
   await G2.f.locator('#btnMore').dispatchEvent('click'); p.once('dialog',d=>d.accept()); await G2.f.locator('#btnResetAll').dispatchEvent('click'); await p.waitForTimeout(300); await G2.nav(5); ok('I3 clear everything empties module', await G2.f.locator('#panel tr[data-r]').count()===1);
   await G2.f.locator('#btnMore').dispatchEvent('click'); await G2.f.locator('#fileDraft').setInputFiles('/tmp/gs_draft.json'); await p.waitForTimeout(400); await G2.nav(5); ok('I4 draft file restores data', await G2.f.locator('#panel tr[data-r]').count()===2);
   await G2.f.locator('#fileDraft').setInputFiles('/tmp/menu_in.png'); await p.waitForTimeout(300); ok('I5 invalid draft rejected politely', /not a valid/.test(await G2.f.locator('#toast').innerText()));
   const name=await G2.gen('/tmp/gs_full.xlsx'); ok('F1 GS Excel generated with optional screens filled', fs.existsSync('/tmp/gs_full.xlsx'), name);
   // POS draft cannot be loaded into GS
   await b.close(); ok('F2 no JS errors',errs.length===0,errs.join('|')); }
 // ---- mobile ----
 { const s=await L.open({viewport:{width:390,height:800},isMobile:true,hasTouch:true}); const {b,p,errs}=s; await L.login(p,'Hotel Alpha','ALP'); const f=p.frameLocator('#frame-gs'); await f.locator('#mSel').waitFor();
   await p.screenshot({path:'/tmp/m_gs.png'});
   const sw=await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1); ok('H1 dashboard has no horizontal page scroll at 390px', sw);
   const fsw=await f.locator('body').evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1); ok('H2 module has no horizontal page scroll at 390px', fsw);
   await f.locator('#mSel').selectOption({index:2}); await p.waitForTimeout(200); ok('H3 mobile screen picker works', /Departments/.test(await f.locator('#panel h2').innerText()));
   await p.click('.mod[data-mod=pos]'); const g=p.frameLocator('#frame-pos'); await g.locator('#mSel').waitFor(); await g.locator('#mSel').selectOption({index:12}); await p.waitForTimeout(200); await p.screenshot({path:'/tmp/m_pos.png'});
   ok('H4 POS menu master on mobile', /Menu Master/.test(await g.locator('#panel h2').innerText()));
   await b.close(); ok('H5 no JS errors',errs.length===0,errs.join('|')); }
 console.log(R.join('\n'));
})();
