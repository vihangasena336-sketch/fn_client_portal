// POS Menu Master "Add menu": 4 steps, photo/PDF capture, Menu Type auto-detect, default mapping, group-wise item code range, no Excel way-in.
const L=require('./lib.js'); let pass=0,fail=0; const ok=(n,c,x)=>{console.log((c?'PASS ':'FAIL ')+n+(x?' — '+x:''));c?pass++:fail++};
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP'); await p.click('.mod[data-mod=pos]');
 const f=p.frameLocator('#frame-pos'); await f.locator('#side button').first().waitFor(); p.on('dialog',d=>d.accept());
 const fr=p.frames().find(x=>x.url().includes('/pos/'));
 const nav=async n=>{ await f.locator('#side button').nth(n-1).click(); await p.waitForTimeout(200); };
 const paste=async rows=>{ await f.locator('#bPaste').click(); await f.locator('#pasteBox').fill(rows.map(r=>r.join('\t')).join('\n')); await f.locator('#mFoot button.primary').click(); await p.waitForTimeout(200); };
 await nav(1); await paste([['COF','Coffee Shop','CoffeeShop','Normal','Yes','Yes','Nearer','1','F&B Service','Coffee Shop','Yes','No','Yes']]);
 await nav(11); await paste([['MKT','Main Kitchen','MainKitchn']]);
 // unit test of the Menu Type detection
 const dt=await fr.evaluate(()=>{const d=window.IDS_MENU._detectType;return [['Soups','Tomato Soup'],['Main Course','Beer Battered Fish'],['Soft Drinks','Coca Cola'],['Beverages','Fresh Lime Soda'],['Beer','Kingfisher'],['Whisky','Royal Stag'],['Bar','Old Monk Rum'],['Mocktails','Virgin Mojito'],['Starters','Paneer Tikka'],['Hot Beverages','Masala Tea'],['Tea Time Snacks','Samosa'],['Cigarettes','Gold Flake'],['Specials','Chicken Biryani'],['Juices','Vegetable Juice'],['Cocktails','Mojito']].map(a=>d(a[0],a[1]))});
 ok('Menu Type detection',dt.join()==='Food,Food,Soft Drink,Soft Drink,Liquor,Liquor,Liquor,Soft Drink,Food,Soft Drink,Food,Tobacco,Food,Soft Drink,Liquor',dt.join());
 await nav(13); await f.locator('[data-mmv=import]').click(); await p.waitForTimeout(300);
 ok('only two ways in: Type items and Photo/PDF (Excel removed)',await f.locator('#mmManual').count()===1&&await f.locator('label[for=mmPhoto]').count()===1&&await f.locator('#mmExcel,#mmTpl').count()===0&&!/Excel/i.test(await f.locator('.mm-methods').innerText()));
 ok('4-step bar',await f.locator('.mm-steps li').count()===4&&/Item code range/.test(await f.locator('.mm-steps').innerText()));
 // capture from a text PDF
 await f.locator('#mmPhoto').setInputFiles('/tmp/menu6.pdf'); await p.waitForTimeout(2500);
 const st=await fr.evaluate(()=>window.__idsApi.S.mm.stage.map(r=>[r.v[4],r.v[2],r.v[16],r.v[8],r.v[6]]));   // group,name,rate,type,tsg
 console.log(JSON.stringify(st));
 ok('9 items captured with their groups and rates',st.length===9&&st[0][0]==='Soups'&&st[0][2]==='120'&&new Set(st.map(r=>r[0])).size===5,JSON.stringify(st.map(r=>r[0])));
 const ty=Object.fromEntries(st.map(r=>[r[1],r[3]]));
 ok('Menu Type auto: Food / Soft Drink / Liquor',ty['Tomato Soup']==='Food'&&ty['Paneer Tikka']==='Food'&&ty['Coca Cola']==='Soft Drink'&&ty['Fresh Lime Soda']==='Soft Drink'&&ty['Kingfisher Strong']==='Liquor'&&ty['Royal Stag 30ml']==='Liquor',JSON.stringify(ty));
 ok('grid shows Touch Screen Group and Menu Type columns',/Touch Screen Group/.test(await f.locator('#mmGrid thead').innerText())&&/Menu Type/.test(await f.locator('#mmGrid thead').innerText())&&await f.locator('#mmGrid tr[data-sid] select').count()===9);
 ok('groups-to-be-created notice (menu + touch screen)',/Menu Groups.*new — Soups, Starters, Soft Drinks, Beer, Whisky/.test(await f.locator('.info',{hasText:'will create'}).innerText()),await f.locator('.info',{hasText:'will create'}).innerText());
 // change one type by hand, then rename the item: the hand choice stays
 const row=f.locator('#mmGrid tr[data-sid]').nth(8); await row.locator('select').selectOption('Others'); await row.locator('[data-sci="2"]').fill('Royal Stag Large'); await p.waitForTimeout(150);
 ok('hand-chosen Menu Type is kept when the name changes',await row.locator('select').inputValue()==='Others');
 await row.locator('select').selectOption('Liquor');
 // touch screen group typed for one item
 await f.locator('#mmGrid tr[data-sid]').nth(2).locator('[data-sci="6"]').fill('Hot Starters'); await p.waitForTimeout(100);
 await f.locator('#mmNext1').click(); await p.waitForTimeout(400);
 ok('step 2: Default data',/Default data/.test(await f.locator('.mm-steps li.on').innerText()));
 const defs=await f.locator('[data-df]').evaluateAll(a=>Object.fromEntries(a.map(e=>[e.dataset.df,e.value])));
 ok('8 default fields: Kitchen, Cost %, Print Order, Default Bill, Discount, NC, UOM, Currency (no Menu Type)',Object.keys(defs).sort().join('')==='GIKLMNPQ',Object.keys(defs).join());
 await f.locator('#mmNext2').click(); await p.waitForTimeout(300);
 ok('next blocked until Kitchen and Cost % are mapped',/Default data is still missing/.test(await f.locator('.info').allInnerTexts().then(a=>a.join(' ')))&&/Default data/.test(await f.locator('.mm-steps li.on').innerText()));
 await f.locator('[data-df=G]').selectOption('MKT'); await f.locator('[data-df=I]').fill('30'); await f.locator('[data-df=I]').press('Tab');
 for (const g of ['Soft Drinks','Beer','Whisky']) await f.locator(`[data-gt="${g}"]`).uncheck();
 await f.locator('#mmApply').click(); await p.waitForTimeout(300);
 const chips=await f.locator('#mmGroups tbody tr').evaluateAll(a=>a.map(r=>r.cells[1].innerText+':'+(r.cells[3].innerText.includes('complete')?'ok':'missing')));
 ok('only the ticked food groups are complete',chips.join()==='Soups:ok,Starters:ok,Soft Drinks:missing,Beer:missing,Whisky:missing',chips.join());
 await f.locator('#gtAll').check(); await f.locator('#gtAll').uncheck(); for (const g of ['Soft Drinks','Beer','Whisky']) await f.locator(`[data-gt="${g}"]`).check();
 await f.locator('[data-df=I]').fill('25'); await f.locator('[data-df=I]').press('Tab'); await f.locator('[data-df=L]').fill('2'); await f.locator('[data-df=L]').press('Tab'); await f.locator('[data-df=M]').selectOption('No'); await f.locator('#mmApply').click(); await p.waitForTimeout(300);
 await f.locator('#mmNext2').click(); await p.waitForTimeout(500);
 ok('step 3: Item code range',/Item code range/.test(await f.locator('.mm-steps li.on').innerText())&&await f.locator('#mmRanges tbody tr').count()===5);
 const rg=await f.locator('#mmRanges tbody tr').evaluateAll(a=>a.map(r=>r.querySelectorAll('input')[0].value+'|'+r.querySelectorAll('input')[1].value));
 ok('NO range is filled in automatically (customer decides)',rg.every(x=>x==='|'),rg.join());
 const rc=(g,k,v)=>f.locator(`[data-rc="${g}"][data-rf=${k}]`).fill(v).then(()=>f.locator(`[data-rc="${g}"][data-rf=${k}]`).press('Tab')).then(()=>p.waitForTimeout(150));
 await f.locator('#mmNextR').click(); await p.waitForTimeout(300);
 ok('Review is blocked until every group has a range',/Item Code From and To/.test(await f.locator('.info').allInnerTexts().then(a=>a.join(' ')))&&/Item code range/.test(await f.locator('.mm-steps li.on').innerText()));
 await rc('Soups','from','100'); await rc('Soups','to','199'); await rc('Starters','from','150'); await rc('Starters','to','250');
 ok('overlapping ranges are reported',/overlap/i.test(await f.locator('.bad-banner').innerText()),await f.locator('.bad-banner').innerText().catch(()=>''));
 await f.locator('#mmNextR').click(); await p.waitForTimeout(300);
 ok('Review is blocked while ranges overlap',/Item code range/.test(await f.locator('.mm-steps li.on').innerText()));
 await rc('Starters','from','200'); await rc('Starters','to','299'); await rc('Beer','from','5000'); await rc('Beer','to','5000');
 ok('too small a range is reported (Beer has 2 items, range holds 1)',/needs 2, range holds 1/.test(await f.locator('#mmRanges').innerText()));
 await f.locator('#mmNextR').click(); await p.waitForTimeout(300);
 ok('...and blocks Review',/Item code range/.test(await f.locator('.mm-steps li.on').innerText())&&/room for only 1/.test(await f.locator('.info').allInnerTexts().then(a=>a.join(' '))));
 await rc('Beer','to','5009'); await rc('Soft Drinks','from','1201'); await rc('Soft Drinks','to','1300'); await rc('Whisky','from','1401'); await rc('Whisky','to','1500');
 ok('groups not created before Review',await fr.evaluate(()=>window.__idsApi.rowsOf(window.__idsApi.BY.menu_groups).length===0));
 await f.locator('#mmNextR').click(); await p.waitForTimeout(500);
 ok('step 4: Review and confirm',/Review/.test(await f.locator('.mm-steps li.on').innerText()));
 const rows=await fr.evaluate(()=>{const A=window.__idsApi,m=A.BY.menu_master;return A.S.mm.stage.map(r=>m.cols.map((c,i)=>r.v[i]))});
 const hd=await fr.evaluate(()=>window.__idsApi.BY.menu_master.cols.map(c=>c.c).join('')); const ix=l=>hd.indexOf(l);
 const codes=rows.map(r=>+r[ix('C')]);
 ok('item codes follow the chosen group ranges',codes.join()==='100,101,200,201,1201,1202,5000,5001,1401',codes.join());
 ok('menu groups and touch screen groups created (touch group "Hot Starters" for Paneer Tikka)',await fr.evaluate(()=>{const A=window.__idsApi;const mg=A.rowsOf(A.BY.menu_groups).map(r=>r.v[1]),tg=A.rowsOf(A.BY.touch_screen_groups).map(r=>r.v[1]);return mg.join()==='Soups,Starters,Soft Drinks,Beer,Whisky'&&tg.join()==='Soups,Hot Starters,Starters,Soft Drinks,Beer,Whisky'}));
 ok('touch screen group per item: typed one kept, others = menu group',rows[2][ix('H')]==='Hot Starters'&&rows[0][ix('H')]==='Soups'&&rows[3][ix('H')]==='Starters');
 ok('defaults mapped: food cost 30 / discount Yes; drinks cost 25 / print order 2 / discount No',rows[0][ix('I')]==='30'&&rows[0][ix('M')]==='Yes'&&rows[4][ix('I')]==='25'&&rows[4][ix('L')]==='2'&&rows[4][ix('M')]==='No',JSON.stringify([rows[0],rows[4]]));
 ok('kitchen, outlet, UOM, currency filled for every item',rows.every(r=>r[ix('G')]==='MKT'&&r[ix('B')]==='COF'&&r[ix('P')]&&r[ix('Q')]==='INR'));
 ok('0 issues in review',(await f.locator('#mmCheck').innerText()).includes('(0 issue'),await f.locator('#mmCheck').innerText());
 await f.locator('#mmConfirm').click(); await p.waitForTimeout(600);
 ok('9 items in Menu Master, all valid; group screens valid',await fr.evaluate(()=>window.__ids.rowsOf(window.__ids.BY.menu_master).length===9&&window.__ids.validateModule('menu_master').list.length===0&&window.__ids.validateModule('menu_groups').list.length===0&&window.__ids.validateModule('touch_screen_groups').list.length===0));
 // typed entry: group + name, Menu Type detected while typing, code range continues without clashes
 await f.locator('[data-mmv=import]').click(); await p.waitForTimeout(300); await f.locator('#mmManual').click(); await p.waitForTimeout(300);
 const r0=f.locator('#mmGrid tr[data-sid]').first(); await r0.locator('[data-sci="4"]').fill('Wine'); await r0.locator('[data-sci="2"]').fill('Sula Red Wine'); await r0.locator('[data-sci="16"]').fill('900'); await p.waitForTimeout(150);
 ok('typing Wine group sets Menu Type Liquor',await r0.locator('select').inputValue()==='Liquor');
 await f.locator('#mmNext1').click(); await p.waitForTimeout(300); await f.locator('[data-df=G]').selectOption('MKT'); await f.locator('[data-df=I]').fill('40'); await f.locator('[data-df=I]').press('Tab'); await f.locator('#mmApply').click(); await p.waitForTimeout(200);
 await f.locator('#mmNext2').click(); await p.waitForTimeout(400);
 ok('new group Wine starts with an empty range',await f.locator('[data-rc="Wine"][data-rf=from]').inputValue()==='');
 await f.locator('[data-rc="Wine"][data-rf=from]').fill('7000'); await f.locator('[data-rc="Wine"][data-rf=from]').press('Tab'); await f.locator('[data-rc="Wine"][data-rf=to]').fill('7099'); await f.locator('[data-rc="Wine"][data-rf=to]').press('Tab'); await p.waitForTimeout(150);
 await f.locator('#mmNextR').click(); await p.waitForTimeout(400); await f.locator('#mmConfirm').click(); await p.waitForTimeout(500);
 ok('10 items, unique codes, valid',await fr.evaluate(()=>{const A=window.__ids,m=A.BY.menu_master,rs=A.rowsOf(m),c=rs.map(r=>+r.v[1]);return rs.length===10&&new Set(c).size===10&&A.validateModule('menu_master').list.length===0}));
 // the Excel output keeps the template formatting of the rows
 const buf=await fr.evaluate(async()=>{const {blob}=await window.__ids.buildWorkbook();return Array.from(new Uint8Array(await blob.arrayBuffer())).map(x=>String.fromCharCode(x)).join('')});
 require('fs').writeFileSync('/tmp/gen_menu6.xlsx',Buffer.from(buf,'binary'));
 ok('no js errors',errs.length===0,errs.slice(0,3).join(';')); console.log(pass,'pass',fail,'fail'); await b.close(); process.exit(fail?1:0);
})();
