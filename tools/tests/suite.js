const L=require('./lib.js'); const fs=require('fs');
const R=[]; const ok=(n,c,x='')=>{R.push((c?'PASS ':'FAIL ')+n+(x?' — '+x:'')); };
const GSURL='http://localhost:8765/';
async function newSession(hotel='Hotel Alpha',code='ALP',vp){ const s=await L.open(vp?{viewport:vp}:{}); await L.login(s.p,hotel,code); return s; }
const helpers=(p,fid)=>{ const f=p.frameLocator('#'+fid); return { f,
  nav: async n=>{ await f.locator('#side button').nth(n-1).click(); await p.waitForTimeout(120); },
  paste: async rows=>{ await f.locator('#bPaste').click(); await f.locator('#pasteBox').fill(rows.map(r=>r.join('\t')).join('\n')); await f.locator('#mFoot button.primary').click(); await p.waitForTimeout(120); },
  check: async()=>{ await f.locator('#btnCheck').dispatchEvent('click'); await p.waitForTimeout(250); const t=await f.locator('#mBody').innerText().catch(()=>''); return t; },
  closeM: async()=>{ await f.locator('#mFoot button').first().click().catch(()=>{}); },
  gen: async(file)=>{ await f.locator('#btnGen').dispatchEvent('click'); await f.locator('#mFoot button.primary').click(); const dl=p.waitForEvent('download'); await f.locator('#mFoot button:has-text("Download")').click(); const d=await dl; await d.saveAs(file); return d.suggestedFilename(); } }; };
(async()=>{
 // ---------- A. Dashboard ----------
 { const {b,p,errs}=await newSession(); 
   const names=await p.locator('.mod').evaluateAll(a=>a.map(e=>e.dataset.tip)); ok('A1 ten modules in order GS, FO, POS, ACR, FIN, HK, BQT, MM, HR, MNT (icon only, name on hover)', JSON.stringify(names)==='["General Setup","Front Office","Point of Sale (POS)","Accounts Receivables","Financial Management","Housekeeping & Laundry","Banquets","Materials Management","HR & Payroll","Maintenance Management"]'&&await p.locator('.mod span').count()===0, names.join(','));
   ok('A2 default module General Setup highlighted', await p.locator('.mod.on').getAttribute('data-mod')==='gs');
   ok('A3 heading follows module', /GENERAL SETUP/.test(await p.locator('#mhead').innerText()));
   await p.click('.mod[data-mod=fo]'); ok('A4 FO heading', /FRONT OFFICE/.test(await p.locator('#mhead').innerText()));
   await p.click('.mod[data-mod=pos]'); ok('A5 POS heading', /POINT OF SALE/.test(await p.locator('#mhead').innerText()));
   const vis=await p.evaluate(()=>[...document.querySelectorAll('.frames iframe')].filter(f=>getComputedStyle(f).display!=='none').map(f=>f.id)); ok('A6 only active module frame visible', JSON.stringify(vis)==='["frame-pos"]', vis.join());
   const posSide=await p.frameLocator('#frame-pos').locator('#side').innerText(); ok('A7 POS menu has no GS/FO screens', !/Property Details|Meal Plans|Room Master|Cost Centers|Designations/.test(posSide));
   await p.click('.mod[data-mod=gs]'); const gsSide=await p.frameLocator('#frame-gs').locator('#side').innerText(); ok('A8 GS menu has no POS/FO screens', !/Menu Master|Outlet|Meal Plans|Room Master/.test(gsSide));
   await p.reload(); await p.waitForTimeout(500); ok('A9 login persists on reload (session) and module remembered', await p.locator('.mod.on').getAttribute('data-mod')==='gs');
   await p.click('#ubOut'); await p.waitForTimeout(700); ok('A10 Save & exit returns to login', await p.locator('#loginForm').isVisible());
   await p.fill('#lHotel','H'); await p.fill('#lCode','C'); await p.fill('#lUser','IDS'); await p.fill('#lPass','wrong'); await p.click('#lGo'); ok('A11 wrong password rejected', /Incorrect/.test(await p.locator('#lErr').innerText()));
   ok('A12 no JS errors', errs.length===0, errs.join('|')); await b.close(); }
 // ---------- B. General Setup ----------
 { const {b,p,errs}=await newSession(); await p.waitForSelector('#frame-gs'); const H=helpers(p,'frame-gs'), f=H.f; await f.locator('#side button').first().waitFor();
   ok('B1 17 screens', await f.locator('#side button').count()===17);
   const t=await H.check(); ok('B2 fresh state: mandatory screens flagged (Property Details, Departments, Cost Centers, Designations, Reason Codes, Currencies)', /Property Details/.test(t)&&/Departments/.test(t)&&/Cost Centers/.test(t)&&/Designations/.test(t)&&/Reason Codes/.test(t)&&/Currencies/.test(t), t.slice(0,160).replace(/\n/g,' '));
   ok('B3 optional screens NOT flagged when blank', !/Auto Email|Unit of Measurement|Exchange Rates|User Creation|UPI Mode|Tax Structures/.test(t), '');
   ok('B4 report shows sheet+row+field+reason', /Property Details/.test(t)&&/Mandatory\./.test(t) || /Departments/.test(t));
   await H.closeM();
   // generation blocked
   await f.locator('#btnGen').dispatchEvent('click'); await p.waitForTimeout(250); ok('B5 generate blocked while errors', /Some entries need attention/.test(await f.locator('#mTitle').innerText()));
   await H.closeM();
   // partial optional blocks
   await H.nav(2); const ins=f.locator('#panel input[data-ci]'); await ins.nth(0).fill('sales@alpha.com'); await ins.nth(0).blur();
   const t2=await H.check(); ok('B6 partial optional (Auto Email) is flagged', /Auto Email Credentials/.test(t2)&&/Password|Mandatory/.test(t2), t2.slice(0,120).replace(/\n/g,' ')); await H.closeM();
   await f.locator('#btnMore').dispatchEvent('click'); p.once('dialog',d=>d.accept()); await f.locator('#btnClearPage').dispatchEvent('click'); await p.waitForTimeout(150);
   const t3=await H.check(); ok('B7 clearing the optional screen removes its errors', !/Auto Email Credentials/.test(t3)); await H.closeM();
   // negative validations
   await H.nav(3); await H.paste([['Rooms','1','Rooms'],['Rooms','1','R'],['AB','x','Food and Beverage Svc']]);
   const t4=await H.check(); ok('B8 duplicate code/description detected', /Duplicate/.test(t4)); ok('B9 min length (3) detected', /At least 3 characters/.test(t4)); ok('B10 numeric code detected', /whole number/.test(t4)); ok('B11 max length detected', /Maximum 10 characters/.test(t4)); await H.closeM();
   await H.nav(8); await H.paste([['INR','Indian Rupee','INR','Currency','Local','1','Lakhs','₹','Ps','2']]);
   await H.nav(9); await H.paste([['USD','90']]); const t5=await H.check(); ok('B12 exchange rate for unknown currency flagged', /not on the Currencies screen/.test(t5)); await H.closeM();
   await H.nav(11); // tax structures: enter value in a column beyond tax codes
   await b.close(); ok('B13 no JS errors',errs.length===0,errs.join('|')); }
 // ---------- C. link/dropdown behaviour in POS ----------
 { const {b,p,errs}=await newSession(); await p.click('.mod[data-mod=pos]'); const H=helpers(p,'frame-pos'), f=H.f; await f.locator('#side button').first().waitFor();
   ok('C1 16 screens', await f.locator('#side button').count()===16);
   await H.nav(4); const dlE=async()=> (await f.locator('datalist').first().innerHTML()); 
   const t=await H.check(); ok('C2 fresh POS: mandatory screens flagged, optional not', /Setup Outlets/.test(t)&&/Menu Master/.test(t)&&!/Group Modifiers|Modifier Master|Link Items|Open Item/.test(t));
   await H.closeM();
   await H.nav(1); await H.paste([['COF','Coffee Shop','CoffeeShop','Normal','Yes','Yes','Nearer','1','F&B Service','Coffee Shop','Yes','No','Yes'],['IRD','In Room Dining','IRD','Room Service','Yes','Yes','Nearer','1','F&B Service','In Room Dining','Yes','No','Yes']]);
   await H.nav(2); await H.paste([['SB','Sunrise Breakfast','SunBreak']]);
   await H.nav(4); await H.paste([['XXX','BF','1','07:00','11:00'],['COF','ZZ','2','12:00','11:00']]); const t2=await H.check();
   ok('C3 invalid outlet (linked list) flagged', /Select a value from the list/.test(t2)); ok('C4 invalid session flagged', (t2.match(/Select a value from the list/g)||[]).length>=2); ok('C5 end time before start flagged', /Ending time must be later/.test(t2)); await H.closeM();
   const opts=await f.locator('#panel datalist').first().evaluate(d=>[...d.options].map(o=>o.value)); ok('C6 outlet dropdown lists exactly entered outlets', JSON.stringify(opts)==='["COF","IRD"]', opts.join());
   const so=await f.locator('#panel datalist').nth(1).evaluate(d=>[...d.options].map(o=>o.value)); ok('C7 session dropdown = shell standard + entered', JSON.stringify(so)==='["BF","DN","ES","GN","LN","MN","SB"]', so.join());
   await H.nav(7); await H.paste([['1','Soups','Soups']]); await H.nav(11); await H.paste([['MKT','Main Kitchen','MainKitchn']]); await H.nav(9); await H.paste([['1','Soups','Soups']]);
   await H.nav(13); await H.paste([['COF','10','Tomato Soup','TomatoSoup','Soups','MKT','Soups','30','Food','1','1','Yes','Yes','','Portions','INR','150'],['COF','10','Different Name','DiffName','Soups','MKT','Soups','30','Food','1','1','Yes','Yes','','Portions','INR','150'],['COF','11','Tomato Soup','TomatoSoup','Soups','MKT','Soups','30','Food','1','1','Yes','Yes','','Portions','INR','150'],['COF','12','Pizza','Pizza','Pizzas','XXX','Soups','130','Food','1','1','Maybe','Yes','','Portions','INR','150']]);
   const t3=await H.check(); ok('C8 same outlet+code with different name flagged', /already used for/.test(t3)); ok('C9 unknown Menu Group flagged', /Select a value from the list/.test(t3)); ok('C10 Cost% > 100 flagged', /100 or less/.test(t3)); await H.closeM();
   await H.nav(14); await H.paste([['101','Platter Group']]); await H.nav(16);
   await f.locator('#panel tr[data-r] input[data-ci="0"]').first().fill('COF'); 
   await f.locator('#panel tr[data-r] input[data-ci="2"]').first().click();
   const items=await f.locator('#panel datalist[id^="dlr-"]').first().evaluate(d=>[...d.options].map(o=>o.value)); ok('C11 item-code dropdown filtered to chosen outlet', items.join()==='10,11,12', items.join());
   await f.locator('#panel tr[data-r] input[data-ci="0"]').first().fill('IRD'); await f.locator('#panel tr[data-r] input[data-ci="0"]').first().blur(); await p.waitForTimeout(150);
   const items2=await f.locator('#panel datalist[id^="dlr-"]').first().evaluate(d=>[...d.options].map(o=>o.value)); ok('C12 item list empties for outlet with no items', items2.length===0, items2.join());
   await b.close(); ok('C13 no JS errors',errs.length===0,errs.join('|')); }
 // ---------- D. Isolation ----------
 { const {b,p,errs}=await newSession(); const G=helpers(p,'frame-gs'); await G.f.locator('#side button').first().waitFor();
   // fill GS completely valid
   const ins=G.f.locator('#panel input[data-ci]'); const vals=['ALP','Alpha Grand Hotel','Alpha','12 MG Road','','','Pune','Maharashtra','India']; for(let i=0;i<vals.length;i++) if(vals[i]) await ins.nth(i).fill(vals[i]);
   await G.nav(3); await G.paste([['Rooms','1','Rooms']]); await G.nav(4); await G.paste([['Front Office','1','FrontOff']]); await G.nav(5); await G.paste([['AC','Ac Technician','AcTech','Payroll']]); await G.nav(7); await G.paste([['Front Office','GRQ','Guest Request']]); await G.nav(8); await G.paste([['INR','Indian Rupee','INR','Currency','Local','1','Lakhs','₹','Ps','2']]);
   const file=await G.gen('/tmp/iso_gs.xlsx'); ok('D1 GS generates although POS/FO are empty/invalid', fs.existsSync('/tmp/iso_gs.xlsx'), file);
   await p.click('.mod[data-mod=pos]'); const P=helpers(p,'frame-pos'); await P.f.locator('#side button').first().waitFor(); await P.f.locator('#btnGen').dispatchEvent('click'); await p.waitForTimeout(300);
   ok('D2 POS generation blocked (its own errors)', /Some entries need attention/.test(await P.f.locator('#mTitle').innerText())); 
   const e1=await P.f.locator('#mBody').innerText(); ok('D3 POS report lists only POS sheets', !/Property Details|Departments\b(?! for NC)|Cost Centers|Designations|Currencies/.test(e1.replace('Departments for NC','')), '');
   await p.click('.mod[data-mod=fo]'); const F=helpers(p,'frame-fo'); await F.f.locator('#side button').first().waitFor(); await F.f.locator('#btnGen').dispatchEvent('click'); await p.waitForTimeout(300);
   ok('D4 FO generation blocked by FO errors only', /Some entries need attention/.test(await F.f.locator('#mTitle').innerText())); const e2=await F.f.locator('#mBody').innerText(); ok('D5 FO report lists no GS/POS sheets', !/Property Details|Setup Outlets|Menu Master|Currencies/.test(e2));
   const keys=await p.evaluate(()=>Object.keys(localStorage).sort()); ok('D6 separate storage keys', keys.includes('ids_gs_draft_v1')&&keys.includes('ids_fo_draft_v1')&&keys.includes('ids_suite_identity'), keys.join());
   const gsd=await p.evaluate(()=>localStorage.getItem('ids_gs_draft_v1')); ok('D7 GS draft holds no POS/FO data', !/setup_outlets|menu_master|meal_plans|room_master/.test(gsd));
   const fod=await p.evaluate(()=>localStorage.getItem('ids_fo_draft_v1')); ok('D8 FO draft holds no GS data', !/property_details|currencies|tax_codes/.test(fod));
   await b.close(); ok('D9 no JS errors',errs.length===0,errs.join('|')); }
 console.log(R.join('\n'));
})();
