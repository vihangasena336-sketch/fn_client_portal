const L=require('./lib.js');
const EXP={acr:[5,5],fin:[5,2],hk:[5,0],bqt:[21,6],mm:[6,1],hr:[12,0]};
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP'); let fail=0;
 const ok=(c,m)=>{ if(!c){fail++;console.log('FAIL',m)} };
 // icons
 const tips=await p.locator('.mod').evaluateAll(a=>a.map(x=>x.dataset.tip));
 console.log('icons:',tips.join(' | ')); ok(tips.length===10,'10 module icons');
 for(const k of Object.keys(EXP)){
  await p.click(`.mod[data-mod="${k}"]`); const f=p.frameLocator('#frame-'+k); await f.locator('#side button').first().waitFor({timeout:10000});
  const n=await f.locator('#side button').count(); const opt=await f.locator('#side .opt').count();
  ok(n===EXP[k][0],k+' screens '+n); ok(opt===EXP[k][1],k+' optional '+opt);
  const head=await p.locator('#mhead').innerText(); const sub=await f.locator('.brand .sub').innerText();
  const hotel=await f.locator('#hotel').inputValue();
  for(let i=0;i<n;i++){ await f.locator('#side button').nth(i).click(); await p.waitForTimeout(40);
    const h2=await f.locator('#panel h2').innerText(); const rows=await f.locator('#panel tr[data-r]').count(); const th=await f.locator('#panel thead th').count();
    ok(rows>=1 && th>=2, k+' screen '+(i+1)+' '+h2+' rows='+rows+' th='+th); }
  console.log(k,'screens',n,'optional',opt,'| head:',head,'| sub:',sub,'| hotel:',hotel);
 }
 await p.screenshot({path:'/tmp/nm_dash.png'});
 await b.close(); console.log(errs.join('\n')||'no js errors'); console.log(fail?('FAILS '+fail):'ALL OK');
})();
