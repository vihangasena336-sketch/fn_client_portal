const L=require('./lib.js'); let pass=0,fail=0; const ok=(n,c,x)=>{console.log((c?'PASS ':'FAIL ')+n+(x?' — '+x:''));c?pass++:fail++};
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP'); await p.click('.mod[data-mod=pos]');
 const f=p.frameLocator('#frame-pos'); await f.locator('#side button').first().waitFor();
 p.on('dialog',d=>d.accept());
 // outlets: add one
 await f.locator('#side button').nth(0).click(); const ins=f.locator('#panel tr[data-r] input'); const n=await ins.count(); console.log('outlet inputs',n);
 const fr=p.frames().find(x=>x.url().includes('/pos/'));
 const oc=await fr.evaluate(()=>{const A=window.__idsApi,m=A.BY.setup_outlets,d=A.S.data.setup_outlets;const r=A.blank(m);r.v[A.colIdx(m,'B')]='COF';r.v[A.colIdx(m,'C')]='Coffee Shop';d.rows=[r];A.render();return A.optsOf(A.BY.table_master,A.BY.table_master.cols[0],null)});
 ok('outlet options for tables',oc.includes('COF'),oc.join());
 await f.locator('#side button').nth(9).click(); await p.waitForTimeout(200);
 ok('quick add section',await f.locator('.room-bulk').count()===1);
 await f.locator('#tbOutlet').selectOption('COF'); await f.locator('#tbPrefix').fill('T'); await f.locator('#tbStart').fill('1'); await f.locator('#tbCount').fill('10'); await f.locator('#tbCovers').fill('4'); await f.locator('#tbLoc').fill('Left Side');
 await f.locator('#bPrepareTables').click(); ok('preview 10',await f.locator('.tb-cov').count()===10);
 await f.locator('.tb-loc').nth(3).fill('Window'); await f.locator('#bConfirmTables').click(); await p.waitForTimeout(300);
 const rows=await fr.evaluate(()=>window.__ids.rowsOf(window.__ids.BY.table_master).map(r=>r.v.join('/')));
 ok('10 rows added with override',rows.length===10&&rows[3]==='COF/T4/4/Window'&&rows[0]==='COF/T1/4/Left Side',rows.slice(0,4).join(' | '));
 // duplicate skip
 await f.locator('#tbOutlet').selectOption('COF'); await f.locator('#tbPrefix').fill('T'); await f.locator('#tbStart').fill('8'); await f.locator('#tbCount').fill('5'); await f.locator('#tbCovers').fill('2'); await f.locator('#tbLoc').fill('Patio');
 await f.locator('#bPrepareTables').click(); ok('dups skipped (T8-T10 exist → 2 new)',await f.locator('.tb-cov').count()===2);
 // overflow cap 25
 await f.locator('#tbStart').fill('20'); await f.locator('#tbCount').fill('20'); await f.locator('#bPrepareTables').click(); await f.locator('#bConfirmTables').click(); await p.waitForTimeout(200);
 const nn=await fr.evaluate(()=>window.__ids.rowsOf(window.__ids.BY.table_master).length); ok('cap blocks overflow',nn===10,String(nn));
 // too long
 await f.locator('#tbPrefix').fill('TBL'); await f.locator('#tbStart').fill('100'); await f.locator('#tbCount').fill('5'); await f.locator('#bPrepareTables').click(); ok('5-char limit message',await f.locator('.tb-cov').count()===0);
 const v=await fr.evaluate(()=>window.__ids.validateModule('table_master').list.length); ok('generated rows validate',v===0,String(v));
 ok('no js errors',errs.length===0,errs.join(';')); console.log(pass,'pass',fail,'fail'); await b.close();
})();
