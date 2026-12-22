// User creation: fields, property link, block/unblock, restriction date, per-user module assignment.
const L=require('./lib.js');
(async()=>{const {b,p,errs}=await L.open();let pass=0,fail=0;const ok=(n,c,x)=>{if(c){pass++;console.log('PASS',n)}else{fail++;console.log('FAIL',n,x||'')}};
 const vis=()=>p.evaluate(()=>[...document.querySelectorAll('.mod')].filter(b=>!b.hidden&&b.offsetParent).map(b=>b.dataset.mod).sort().join());
 const out=async()=>{await p.click('#ubOut');await p.waitForTimeout(700)};
 const tryLogin=async(code,u,pw='dbshipment')=>{await p.goto(process.env.BASE||'http://localhost:8765/index.html');await p.fill('#lHotel','User Hotel');await p.fill('#lCode',code);await p.fill('#lUser',u);await p.fill('#lPass',pw);await p.click('#lGo');await p.waitForTimeout(400);return (await p.locator('#lErr').isVisible())?await p.locator('#lErr').innerText():''};
 const form=async(o)=>{for(const [k,v] of Object.entries(o)){if(k==='mods'){for(const c of await p.locator('#uMods input').all())await c.setChecked(v.includes(await c.getAttribute('value')))}else await p.fill('#'+k,v)}await p.click('#uSave');await p.waitForTimeout(200);return p.locator('#uMsg').innerText()};
 await p.goto(process.env.BASE||'http://localhost:8765/index.html');
 ok('U1 old module logins (FO, POS ...) no longer exist',/Incorrect/.test(await tryLogin('UH1','FO'))&&/Incorrect/.test(await tryLogin('UH1','pos')));
 await L.login(p,'User Hotel','UH1','genie','IDS');await p.waitForTimeout(300);
 ok('U2 IDS sees the Users button',await p.locator('#ubUsers').isVisible());
 await p.click('#ubUsers');
 ok('U3 panel shows property name + code and no users',/User Hotel/.test(await p.locator('#uProp').innerText())&&/UH1/.test(await p.locator('#uProp').innerText())&&/No users yet/.test(await p.locator('#uRows').innerText()));
 const names=await p.locator('#uMods label').allInnerTexts();
 ok('U4 only purchased (Genie) modules can be assigned',names.length===5&&!names.some(n=>/Financial|Housekeeping|HR|Maintenance|Banquets/.test(n)),names.join('|'));
 ok('U5 first name mandatory',/First name/.test(await form({uFirst:'',uLast:'Das',uDesig:'Front Desk',uName:'rukmal',mods:['fo']})));
 ok('U6 designation mandatory',/Designation/.test(await form({uFirst:'Rukmal',uDesig:'',mods:['fo']})));
 ok('U7 at least one module needed',/at least one module/.test(await form({uDesig:'Front Desk',mods:[]})));
 ok('U8 reserved username ids refused',/reserved/.test(await form({uName:'ids',mods:['fo']})));
 ok('U9 past restriction date refused',/restriction date/.test(await form({uName:'rukmal',uExp:'2020-01-01',mods:['fo']})));
 await form({uExp:'2099-12-31',mods:['fo','pos']});
 ok('U10 user created and listed with name, designation, modules, Active',/rukmal/.test(await p.locator('#uRows').innerText())&&/Rukmal Das/.test(await p.locator('#uRows').innerText())&&/Front Desk/.test(await p.locator('#uRows').innerText())&&/Active/.test(await p.locator('#uRows').innerText()));
 ok('U11 duplicate username refused',/already exists/.test(await form({uFirst:'X',uLast:'Y',uDesig:'Z',uName:'rukmal',mods:['fo']})));
 const st=await p.evaluate(()=>JSON.parse(localStorage.getItem('ids_suite_users'))[0]);
 ok('U12 user linked to the property',st.prop==='UH1'&&st.mods.join()==='fo,pos'&&st.blocked===false,JSON.stringify(st));
 await p.click('#uClose');
 // FO/POS counts needed -> set them (picker may already be satisfied)
 await out();
 ok('U13 user cannot login on another property code',/Incorrect/.test(await tryLogin('OTHER','rukmal')));
 ok('U14 wrong password refused',/Incorrect/.test(await tryLogin('UH1','rukmal','bad')));
 const e=await tryLogin('UH1','rukmal');await p.waitForTimeout(300);
 ok('U15 rukmal logs in and sees only Front Office + POS',e===''&&await vis()==='fo,pos',await vis());
 ok('U16 rukmal: name shown, no Users / Version buttons',/Rukmal Das \(Front Desk\)/.test(await p.locator('#ubUser').innerText())&&await p.locator('#ubUsers').isHidden()&&await p.locator('#ubVer').isHidden());
 await p.evaluate(()=>{location.hash='#acr'});await p.waitForTimeout(300);
 ok('U17 URL hash cannot open an unassigned module',await p.locator('#frame-acr').count()===0);
 await out();
 // block
 await L.login(p,'User Hotel','UH1',null,'IDS');await p.click('#ubUsers');await p.click('[data-block=rukmal]');
 ok('U18 Block marks user Blocked',/Blocked/.test(await p.locator('#uRows').innerText())&&await p.locator('[data-block=rukmal]').innerText()==='Unblock');
 await p.click('#uClose');await out();
 ok('U19 blocked user cannot login',/blocked/i.test(await tryLogin('UH1','rukmal')));
 await L.login(p,'User Hotel','UH1',null,'IDS');await p.click('#ubUsers');await p.click('[data-block=rukmal]');await p.click('#uClose');await out();
 ok('U20 unblocked user can login again',''===await tryLogin('UH1','rukmal'));
 // block while logged in -> next reload denied
 await p.evaluate(()=>{const a=JSON.parse(localStorage.getItem('ids_suite_users'));a[0].blocked=true;localStorage.setItem('ids_suite_users',JSON.stringify(a))});await p.reload();await p.waitForTimeout(500);
 ok('U21 blocking an active session takes effect on reload',await p.locator('#noAcc').isVisible()&&/blocked/.test(await p.locator('#noAcc').innerText())&&await vis()==='');
 await out();
 // restriction date
 await p.evaluate(()=>{const a=JSON.parse(localStorage.getItem('ids_suite_users'));a[0].blocked=false;a[0].exp='2020-01-01';localStorage.setItem('ids_suite_users',JSON.stringify(a))});
 ok('U22 restriction date passed -> login refused',/restricted/i.test(await tryLogin('UH1','rukmal')));
 // edit: extend date + change modules to ACR only
 await L.login(p,'User Hotel','UH1',null,'IDS');await p.click('#ubUsers');
 ok('U23 expired user shows Restricted',/Restricted/.test(await p.locator('#uRows').innerText()));
 await p.click('[data-edit=rukmal]');
 ok('U24 edit loads the user, username locked',await p.inputValue('#uFirst')==='Rukmal'&&await p.locator('#uName').isDisabled());
 await form({uExp:'2099-01-01',mods:['acr']});await p.click('#uClose');await out();
 ok('U25 after edit only ACR is visible',''===await tryLogin('UH1','rukmal')&&await vis()==='acr',await vis());
 await out();
 // assigned module outside the version
 await L.login(p,'User Hotel','UH1',null,'IDS');await L.seed(p,'UH1',[{u:'hkuser',mods:['hk']}]);await out();
 await tryLogin('UH1','hkuser');await p.waitForTimeout(300);
 ok('U26 module not in the version -> nothing opens, clear message',await p.locator('#noAcc').isVisible()&&/None of your assigned/.test(await p.locator('#noAcc').innerText())&&await vis()==='');
 await out();
 ok('U27 no JS errors',errs.length===0,errs.join('|'));
 await b.close();console.log(pass+' pass '+fail+' fail');process.exit(fail?1:0)})();
