const L=require('./lib.js'); const fs=require('fs');
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP');
 const f=p.frameLocator('#frame-gs'); await f.locator('#side button').first().waitFor();
 const nav=async n=>{ await f.locator('#side button').nth(n-1).click(); await p.waitForTimeout(150); };
 const paste=async(rows)=>{ await f.locator('#bPaste').click(); await f.locator('#pasteBox').fill(rows.map(r=>r.join('\t')).join('\n')); await f.locator('#mFoot button.primary').click(); await p.waitForTimeout(150); };
 // 1 Property details (typing)
 const vals=['ALP','Alpha Grand Hotel','Alpha','12 MG Road','','','Pune','Maharashtra','India','411001','020 1234 5678','info@alpha.com','www.alpha.com','27ABCDE1234F1Z5','ABCDE1234F','','' ];
 const ins=f.locator('#panel input[data-ci]'); for(let i=0;i<vals.length;i++){ if(vals[i]) await ins.nth(i).fill(vals[i]); }
 await nav(3); await paste([['Rooms','1','Rooms'],['Food and Beverage','2','F&B'],['Front Desk','3','FDK']]);
 await nav(4); await paste([['Front Office','1','FrontOff'],['Housekeeping','2','HSK']]);
 await nav(5); await paste([['AC','Ac Technician','AcTech','Payroll'],['GM','General Manager','GenMgr','Front Office']]);
 await nav(7); await paste([['Front Office','GRQ','Guest Request'],['Point of Sale','VOI','Void Item']]);
 await nav(8); await paste([['INR','Indian Rupee','INR','Currency','Local','1','Lakhs','₹','Ps','2'],['USD','United States Dollar','USD','Currency','Foreign','83','Millions','$','Cents','2']]);
 await p.screenshot({path:'/tmp/gs_cur.png'});
 const chk=async()=>{ await p.locator('#frame-gs').scrollIntoViewIfNeeded(); await f.locator('#btnCheck').dispatchEvent('click'); await p.waitForTimeout(300); };
 await chk();
 const txt=await f.locator('#mBody').innerText().catch(()=>'' ); console.log('CHECK1:',txt.slice(0,300));
 await f.locator('#mFoot button').first().click().catch(()=>{});
 await f.locator('#btnGen').dispatchEvent('click'); await f.locator('#mFoot button.primary').click();
 const dl=p.waitForEvent('download'); await f.locator('#mFoot button:has-text("Download")').click(); const d=await dl; await d.saveAs('/tmp/gs_out.xlsx'); console.log('downloaded',d.suggestedFilename());
 await b.close(); console.log(errs.join('\n')||'no js errors');
})();
