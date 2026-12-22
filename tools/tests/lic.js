// Licence counts (FO rooms, POS outlets, Banquet venues) + activation expiry, set by IDS in the picker.
const L=require('./lib.js');
(async()=>{const {b,p,errs}=await L.open();let pass=0,fail=0;const ok=(n,c,x)=>{if(c){pass++;console.log('PASS',n)}else{fail++;console.log('FAIL',n,x||'')}};
 const go=async(fid,txt)=>{const f=p.frameLocator('#'+fid);await f.locator('#side button').first().waitFor();await f.locator('#side button',{hasText:txt}).first().click();await p.waitForTimeout(200);return f};
 const paste=async(f,rows)=>{await f.locator('#bPaste').click();await f.locator('#pasteBox').fill(rows.join('\n'));await f.locator('#mFoot button.primary').click();await p.waitForTimeout(300)};
 const chk=async f=>{await f.locator('#btnCheck').dispatchEvent('click');await p.waitForTimeout(300);const t=await f.locator('#mBody').innerText().catch(()=>'');await f.locator('#mFoot button').first().click().catch(()=>{});return t};
 await p.goto(process.env.BASE||'http://localhost:8765/index.html');
 await p.fill('#lHotel','Lic Hotel');await p.fill('#lCode','LIC');await p.fill('#lUser','IDS');await p.fill('#lPass','dbshipment');await p.click('#lGo');
 await p.waitForSelector('#vpick:not([hidden])');
 await p.click('#vOpts .vopt[data-ed="professional"]');
 ok('L1 Continue disabled until licence counts are entered',await p.locator('#vOk').isDisabled()&&await p.locator('#vLic input').count()===3);
 await p.fill('#vLic input[data-lic=fo]','3');await p.fill('#vLic input[data-lic=pos]','2');
 ok('L2 still disabled with banquet blank',await p.locator('#vOk').isDisabled());
 await p.fill('#vLic input[data-lic=bqt]','2');
 ok('L3 enabled once all three are valid',await p.locator('#vOk').isEnabled());
 await p.fill('#vLic input[data-lic=bqt]','0');ok('L4 zero not accepted',await p.locator('#vOk').isDisabled());
 await p.fill('#vLic input[data-lic=bqt]','2');
 const d0=await p.inputValue('#vExp');const dd=(new Date(d0)-new Date(new Date().toISOString().slice(0,10)))/864e5;
 ok('L5 expiry date defaults to about 10 days ahead',dd>=9&&dd<=11,d0);
 await p.click('#vOk');await p.waitForTimeout(300);
 const lic=await p.evaluate(()=>JSON.parse(localStorage.getItem('ids_suite_license')));
 ok('L6 counts stored',lic.fo===3&&lic.pos===2&&lic.bqt===2,JSON.stringify(lic));
 // FO
 await p.click('.mod[data-mod=fo]');let f=await go('frame-fo','Room Master');
 ok('L7 FO banner shows licence and none exceeding',/Licensed rooms: 3/.test(await f.locator('#licBanner').innerText()));
 await paste(f,['101','102','103','104','105']);
 ok('L8 FO over-limit banner + toast text',/License count is exceeding/.test(await f.locator('#licBanner').innerText()));
 const t=await chk(f);ok('L9 FO Check reports licence error',/License count is exceeding/.test(t),t.slice(0,200));
 // POS
 await p.click('.mod[data-mod=pos]');f=await go('frame-pos','Setup Outlets');
 ok('L10 POS banner',/Licensed outlets: 2/.test(await f.locator('#licBanner').innerText()));
 await paste(f,['Main Restaurant','Bar','Pool Cafe']);
 ok('L11 POS over-limit banner',/License count is exceeding by 1/.test(await f.locator('#licBanner').innerText()));
 ok('L12 POS Check reports licence error',/License count is exceeding/.test(await chk(f)));
 // Banquet
 await p.click('.mod[data-mod=bqt]');f=await go('frame-bqt','Function Room');
 await paste(f,['Hall A','Hall B','Hall C']);
 ok('L13 Banquet over-limit banner',/Licensed venues: 2/.test(await f.locator('#licBanner').innerText())&&/exceeding/.test(await f.locator('#licBanner').innerText()));
 ok('L14 Banquet Check reports licence error',/License count is exceeding/.test(await chk(f)));
 // Expiry
 await p.evaluate(()=>localStorage.setItem('ids_suite_expiry','2020-01-01'));
 await p.click('#ubOut');await p.waitForTimeout(500);
 await L.seed(p,'LIC',[{u:'fouser',mods:['fo']}]);await L.login(p,'Lic Hotel','LIC',null,'fouser');await p.waitForTimeout(400);
 ok('L15 expired: customer FO login blocked',await p.locator('#noAcc').isVisible()&&/expired/.test(await p.locator('#noAcc').innerText()));
 await p.click('#ubOut');await p.waitForTimeout(500);
 await p.fill('#lHotel','Lic Hotel');await p.fill('#lCode','LIC');await p.fill('#lUser','IDS');await p.fill('#lPass','dbshipment');await p.click('#lGo');await p.waitForTimeout(400);
 ok('L16 expired: IDS gets the picker, cannot cancel, sees message',await p.locator('#vpick').isVisible()&&await p.locator('#vCancel').isHidden()&&/expired/.test(await p.locator('#vExpMsg').innerText()));
 await p.fill('#vExp','2020-01-02');ok('L17 past date rejected',await p.locator('#vOk').isDisabled());
 const fut=new Date(Date.now()+8*864e5).toISOString().slice(0,10);await p.fill('#vExp',fut);ok('L18 calendar date accepted',await p.locator('#vOk').isEnabled());
 await p.click('#vOk');await p.waitForTimeout(400);
 await p.click('#ubOut');await p.waitForTimeout(500);
 await L.login(p,'Lic Hotel','LIC',null,'fouser');await p.waitForTimeout(500);
 ok('L19 after reactivation customer FO works',await p.locator('#noAcc').isHidden()&&await p.locator('#frame-fo').count()===1);
 ok('L20 no JS errors',errs.length===0,errs.join('|'));
 console.log(pass+' pass '+fail+' fail');await b.close();})();
