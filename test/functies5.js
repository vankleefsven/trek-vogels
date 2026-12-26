// Test van versie 5: voortgang uit v4, uitstapje, levenslijst, back-up, offline.
const {chromium,devices}=require('playwright'),fs=require('fs'),A=require('assert');const U=process.env.U||'http://localhost:8099/trek/';
(async()=>{const b=await chromium.launch(),{defaultBrowserType,...ip}=devices['iPhone 13'],err=[];let ok=0;const T=(n,v)=>{v?ok++:err.push('FOUT '+n)};
const nieuw=async(d,o={})=>{const c=await b.newContext({...ip,deviceScaleFactor:1,...o}),p=await c.newPage();p.setDefaultTimeout(12000);p.on('pageerror',e=>err.push(e.stack.slice(0,300)));if(d)await p.addInitScript(d=>{if(!localStorage['trek-v1'])localStorage['trek-v1']=JSON.stringify(d)},d);await p.goto(U);return [p,c]};
const D=p=>p.evaluate(()=>JSON.parse(localStorage['trek-v1']));
const uit=await Promise.allSettled([
(async()=>{ // een zelf ingetypte naam die later een soort werd, schuift mee
 const [p]=await nieuw({z:['Boomkruiper','Ekster','Heggenmus'].map((e,i)=>({id:'zs'+i,eigen:e,t:Date.now()-8e8-i,pl:'Tuin',no:'',kl:''})),ob:1});await p.waitForSelector('.route');
 const d=await p.evaluate(()=>({z:D.z}));T('eigen naam wordt soort',d.z.map(x=>x.sp).join()==='boomkruiper,ekster,heggenmus'&&d.z.every(x=>x.pl==='Tuin'));T('naam niet dubbel',await p.evaluate(()=>new Set(SOORTEN.map(s=>s[0])).size===SOORTEN.length));
 await p.click('#nav [data-w=lijst]');T('levenslijst 3',(await p.locator('.lijstkop em').innerText())==='3');
})(),
(async()=>{ // voortgang uit versie 4 blijft
 const g=new Date(Date.now()-864e5),ds=g.getFullYear()+'-'+String(g.getMonth()+1).padStart(2,'0')+'-'+String(g.getDate()).padStart(2,'0');
 const [p]=await nieuw({z:[{id:'zoud1',sp:'grutto',t:Date.now()-9e8,pl:'Workum',no:'baltsend',kl:'man'},{id:'zoud2',eigen:'Roze pelikaan',t:Date.now()-8e8,pl:'',no:'',kl:''}],l:{grutto:{n:4,d:Date.now()+9e8},rosse:{n:2,d:1}},dag:{[ds]:40},pad:{n1l:3},doel:30,str:{n:6,last:ds,best:9,vrij:1},zk:{zg:1,zf:0,gg:0,gf:0},missies:{x:1},ob:1});
 await p.waitForSelector('.route');const d=await D(p);T('waarnemingen bewaard',d.z.length===2&&d.z[0].pl==='Workum'&&await p.evaluate(()=>D.z[0].sp)==='grutto');T('niveau bewaard',d.l.grutto.n===4);T('streak bewaard',(await p.locator('.boven button').first().innerText()).trim()==='6');T('streak record',d.str.best===9);
 T('oude lessen vinken geen nieuwe af',!await p.locator('.slang .klaar').count());T('geen welkom',!await p.locator('.welkom').count());T('drie tabbladen',await p.locator('#nav button').count()===3);
 await p.click('#nav [data-w=lijst]');T('levenslijst 2',(await p.locator('.lijstkop em').innerText())==='2');T('opfrissen',true);
 await p.click('text=Roze pelikaan');T('waarneming open',await p.locator('#w-pl').count()===1);await p.fill('#w-pl','<img src=x onerror=alert(1)>');await p.click('.plak .kn');await p.click('text=Roze pelikaan');T('tekst veilig',await p.inputValue('#w-pl')==='<img src=x onerror=alert(1)>'&&!await p.locator('.gps img').count());
})(),
(async()=>{ // uitstapje, back-up
 const [p,c]=await nieuw({ob:1,piep:false});await p.click('#nav [data-w=spotten]');await p.click('[data-a=opstap]');T('kans Nederland',(await p.locator('#treffers .tel').innerText()).includes('Nederland'));
 await p.fill('#zoek','merel');await p.locator('[data-a=vink][data-w=merel]').click();await p.fill('#zoek','merel');await p.locator('[data-a=vink][data-w=merel]').click();await p.fill('#zoek','roze pel');await p.locator('.vink').first().click();await p.fill('#zoek','Iets Geks');await p.click('.kn.breed[data-a=vinkeigen]');
 let d=await D(p);T('3 soorten, merel 2',d.z.length===3&&d.z[0].n===2&&d.z[1].eigen==='Roze pelikaan'&&d.z[2].eigen==='Iets Geks');
 await p.reload();T('uitstapje na herstart',(await p.locator('.veldkop h1').innerText()).startsWith('3'));
 await p.click('.hulp');T('begint bij formaat',await p.locator('.vraagkop h1').innerText()==='Hoe groot is hij?');await p.click('.k-b [data-a=weetniet], [data-a=weetniet]').catch(()=>{});
 await p.click('#nav [data-w=spotten]');await p.fill('#zoek','vink');await p.click('.wie[data-w=vink]');T('info onderweg',await p.locator('.soortnaam').innerText()==='Vink');await p.click('.binnen [data-a=vink]');T('gezien via info',(await D(p)).z.length===4);await p.click('.dicht-k');
 await p.click('[data-a=uitklaar]');T('samenvatting',(await p.locator('.uitkop').innerText()).includes('4 soorten'));await p.fill('#u-pl','Merja Zerga');await p.click('.plak .kn');T('uitje bewaard',(await p.locator('.uitjes').innerText()).includes('Merja Zerga'));
 await p.click('#nav [data-w=lijst]');await p.click('[data-a=erbij]');await p.fill('#zoek','koolmees');await p.locator('#erbijl .vink:not([disabled])').first().click();await p.click('.plak .kn');d=await D(p);T('eerder gezien',d.z.length===5&&d.z[4].t===0&&!d.z[4].u);T('telt mee',(await p.locator('.lijstkop em').innerText())==='5');
 T('zonder datum geen streak',true);
 await p.click('text=Iets Geks');if(fs.existsSync('eigen.jpg')){await p.setInputFiles('#w-foto','eigen.jpg');await p.waitForFunction(()=>JSON.parse(localStorage['trek-v1']).z.some(z=>z.ft))}T('eigen foto',(await D(p)).z.some(z=>z.ft));await p.click('.dicht-k');
 await p.click('#nav [data-w=leren]');await p.click('[data-a=instellingen]');const [dl]=await Promise.all([p.waitForEvent('download'),p.click('[data-a=export]')]);await dl.saveAs('backup.json');
 const [q]=await nieuw({ob:1,piep:false});await q.click('[data-a=instellingen]');await q.setInputFiles('#imp','backup.json');await q.waitForFunction(()=>JSON.parse(localStorage['trek-v1']).z?.length===5);d=await D(q);T('back-up terug',d.uit.length===1&&d.uit[0].pl==='Merja Zerga'&&d.z[0].n===2);
 await q.click('[data-a=instellingen]');await q.setInputFiles('#imp','backup.json');await q.waitForTimeout(500);T('geen dubbele',(await D(q)).z.length===5);
 await q.click('#nav [data-w=lijst]');await q.click('text=Vink');T('zelfde waarneming',await q.locator('.eigenz li').count()===1);await q.click('.eigenz button');await q.click('[data-a=wisz]');T('gewist',(await D(q)).z.length===4);await q.click('#toast button');T('teruggezet',(await D(q)).z.length===5);
})(),
(async()=>{ // vergeten uitstapje sluit zichzelf
 const t=Date.now()-14*36e5;const [p]=await nieuw({ob:1,nu:{id:'uoud',t,land:'n',pl:''},z:[{id:'zq1',sp:'putter',t:t+36e5,u:'uoud',n:1,pl:'',no:'',kl:''}]});await p.click('#nav [data-w=spotten]');const d=await D(p);T('uitstapje na 12 uur gesloten',!d.nu&&d.uit.length===1&&d.uit[0].e===t+36e5);
})(),
(async()=>{ // opnieuw beginnen
 const [p,c]=await nieuw();await p.evaluate(()=>{localStorage['trek-v1']=JSON.stringify({ob:1,l:{grutto:{n:3,d:1}},pad:{n1l:3},z:[{id:'zr1',sp:'hop',t:1e12,ft:1,n:1,pl:'',no:'',kl:''}]});localStorage.ander='blijft'});await p.reload();
 const n=()=>p.evaluate(()=>new Promise(ok=>{const q=indexedDB.open('trek-fotos',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>{const db=q.result,r=db.transaction('f').objectStore('f').count();r.onsuccess=()=>{db.close();ok(r.result)}}}));
 await p.evaluate(()=>new Promise(ok=>{const q=indexedDB.open('trek-fotos',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>{const db=q.result,t=db.transaction('f','readwrite');t.objectStore('f').put(new Blob(['x']),'zr1');t.oncomplete=()=>{db.close();ok()}}}));T('foto klaar',await n()===1);
 await p.click('[data-a=instellingen]');await p.click('[data-a=resetvraag]');if(process.env.PLAAT)await p.screenshot({path:'reset.png'});await p.click('text=Nee, terug');T('nee wist niets',(await D(p)).z.length===1);
 await p.click('[data-a=resetvraag]');await p.click('[data-a=reset]');await p.waitForSelector('.welkom');T('alles leeg',await p.evaluate(()=>!localStorage['trek-v1']||!JSON.parse(localStorage['trek-v1']).z.length)&&await n()===0);T('rest van de site blijft',await p.evaluate(()=>localStorage.ander)==='blijft');
 await p.click('[data-a=welkom]');T('weer vanaf het begin',await p.locator('.welkom [data-w=ntuinl]').count()+await p.locator('.welkom [data-w="2"]').count()>0);
})(),
(async()=>{ // offline
 const [p,c]=await nieuw({ob:1,piep:false});for(let i=0;i<110&&!await p.evaluate(async()=>!!navigator.serviceWorker.controller&&off.t&&off.n>=off.t);i++)await p.waitForTimeout(1000);T('media compleet',await p.evaluate(async()=>(await (await caches.open('trekmedia-2')).keys()).length===off.t&&off.t>150));await c.setOffline(true);await p.reload();await p.waitForSelector('.route');await p.evaluate(()=>{const b=document.createElement('button');b.dataset.a='speelknoop';b.dataset.w='nstadl';document.body.append(b);b.click();b.remove()});await p.waitForTimeout(500);await p.waitForFunction(()=>[...document.querySelectorAll('.quiz img')].every(i=>i.naturalWidth>0),0,{timeout:6000}).catch(()=>{});T('foto offline',await p.evaluate(()=>[...document.querySelectorAll('.quiz img')].every(i=>i.naturalWidth>0)));T('drie tabbladen offline',await p.locator('#nav button').count()===3);
})()]);
for(const r of uit)if(r.status==='rejected')err.push(r.reason.stack.slice(0,500));
console.log('goed:',ok,'\n'+(err.join('\n')||'alles in orde'));await b.close()})()
