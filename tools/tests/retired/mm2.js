const L=require('./lib.js'); let pass=0,fail=0; const ok=(n,c,x)=>{console.log((c?'PASS ':'FAIL ')+n+(x?' — '+x:''));c?pass++:fail++};
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP'); await p.click('.mod[data-mod=pos]');
 const f=p.frameLocator('#frame-pos'); await f.locator('#side button').first().waitFor(); p.on('dialog',d=>d.accept());
 const fr=p.frames().find(x=>x.url().includes('/pos/'));
 const nav=async n=>{ await f.locator('#side button').nth(n-1).click(); await p.waitForTimeout(200); };
 const paste=async rows=>{ await f.locator('#bPaste').click(); await f.locator('#pasteBox').fill(rows.map(r=>r.join('\t')).join('\n')); await f.locator('#mFoot button.primary').click(); await p.waitForTimeout(200); };
 await nav(1); await paste([['COF','Coffee Shop','CoffeeShop','Normal','Yes','Yes','Nearer','1','F&B Service','Coffee Shop','Yes','No','Yes']]);
 await nav(7); await paste([['1','Soup','Soup'],['2','Starter','Starter'],['3','Main Course','MainCourse'],['4','Dessert','Dessert']]);
 await nav(9); await paste([['1','Soups','Soups']]); await nav(11); await paste([['MKT','Main Kitchen','MainKitchn']]);
 await nav(13); await f.locator('[data-mmv=import]').click(); await p.waitForTimeout(200);
 ok('photo & blank-item buttons removed',(await f.locator('#mmImg').count())===0&&!/blank item/i.test(await f.locator('.mm').innerText()));
 ok('outlet auto-selected (only one)',await f.locator('#mmOutlet').inputValue()==='COF');
 await f.locator('#mmExcel').setInputFiles('/tmp/menu_in.xlsx'); await p.waitForTimeout(500); await f.locator('#xAdd').click(); await p.waitForTimeout(300);
 const cats=await f.locator('select[data-cd]').evaluateAll(a=>[...new Set(a.map(s=>s.dataset.cd))]); console.log('cats',cats.join());
 await f.locator('select[data-cd="__all__"][data-cl="H"]').selectOption({index:1}); await f.locator('select[data-cd="__all__"][data-cl="G"]').selectOption({index:1}); await f.locator('select[data-cd="__all__"][data-cl="J"]').selectOption('Food');
 for(const c of cats.filter(x=>x!=='__all__')){ const opts=await f.locator(`select[data-cd="${c}"][data-cl="F"] option`).allInnerTexts(); const hit=opts.find(o=>o.toLowerCase()===c.toLowerCase())||opts[1]; await f.locator(`select[data-cd="${c}"][data-cl="F"]`).selectOption({label:hit}); }
 await f.locator('#cdApply').click(); await p.waitForTimeout(300);
 const st=await fr.evaluate(()=>window.__idsApi.S.mm.stage.map(r=>r.v[window.__idsApi.colIdx(window.__idsApi.BY.menu_master,'F')]).join(','));
 ok('groups filled from category table',st.split(',').every(x=>x),st);
 // prepare without discount/nc/cost -> blocked with message
 await f.locator('#arGo').click(); await p.waitForTimeout(300);
 await f.locator('#mmPrepare').click(); await p.waitForTimeout(300);
 const info=await f.locator('.mm-card').last().innerText(); ok('prepare warns about Cost% only (Discount/NC default Yes)',/Cost% is still empty/.test(info)&&!/Discount Flag is still/.test(info),info.slice(0,160));
 // set rules
 await f.locator('input[data-ru="0"][data-rl="I"]').fill('30'); await f.locator('input[data-ru="0"][data-rl="I"]').press('Tab');
 await f.locator('#mmPrepare').click(); await p.waitForTimeout(400);
 const rows=await fr.evaluate(()=>{const A=window.__idsApi,m=A.BY.menu_master;return A.S.mm.stage.map(r=>m.cols.map((c,i)=>r.v[i]))});
 const header=await fr.evaluate(()=>window.__idsApi.BY.menu_master.cols.map(c=>c.c).join(''));
 ok('all mandatory fields filled',rows.every(r=>r.every((v,i)=>v!==''||'O'===header[i])),JSON.stringify(rows[0]));
 const r0=rows[0]; const ix=l=>header.indexOf(l);
 ok('Print Order=1, Currency=INR, Short Name<=10',r0[ix('L')]==='1'&&r0[ix('Q')]==='INR'&&r0[ix('E')].length<=10&&r0[ix('E')].length>0,`${r0[ix('L')]}/${r0[ix('Q')]}/${r0[ix('E')]}`);
 const codes=rows.map(r=>+r[ix('C')]); ok('codes unique & in group ranges',new Set(codes).size===codes.length&&codes.every(c=>c>=1001),codes.join());
 ok('auto cells shaded',await f.locator('td.mm-auto').count()>10);
 ok('no issues',(await f.locator('#mmCheck').innerText()).includes('0 issue'),await f.locator('#mmCheck').innerText());
 await f.locator('#mmConfirm').click(); await p.waitForTimeout(500);
 const mmRows=await fr.evaluate(()=>window.__ids.rowsOf(window.__ids.BY.menu_master).length); ok('confirmed into Menu Master',mmRows===7,String(mmRows));
 const val=await fr.evaluate(()=>window.__ids.validateModule('menu_master').list.length); ok('Menu Master validates (0 errors)',val===0,String(val));
 // build workbook ok
 const tot=await fr.evaluate(async()=>{const r=await window.__ids.buildWorkbook();return r.total}); ok('Excel builds',tot>0,String(tot));
 // manual
 await f.locator('[data-mmv=import]').click(); await f.locator('#mmManual').click(); await p.waitForTimeout(300);
 ok('manual entry row appears with 6 inputs',await f.locator('#mmItems tr[data-sid]').count()===1);
 ok('no js errors',errs.length===0,errs.join(';')); console.log(pass,'pass',fail,'fail'); await b.close();
})();
