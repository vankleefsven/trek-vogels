const {chromium,devices}=require('playwright');const U='http://localhost:8099';const S=n=>({path:__dirname+`/s-${n}.png`});
(async()=>{const b=await chromium.launch();const err=[];
const {defaultBrowserType,...ip}=devices['iPhone 13'];const c=await b.newContext({...ip,deviceScaleFactor:1,geolocation:{latitude:53.35,longitude:6.2},permissions:['geolocation']});await c.addInitScript(()=>{if(!localStorage['trek-v1'])localStorage['trek-v1']='{"ob":1}'});const p=await c.newPage();p.setDefaultTimeout(5000);const D=process.argv[2];
p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()==='error'&&err.push(m.text()));p.on('response',r=>r.status()>=400&&err.push(r.status()+' '+r.url()));
await p.goto(U+'/trek');console.log(p.url());await p.waitForTimeout(700);if(D==='les'){await p.screenshot(S('reis'));await p.screenshot({...S('reis-vol'),fullPage:true})}

if(D==='les'){// les volledig
await p.click('.les.nu');await p.waitForTimeout(200);await p.screenshot(S('kaart'));let n=0,seen={};
while(await p.locator('.quiz:not(.einde)').count()&&n++<60){if(await p.locator('[data-a=verder]').count()){await p.click('[data-a=verder]');continue}
 const kop=(await p.locator('.qin h2').innerText()).slice(0,14);const o=p.locator('.opties button');await o.nth(n%3?0:1).click();if(!seen[kop]){seen[kop]=1;await p.screenshot(S('q'+Object.keys(seen).length))}await p.click(n%2?'[data-a=zeker]':'[data-a=gok]');if(n<9)await p.screenshot(S('na'))}
console.log('stappen',n,Object.keys(seen));await p.screenshot(S('einde'));await p.click('[data-a=sluit]');
await p.click('#nav [data-w=spelen]');await p.click('[data-a=mys]');await p.screenshot(S('mys'));await p.click('.dicht-k');
}
if(D==='spot'){await p.click('#nav [data-w=spotten]');await p.fill('#zoek','kie');await p.screenshot(S('spot'));await p.click('.lijst .vink');await p.waitForTimeout(350);await p.screenshot(S('waarn'));
await p.fill('#w-pl','Lauwersmeer');await p.click('[data-a=gps]');await p.waitForTimeout(400);await p.setInputFiles('#w-foto',__dirname+'/eigen.jpg');await p.waitForSelector('.onthul .kaart.eig');await p.click('#kl [data-w=j]');await p.screenshot({...S('waarn2')});await p.click('.acties [data-a=sluit]');
await p.fill('#zoek','Zwarte wouw');await p.click('text=zelf toevoegen');await p.waitForTimeout(300);await p.click('.acties [data-a=sluit]');await p.fill('#zoek','');await p.waitForTimeout(100);await p.click('#nav [data-w=spotten]');await p.screenshot(S('spot2'));
await p.click('#nav [data-w=gids]');await p.screenshot(S('gids'));await p.click('.raster button >> nth=6');await p.waitForTimeout(350);await p.screenshot(S('soort'));await p.locator('.vel').evaluate(e=>e.scrollTo(0,760));await p.screenshot(S('soort2'));await p.click('.dicht-k');
}
if(D==='welke'){await p.click('#nav [data-w=spotten]');await p.click('.hulp');await p.click('.keus >> text=Nederland');await p.screenshot(S('w-maat'));await p.click('text=Duif of kievit');await p.click('text=Maait met de snavel');await p.click('[data-a=volgende]');await p.waitForTimeout(100);await p.screenshot(S('w-snavel'));await p.click('[data-a=weetniet]');await p.click('.keus >> text=Wit');await p.click('.keus >> text=Zwart');await p.click('[data-a=volgende]');await p.click('[data-a=weetniet]');await p.screenshot(S('w-uit'));console.log('top:',(await p.locator('.kans b').allInnerTexts()).join(', '));
await p.click('#nav [data-w=leren]');await p.click('#nav [data-w=jij]');await p.waitForTimeout(350);await p.screenshot(S('profiel'));
for(const w of [320,390,768,1280]){await p.setViewportSize({width:w,height:800});for(const t of ['leren','spelen','spotten','gids','jij']){await p.click(`#nav [data-w=${t}]`);const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>0)console.log('overloop',w,t,o)}}
await p.click('#nav [data-w=leren]');await p.screenshot(S('breed'));
}
if(D==='offline'){// offline
await p.evaluate(()=>navigator.serviceWorker.ready);for(let i=0;i<45;i++){await p.waitForTimeout(700);if(await p.evaluate(async()=>(await (await caches.open('trekmedia-1')).keys()).length)>=245)break}console.log('cache',await p.evaluate(async()=>{const r=[];for(const k of await caches.keys())r.push(k+' '+(await (await caches.open(k)).keys()).length);return r.join(', ')}));
await c.setOffline(true);await p.reload();await p.waitForTimeout(600);await p.click('#nav [data-w=spotten]');console.log('offline:',await p.locator('.top p').innerText(), 'font',await p.evaluate(()=>document.fonts.check('16px Bebas')));
await c.setOffline(false);await p.emulateMedia({colorScheme:'dark'});await p.setViewportSize({width:390,height:800});await p.screenshot(S('donker'));await p.click('#nav [data-w=gids]');await p.waitForTimeout(500);await p.screenshot(S('donker2'));
}
console.log(D,'fouten',[...new Set(err)]);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
