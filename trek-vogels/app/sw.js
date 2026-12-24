// De plugin zet hier V, APP, PAGINA en LIJST voor.
const NAAM='trek-'+V;
self.addEventListener('install',e=>e.waitUntil(caches.open(NAAM).then(c=>c.addAll(LIJST.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('trek-')&&n!==NAAM).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 if(r.mode==='navigate'){ // eerst het net, maar niet eindeloos wachten bij slecht bereik
  e.respondWith((async()=>{const c=await caches.open(NAAM),oud=await c.match(PAGINA);
   try{const net=fetch(r);const a=await (oud?Promise.race([net,new Promise((_,x)=>setTimeout(x,2500))]):net);if(a.ok){c.put(PAGINA,a.clone());return a}return oud||a}catch(_){return oud||Response.error()}})());return}
 if(r.url.startsWith(APP)||r.url.startsWith(new URL(PAGINA,location).href))e.respondWith(caches.match(r).then(a=>a||fetch(r)));
});
