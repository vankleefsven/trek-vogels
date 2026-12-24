// Hoort bij de servercode: de site neemt een andere versie van dit bestand nooit automatisch over.
// De plugin zet hier V, APP, PAGINA en KOPPEN voor. Wat er vooraf wordt opgeslagen, staat in bestanden.txt.
const NAAM='trek-'+V,NET=u=>new Request(u,{cache:'reload'});
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const l=(await (await fetch(NET(APP+'bestanden.txt?v='+V))).text()).split('\n').map(x=>x.trim()).filter(x=>/^[a-z0-9-]+\.(css|js|woff2|png)$/.test(x));
 if(!l.includes('app.js'))throw Error('bestanden.txt klopt niet');
 const c=await caches.open(NAAM);
 await c.addAll([PAGINA,...l.map(x=>APP+x+(/s$/.test(x)?'?v='+V:''))].map(NET));
 // gebieden die al op de telefoon staan, verhuizen mee naar deze versie
 for(const n of await caches.keys())if(n.startsWith('trek-')&&n!==NAAM)for(const r of await (await caches.open(n)).keys()){
  const m=r.url.startsWith(APP)&&/^(gebied-[a-z0-9-]+\.js)\?v=/.exec(r.url.slice(APP.length));if(m)await c.add(NET(APP+m[1]+'?v='+V)).catch(()=>{})}
 await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const n of await caches.keys())if(n.startsWith('trek-')&&n!==NAAM)await caches.delete(n);await self.clients.claim()})()));
// de pagina uit de opslag krijgt altijd opnieuw de beveiligingskoppen van de plugin mee
const veilig=async a=>new Response(await a.blob(),{headers:{...KOPPEN,'Content-Type':'text/html; charset=utf-8'}});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.mode==='navigate'){
  if(u.origin!==location.origin||u.pathname!==PAGINA||u.search)return;
  e.respondWith((async()=>{const c=await caches.open(NAAM),oud=await c.match(PAGINA); // eerst het net, maar niet eindeloos wachten bij slecht bereik
   try{const net=fetch(r);const a=await (oud?Promise.race([net,new Promise((_,x)=>setTimeout(x,2500))]):net);if(a.ok){e.waitUntil(c.put(PAGINA,a.clone()));return a}return oud?veilig(oud):a}catch(_){return oud?veilig(oud):Response.error()}})());return}
 if(!r.url.startsWith(APP))return;
 e.respondWith((async()=>{const a=await caches.match(r);if(a)return a;const n=await fetch(r);
  if(n.ok&&u.search==='?v='+V){const k=n.clone();e.waitUntil(caches.open(NAAM).then(c=>c.put(r,k)))}return n})());
});
