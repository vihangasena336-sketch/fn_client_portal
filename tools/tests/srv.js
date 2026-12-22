// Server Save/Load for every module against the real API code + a fake SQL Server that enforces the real table rules (NOT NULL, keys, foreign keys).
const L=require('./lib.js'),{makeServer}=require('../../api/server.js'),F=require('./fakedb.js');
const db=F.make('/tmp/FN_Central_Database.sql');
const srv=makeServer(db.pool,db.sql,'test-secret-1234567890');
const FILL=(order,sheetOf)=>{            // runs inside the module frame
  const W=window.__ids,S=W.S,MODS=W.MODS;let n=9000;const BYID={};MODS.forEach(m=>BYID[m.id]=m);
  const val=(m,c,i)=>{
    if(c.ref){const pm=BYID[c.ref[0]],pr=pm&&S.data[pm.id].rows[Math.min(i,S.data[pm.id].rows.length-1)],pi=pm&&pm.cols.findIndex(x=>x.c===c.ref[1]);if(pr&&pr.v[pi])return pr.v[pi]}
    const k=c.k,opts=(c.opts||[]).concat(c.extra||[]);
    if(k==='list'||k==='combo')return opts[0]||'x';
    if(k==='date')return '2026-03-'+String(15+i);if(k==='time')return '09:3'+i;if(k==='check')return 'Yes';if(k==='color')return '#FF000'+i;
    if(k==='int'){let v=(c.min!=null?+c.min:1)+i;if(c.max!=null&&v>c.max)v=+c.max;return String(v)}
    if(k==='dec'){if(c.pct)return String(5+i);let v=(c.min!=null?+c.min:1)+i;if(c.max!=null&&v>c.max)v=+c.max;return String(v)}
    if(c.email)return 'u'+i+'@example.com';
    const mx=c.max||30,mn=c.min||1,b=((c.h||'X').replace(/[^A-Za-z]/g,'')||'X');let s=b.slice(0,Math.min(4,Math.max(1,mx-String(i).length)))+i;s=s.slice(0,mx);while(s.length<mn)s+='x';return s};
  order.forEach(id=>{const m=BYID[id],d=S.data[id];if(!m||m.link)return;d.notApplicable=false;
    const cnt=m.form?1:Math.min(2,m.max||2);d.rows=[];
    const first=m.dyn?m.cols.findIndex(c=>c.c===m.dyn.first):-1,last=m.dyn?m.cols.findIndex(c=>c.c===m.dyn.last):-1,ntax=m.dyn?S.data[m.dyn.mod].rows.length:0;
    for(let i=0;i<cnt;i++)d.rows.push({id:'r'+(n++),v:m.cols.map((c,ci)=>c.k==='formula'?'':(m.dyn&&ci>=first&&ci<=last)?(ci-first<ntax?'6':''):val(m,c,i))});d.map={}});
  order.forEach(id=>{const m=BYID[id],d=S.data[id];if(!m||!m.link)return;const p=BYID[m.link.to];d.map={};
    S.data[p.id].rows.forEach((pr,i)=>{d.map[pr.id]=m.cols.map(c=>c.k==='formula'?'':val(m,c,i))})});
  W.validateAll();return true};
const SNAP=()=>{const x=window.__fnBridge.exportAll(),o={};Object.keys(x).forEach(id=>o[id]=x[id].rows.map(r=>JSON.stringify(r)));o.__bad=Object.values(x).reduce((a,y)=>a+(y.bad||0),0);return o};
const WIPE=()=>{const W=window.__ids,S=W.S;W.MODS.forEach(m=>{S.data[m.id].rows=m.form?[{id:'r'+(Math.random()*1e6|0),v:m.cols.map(()=>'')}]:[];S.data[m.id].map={}});W.validateAll();return true};
(async()=>{await new Promise(r=>srv.listen(3998,r));
 const {b,p,errs}=await L.open();let pass=0,fail=0;const ok=(n,c,x)=>{if(c){pass++;console.log('PASS',n)}else{fail++;console.log('FAIL',n,x||'')}};
 p.on('dialog',d=>d.accept());
 await p.goto('http://localhost:8765/index.html');
 await p.evaluate(()=>localStorage.setItem('ids_suite_api','http://localhost:3998'));
 await p.fill('#lHotel','Srv Hotel');await p.fill('#lCode','SRV');await p.fill('#lUser','IDS');await p.fill('#lPass','dbshipment');await p.click('#lGo');
 await p.waitForSelector('#vpick:not([hidden])');await p.click('#vOpts .vopt[data-ed="professional"]');
 for(const i of await p.locator('#vLic input').all())await i.fill('500');await p.click('#vOk');await p.waitForTimeout(400);
 const order=await p.evaluate(()=>FN_SCHEMA.order);
 // 1 connection test
 await p.click('#ubSrv');await p.click('#sTest');await p.waitForTimeout(600);
 let lg=await p.textContent('#sLog');ok('S1 Test connection says OK',/OK\. API and database are connected/.test(lg),lg);
 ok('S2 login captured property (code, name, edition, build)',db.log.includes('EXEC core.usp_LoginCapture'));
 await p.click('#sClose');
 const mods=['gs','fo','pos','acr','fin','hk','bqt','mm','hr','mnt'];
 const sum={};
 for(const mod of mods){
   await p.click(`.mod[data-mod=${mod}]`);await p.waitForTimeout(900);
   const fr=p.frames().find(f=>f.url().includes('/'+mod+'/'));
   const ids=order[mod].map(k=>k.split('/')[1]);
   await fr.evaluate(FILL,ids);
   const before=await fr.evaluate(SNAP);const bad0=before.__bad;delete before.__bad;const nb=Object.values(before).reduce((a,x)=>a+x.length,0),screensOk=Object.values(before).filter(x=>x.length).length;
   await p.click('#ubSrv');await p.click('#sSave');await p.waitForTimeout(1500);
   lg=await p.textContent('#sLog');await p.click('#sClose');
   const saved=/SAVED to the server/.test(lg);
   ok(`${mod}: Save to server works (${screensOk}/${ids.length} screens had valid auto-filled rows, ${nb} rows, ${bad0} rows had errors)`,saved,lg.slice(0,400));
   if(saved){
     const st=db.store();let inDb=0;order[mod].forEach(k=>{inDb+=st[F_t(k)].filter(r=>r.PRPCOD==='SRV').length});
     const dynN=mod==='gs'?st['gs.TaxStructuresTax'].length:0;
     const per={};order[mod].forEach(k=>per[k.split('/')[1]]=st[F_t(k)].filter(r=>r.PRPCOD==='SRV').length);
     ok(`${mod}: rows in the SQL tables = rows the app said it saved (${inDb}${dynN?' + '+dynN+' tax values':''})`,(()=>{const m=/Total rows saved: (\d+)/.exec(lg);return m&&+m[1]===inDb})(),'db '+inDb+' log '+lg.slice(-120));
     await fr.evaluate(WIPE);const wiped=await fr.evaluate(SNAP);delete wiped.__bad;ok(`${mod}: screen emptied before Load`,Object.values(wiped).every(x=>x.length===0));
     await p.click('#ubSrv');await p.click('#sLoad');await p.waitForTimeout(1500);lg=await p.textContent('#sLog');await p.click('#sClose');
     ok(`${mod}: Load from server works`,/LOADED from the server/.test(lg),lg.slice(0,300));
     const after=await fr.evaluate(SNAP);delete after.__bad;const nrm=(id,r)=>{if(id!=='property_details')return r;const o=JSON.parse(r);delete o['0'];delete o['1'];return JSON.stringify(o)};   // Property Code / Name come from the login, not from the database
     const diff=Object.keys(before).filter(id=>per[id]>0&&!(after[id].length===per[id]&&after[id].every(r=>before[id].map(x=>nrm(id,x)).includes(nrm(id,r)))));
     global.UNCOV=(global.UNCOV||[]).concat(order[mod].map(k=>k.split('/')[1]).filter(id=>!per[id]).map(id=>mod+'/'+id));
     ok(`${mod}: loaded rows equal the saved rows on every screen`,diff.length===0,diff.map(id=>{const A=after[id],B=before[id];const bad=A.find(r=>!B.includes(r))||'(count '+A.length+' vs db '+per[id]+')';const nearest=bad&&B[0];let at='';if(typeof bad==='string'&&bad[0]==='{'&&nearest){const x=JSON.parse(bad),y=JSON.parse(nearest);at=Object.keys(x).filter(k=>JSON.stringify(x[k])!==JSON.stringify(y[k])).map(k=>k+': after='+JSON.stringify(x[k])+' before='+JSON.stringify(y[k])).join('; ')}return id+' '+(at||bad)}).join('\n'));
   }
   sum[mod]={nb,screensOk,total:ids.length};
 }
 console.log('Screens with NO rows saved by the auto-filled test data (filler cannot satisfy their special rules; not covered):',JSON.stringify(global.UNCOV));
 console.log('COVERAGE (screens whose auto-filled rows passed validation):',JSON.stringify(sum));
 ok('no page errors',errs.length===0,errs.slice(0,3).join(' | '));
 console.log(`\n${pass} pass, ${fail} fail`);await b.close();srv.close();process.exit(fail?1:0)})().catch(e=>{console.log('CRASH',e);process.exit(2)});
function F_t(k){return require('../../api/schema.json')[k].t}
