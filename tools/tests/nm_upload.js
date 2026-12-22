// Upload your own Excel file into a new-module screen (HR Employee Master 1): Excel date cells must arrive as dates.
const L=require('./lib.js'); const {execSync}=require('child_process');
(async()=>{
 execSync(`python3 - <<'PY'
import openpyxl, datetime
wb=openpyxl.Workbook(); ws=wb.active
ws.append(['Emp No','Title','Surname','Given Name','Date of Birth','Gender','Marital Status','Nationality','Address','City','State','Country','Pin','Mobile'])
ws.append([501,'Mr','Rao','Ravi',datetime.datetime(1990,5,17),'Male','Married','Indian','12 MG Road','Pune','MH','India','411001','9000000001'])
ws.append([502,'Ms','Iyer','Latha',datetime.datetime(1988,12,1),'Female','Single','Indian','4 Park St','Chennai','TN','India','600001','9000000002'])
wb.save('/tmp/nm_upload_in.xlsx')
PY`);
 const {b,p,errs}=await L.open(); await L.login(p,'Hotel Up','UP'); await p.click('.mod[data-mod="hr"]'); const f=p.frameLocator('#frame-hr'); await f.locator('#side button').first().waitFor();
 await f.locator('#side button').nth(8).click(); await p.waitForTimeout(150);
 await f.locator('#bUpload').click(); await f.locator('#upFile').setInputFiles('/tmp/nm_upload_in.xlsx'); await f.locator('#upBody table').first().waitFor();
 // match the columns the app could not guess by name
 const map={ 'Employee ID':'Emp No','Last Name':'Surname','First Name':'Given Name','Residential Address 1':'Address','Residential City':'City','Residential State':'State','Residential Country':'Country','Residential Pin Code':'Pin','Residential Mobile':'Mobile' };
 const rows=f.locator('#upBody table.formtable').first().locator('tbody tr'); const n=await rows.count();
 for(let i=0;i<n;i++){ const lab=(await rows.nth(i).locator('td').first().innerText()).replace(/\s*\*/,'').trim(); const sel=rows.nth(i).locator('select'); 
   const want=map[lab]||lab; const opts=await sel.locator('option').allInnerTexts(); const hit=opts.findIndex(o=>o.startsWith(want+' (')); if(hit>0) await sel.selectOption({index:hit}); }
 await f.locator('#mFoot button.primary').click(); await p.waitForTimeout(300);
 const vals=await f.locator('#panel tr[data-r]').first().evaluate(tr=>[...tr.querySelectorAll('[data-ci]')].map(e=>e.value));
 const res={dob:vals[5], id:vals[0], last:vals[2], cnt:await f.locator('#cnt').innerText()};
 console.log(JSON.stringify(res)); let fail=0; const ok=(c,m)=>{ if(!c){fail++;console.log('FAIL',m)} else console.log('PASS',m) };
 ok(res.dob==='1990-05-17','Excel date cell arrives as 1990-05-17 ('+res.dob+')'); ok(res.id==='501','Employee ID 501'); ok(/2 rows/.test(res.cnt),'2 rows added: '+res.cnt);
 ok(errs.length===0,'no JS errors '+errs.join('|')); await b.close(); process.exit(fail?1:0);
})();
