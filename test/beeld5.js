// Meet bij elke zichtbare vogelfoto of de hele vogel in het vak valt. Gebruikt gereedschap/vogelvak.json.
const {chromium,devices}=require('playwright');const U=process.env.U||'http://localhost:8099/trek/',VAK=require('../gereedschap/vogelvak.json');
(async()=>{const b=await chromium.launch(),{defaultBrowserType,...ip}=devices['iPhone 13'],fout=new Map(),err=[];let n=0;
await Promise.all([[390,664],[390,797],[320,568],[430,850],[1280,800]].map(async([w,h])=>{const c=await b.newContext({...ip,viewport:{width:w,height:h},deviceScaleFactor:1}),p=await c.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>err.push(e.stack.slice(0,500)));p.on('response',r=>r.status()>=400&&err.push(r.url()));
 await p.addInitScript(()=>{if(!localStorage['trek-v1'])localStorage['trek-v1']=JSON.stringify({ob:1,piep:false,z:VOG(),l:{},pad:{},dag:{}});function VOG(){return ['grutto','flamingo','kluut','hop','pelikaan','wulp','zeearend','bijeneter'].map((sp,i)=>({id:'za'+i,sp,t:Date.now()-i*9e6,pl:'',no:'',kl:''}))}});
 await p.goto(U);
 const meet=async plek=>{await p.waitForFunction(()=>[...document.images].every(i=>i.loading==='lazy'||i.complete));const r=await p.evaluate(VAK=>{const uit=[];let n=0;const over=document.documentElement.scrollWidth-innerWidth;for(const i of document.images){const m=i.src.match(/fotos\/(\w+-\w)(-s)?\.webp/),e=i.getBoundingClientRect();if(!m||!e.width)continue;if(i.closest('.dichtbij,.flits.weg,.kijk'))continue;n++;const d=getComputedStyle(i);let [nw,nh]=[1,1];if(m[2]){}else{const f=FOTOS[m[1].split('-')[0]][m[1].split('-')[1]];nw=f.w;nh=f.h}
   const s=Math.max(e.width/nw,e.height/nh),[px,py]=d.objectPosition.split(' ').map(parseFloat),W=nw*s,H=nh*s,ox=(W-e.width)*px/100,oy=(H-e.height)*py/100;let v=VAK[m[1]];const f=FOTOS[m[1].split('-')[0]][m[1].split('-')[1]];
   if(m[2]){const q=f.h/f.w,x0=(1-q)*f.x;v=[(v[0]-x0)/q,v[1],(v[2]-x0)/q,v[3]]}
   const mis=Math.max((ox-v[0]*W/100)/W,(oy-v[1]*H/100)/H,(v[2]*W/100-ox-e.width)/W,(v[3]*H/100-oy-e.height)/H);if(mis>.012)uit.push(m[1]+(m[2]||'')+' '+Math.round(e.width)+'x'+Math.round(e.height)+' '+Math.round(mis*100)+'%')}
   if(over>0)uit.push('OVERLOOP '+over);return {uit,n}},VAK);n+=r.n;for(const x of r.uit)fout.set(plek+' '+w+'x'+h+' '+x,1)};
 for(const t of ['leren','spotten','lijst','welke']){await p.evaluate(t=>{const b=document.createElement('button');b.dataset.a='tab';b.dataset.w=t;document.body.append(b);b.click();b.remove()},t);await meet(t)}
 await p.evaluate(()=>{window.K=(a,w)=>{const b=document.createElement('button');b.dataset.a=a;b.dataset.w=w;document.body.append(b);b.click();b.remove()}});
 for(const id of await p.evaluate(()=>VOGELS.map(v=>v.id))){await p.evaluate(id=>K('soort',id),id);await meet('soort')}
 await p.evaluate(()=>K('sluit'));
 for(const k of (w===390?['n1l','n1k','nu1','n2d','e1m','m1d','s2m','et']:['n1l','n3d','s1m'])){await p.evaluate(k=>K('speelknoop',k),k);for(let i=0;i<30&&await p.locator('.quiz:not(.einde)').count();i++){await meet(k);
   await p.evaluate(()=>{const $=s=>document.querySelector(s),t=$('.qin').className;if($('[data-a=verder]'))return;if(/t-paren/.test(t)){for(const b of [...document.querySelectorAll('.paren>div:first-child button')].map(x=>x.dataset.w.slice(1))){$(`[data-w=l${b}]`)?.click();$(`[data-w=r${b}]`)?.click()}return}
    if(/t-(drie|spel)/.test(t))for(let q=0;q<3;q++)[...document.querySelectorAll('.woorden button:not(:disabled):not([aria-pressed=true])')][0]?.click();else if(/t-volgorde/.test(t))for(let q=0;q<3;q++)document.querySelectorAll('[data-a=rij]')[q].click();else $('.opties button').click();$('[data-a=controleer]').click()});await meet(k+'-na');
   const o=await p.evaluate(()=>{const q=document.querySelector('.qin');return q&&q.scrollWidth>q.clientWidth+1});if(o)fout.set('breed '+k,1);await p.evaluate(()=>document.querySelector('[data-a=verder]').click())}await meet(k+'-eind');await p.evaluate(()=>K('sluit'))}
})).catch(e=>err.push(e.message.slice(0,300)));
console.log(n,'foto\'s gemeten; afgesneden:',fout.size);console.log([...fout.keys()].filter(x=>!process.env.KORT||!x.startsWith('soort')).slice(0,60).join('\n'));console.log('fouten',[...new Set(err)]);await b.close()})()
