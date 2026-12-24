const {chromium,devices}=require('playwright');const fs=require('fs');const V=require('../plugin/trek-vogels/app/vogels.js');const N=Object.fromEntries(V.map(v=>[v.id,v]));
(async()=>{const b=await chromium.launch(),{defaultBrowserType,...ip}=devices['iPhone 13'];const err=[];
const nieuw=async()=>{const c=await b.newContext({...ip,deviceScaleFactor:2,acceptDownloads:true});await c.addInitScript(()=>{if(!localStorage['trek-v1'])localStorage['trek-v1']='{"ob":1}'});const p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>err.push(e.message));await p.goto('http://localhost:8099/trek/');return p};
const p=await nieuw();
await p.click('.pad [data-w=nt]');await p.click('.acties [data-a=speelknoop]');let n=0;while(await p.locator('.quiz:not(.einde)').count()&&n++<40){const s=await p.evaluate(()=>document.querySelectorAll('.opties button').length);
 if(await p.locator('[data-a=verder]').count()){await p.click('[data-a=verder]');continue}
 await p.locator('.opties button').first().click();await p.click('[data-a=gok]');}
if(await p.locator('.einde').count()==0)console.log('?');console.log('toets:',await p.locator('.einde h2').innerText(),'|',await p.locator('.einde p').first().innerText());await p.click('[data-a=klaarverder]');await p.click('[data-a=klaarverder]');await p.click('.welkom [data-a=sluit]');await p.click('#nav [data-w=spelen]');
await p.click('#nav [data-w=spelen]');await p.click('[data-a=mys]');for(let i=0;i<6&&await p.locator('[data-a=raad]').count();i++)await p.locator('[data-a=raad]').nth(i).click();console.log('mysterie:',await p.locator('.vel h2').innerText(),await p.locator('.hints li').count());await p.click('.dicht-k');
await p.click('#nav [data-w=spotten]');for(const i of [1,3]){await p.locator('.lijst .vink').nth(i).click();if(i===1){await p.fill('#w-no','<img src=x onerror=window.stuk=1>');await p.fill('#w-pl','"><b>x');await p.setInputFiles('#w-foto',__dirname+'/eigen.jpg');await p.waitForSelector('.onthul .kaart.eig')}await p.click('.acties [data-a=sluit]')}
await p.reload();await p.waitForTimeout(300);console.log('na herladen:',await p.locator('.top p').innerText(),'injectie',await p.evaluate(()=>window.stuk));
await p.evaluate(()=>{navigator.canShare=undefined});await p.click('#nav [data-w=leren]');await p.click('#nav [data-w=jij]');const [d]=await Promise.all([p.waitForEvent('download'),p.click('[data-a=export]')]);const f=__dirname+'/backup.json';await d.saveAs(f);console.log('back-up',fs.statSync(f).size);
const q=await nieuw();await q.click('#nav [data-w=jij]');await q.setInputFiles('#imp',f);await q.waitForTimeout(500);console.log(await q.locator('#toast').innerText());await q.click('#nav [data-w=spotten]');console.log('andere telefoon:',await q.locator('.top p').innerText());await q.locator('.strook button').last().click();await q.waitForSelector('#fotovak img');
await q.click('[data-a=wisz]');await q.click('[data-a=terugz]');console.log('ongedaan:',await q.locator('.top p').innerText());
// elke soort opent in elk kleed
await q.evaluate(()=>{for(const v of VOGELS)for(const k of 'mvjk'){const s=vogel(v,k);if(/NaN|undefined/.test(s))throw Error(v.id+k)}});
// determinatie: juiste antwoorden geven de soort in de top 3?
await q.click('#nav [data-w=leren]');await q.screenshot({path:__dirname+'/deel-reis.png'});
console.log('fouten',err);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
