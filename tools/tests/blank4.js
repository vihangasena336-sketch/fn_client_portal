const L=require('./lib.js');const fs=require('fs');(async()=>{const {b,p}=await L.open();await L.login(p,'Hotel Alpha','ALP');await p.click('.mod[data-mod=pos]');const f=p.frameLocator('#frame-pos');await f.locator('#side button').first().waitFor();
const r=await f.locator('body').evaluate(async()=>{const I=window.__ids,S=I.S;
 S.data.setup_outlets.rows=[{id:'o1',v:['COF','Coffee Shop','Coffee','Normal','Yes','Yes','Nearer','1','F&B','Coffee','Yes','No','Yes']}];
 S.data.menu_groups.rows=[{id:'g1',v:['1','Soups','Soups']}];S.data.kitchens.rows=[{id:'k1',v:['MKT','Main','Main']}];S.data.touch_screen_groups.rows=[{id:'t1',v:['1','Soups','Soups']}];
 S.data.table_master.rows=[1,2,3,4,5].map(i=>({id:'t'+i,v:['COF','T'+i,'4','Indoor']}));
 S.data.menu_master.rows=[1,2,3].map(i=>({id:'m'+i,v:['COF',String(1000+i),'Item '+i,'It'+i,'Soups','MKT','Soups','30','Food','1','1','Yes','No','','Portions','INR','100']}));
 const {blob}=await I.buildWorkbook();const buf=new Uint8Array(await blob.arrayBuffer());return Array.from(buf).map(x=>String.fromCharCode(x)).join('')});
fs.writeFileSync('/tmp/gen_test.xlsx',Buffer.from(r,'binary'));await b.close()})();
