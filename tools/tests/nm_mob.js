const L=require('./lib.js');
(async()=>{
 const {b,p}=await L.open({viewport:{width:390,height:800}}); await L.login(p,'Hotel Rules','RUL');
 for(const k of ['acr','mm','hr','hk']){ await p.click(`.mod[data-mod="${k}"]`); await p.waitForTimeout(500);
  const r=await p.evaluate(()=>{ const out=[]; const W=document.documentElement.clientWidth; document.querySelectorAll('body *').forEach(e=>{ const r=e.getBoundingClientRect(); if(r.right>W+1 && r.width>0 && getComputedStyle(e).display!=='none') out.push(e.tagName+'.'+e.className+'#'+e.id+' right='+Math.round(r.right)); }); return {sw:document.documentElement.scrollWidth,W,out:out.slice(0,6)}; });
  console.log(k,JSON.stringify(r)); }
 await p.screenshot({path:'/tmp/nm_mob.png'});
 await b.close();
})();
