const L=require('./lib.js');
(async()=>{
 const {b,p}=await L.open({viewport:{width:1440,height:900}}); await L.login(p,'Hotel Shots','SHT');
 const shot=async(k,n,name,fill)=>{ await p.click(`.mod[data-mod="${k}"]`); const f=p.frameLocator('#frame-'+k); await f.locator('#side button').first().waitFor();
   await f.locator('#side button').nth(n-1).click(); await p.waitForTimeout(250); if(fill) await fill(f); await p.screenshot({path:'/tmp/shot_'+name+'.png'}); };
 await shot('hr',9,'hr_em1');
 await shot('bqt',5,'bqt_resstatus',async f=>{ await f.locator('#bPaste').click(); await f.locator('#pasteBox').fill('1\tConfirmed\tCONFIRMED\tGreen\n2\tTentative\tPROVISIONAL\tYellow\n3\tWaitlist\tWAITLIST\tRed'); await f.locator('#mFoot button.primary').click(); await p.waitForTimeout(250); });
 await shot('acr',4,'acr_profile');
 await b.close();
})();
