const L=require('./lib.js'); let pass=0,fail=0; const ok=(n,c,x)=>{console.log((c?'PASS ':'FAIL ')+n+(x?' — '+x:''));c?pass++:fail++};
(async()=>{
 const {b,ctx,p,errs}=await L.open(); await L.login(p,'Hotel Alpha','ALP');
 // POS first, nothing in GS
 await p.click('.mod[data-mod=pos]'); const f=p.frameLocator('#frame-pos'); await f.locator('#side button').first().waitFor();
 const dsel=()=>f.locator('#panel td select[data-ci]');
 const n0=await f.locator('#panel select[data-ci]').evaluateAll(a=>a.map(s=>s.options.length));
 // GS: add department + cost center
 await p.click('.mod[data-mod=gs]'); const g=p.frameLocator('#frame-gs'); await g.locator('#side button').first().waitFor();
 await g.locator('#side button').nth(2).click(); let ins=g.locator('#panel tr[data-r] input'); await ins.nth(0).fill('Front Desk'); await ins.nth(1).fill('1'); await ins.nth(2).fill('FD');
 await g.locator('#side button').nth(3).click(); ins=g.locator('#panel tr[data-r] input'); await ins.nth(0).fill('Rooms CC'); await ins.nth(1).fill('5'); await ins.nth(2).fill('RCC'); await p.waitForTimeout(800);
 await p.click('.mod[data-mod=pos]'); await f.locator('#side button').nth(0).click(); await p.waitForTimeout(300);
 const cells=await f.locator('#panel tr[data-r] select[data-ci]').evaluateAll(a=>a.map(s=>({ci:s.dataset.ci,opts:[...s.options].map(o=>o.text).join('/')})));
 const hasDept=cells.some(c=>/Front Desk/.test(c.opts)), hasCC=cells.some(c=>/Rooms CC/.test(c.opts));
 ok('Department is a dropdown with GS value',hasDept,JSON.stringify(cells.filter(c=>/Front Desk|Rooms CC/.test(c.opts))));
 ok('Cost Center is a dropdown with GS value',hasCC);
 const typed=await f.locator('#panel tr[data-r] input[type=text]').count(); 
 await f.locator('#panel tr[data-r] select').evaluateAll(a=>0);
 ok('no js errors',errs.length===0,errs.join(';'));
 console.log(pass,'pass',fail,'fail'); await p.screenshot({path:'/tmp/xref.png'}); await b.close();
})();
