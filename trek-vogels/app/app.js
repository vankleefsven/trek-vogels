{
'use strict';
const TREK=(({app,pagina,v})=>({app,v,sw:pagina+'?trek=sw',scope:pagina}))(document.body.dataset);
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BIJ=Object.fromEntries(VOGELS.map(v=>[v.id,v]));
// iOS 26 legt in een app op het beginscherm zelf een waas over de bovenste strook. Dat is niet uit te zetten, dus daar begint alles net eronder.
if(navigator.standalone&&CSS.supports('anchor-name:--a'))document.documentElement.classList.add('waas');
const dagStr=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const DAG=864e5,schud=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const mv=(n,e,m)=>`${n} ${n===1?e:m}`;

/* ---------- opslag ---------- */
const SLEUTEL='trek-v1',LEEG=()=>({v:1,z:[],l:{},dag:{},pad:{},rust:{},str:{n:0,last:'',best:0,vrij:1},uit:[],nu:null,plek:'',gps:false,land:'n',piep:true,ob:0});
let D=LEEG(),opslagStuk=false;
try{const r=localStorage.getItem(SLEUTEL);if(r)D={...D,...JSON.parse(r)}}catch(e){opslagStuk=true}
// een eigen naam die later een soort in de app wordt, schuift mee
for(const z of D.z||[])if(z.eigen&&!z.sp){const v=VOGELS.find(v=>v.nl.toLowerCase()===z.eigen.trim().toLowerCase());if(v){z.sp=v.id;delete z.eigen}}
function bewaar(){try{localStorage.setItem(SLEUTEL,JSON.stringify(D))}catch(e){opslagStuk=true;toast('Bewaren lukt niet: de opslag van je telefoon is vol of staat uit.')}}
navigator.storage?.persist?.().catch(()=>{});
const FOTO={
 db:null,open(){return this.db||=new Promise((ok,nee)=>{const q=indexedDB.open('trek-fotos',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>ok(q.result);q.onerror=()=>nee(q.error)})},
 async doe(m,f){const db=await this.open();return new Promise((ok,nee)=>{const t=db.transaction('f',m),q=f(t.objectStore('f'));t.oncomplete=()=>ok(q.result);t.onerror=()=>nee(t.error)})},
 zet(k,b){return this.doe('readwrite',s=>s.put(b,k))},haal(k){return this.doe('readonly',s=>s.get(k))},weg(k){return this.doe('readwrite',s=>s.delete(k))}
};

/* ---------- gegevens afleiden ---------- */
const STOPS=[
 {r:'n',naam:'Friesland',land:'Nederland'},
 {r:'e',naam:'Extremadura',land:'Spanje'},
 {r:'m',naam:'Souss-Massa',land:'Marokko'},
 {r:'s',naam:'Djoudj',land:'Senegal'}];
const WAAR={n:'Nederland',e:'Spanje',m:'Marokko',s:'Senegal'};
const LESSEN=STOPS.flatMap(s=>{const v=VOGELS.filter(x=>x.r===s.r),u=[];for(let i=0;i<v.length;i+=5)u.push({r:s.r,n:i/5+1,ids:v.slice(i,i+5).map(x=>x.id)});return u});
const niv=id=>D.l[id]?.n||0,geleerd=id=>niv(id)>=2,gezien=id=>D.z.some(z=>z.sp===id),keer=id=>D.z.filter(z=>z.sp===id).length;
const naamVan=z=>BIJ[z.sp]?.nl||z.eigen||'Onbekend';
const teHerhalen=()=>VOGELS.filter(v=>geleerd(v.id)&&(D.l[v.id].d||0)<=Date.now());
const soortenGezien=()=>new Set(D.z.map(z=>z.sp||'eigen:'+z.eigen.toLowerCase())).size;
const WACHT=[0,1,1,3,8,21];
function leerpunt(id,goed){const l=D.l[id]||={n:0,d:0};l.n=goed?Math.min(5,l.n+1):Math.max(0,l.n-1);l.d=Date.now()+WACHT[l.n]*DAG}
function dagpunt(n=1){const k=dagStr();D.dag[k]=(D.dag[k]||0)+n;streakBij()}
const GROOT=[[14,'een roodborst'],[22,'een spreeuw'],[30,'een merel of iets groter'],[37,'een stadsduif'],[50,'een kraai'],[66,'een wilde eend of kleine gans'],[105,'een blauwe reiger of ooievaar'],[999,'groter dan een blauwe reiger']];
const groot=cm=>{const g=GROOT.find(g=>cm<=g[0]);return g[0]===999?g[1]:'ongeveer als '+g[1]};

/* ---------- iconen ---------- */
const I=(d,x='')=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${d}</svg>`;
const IC={lijst:I('<path d="M9 6h11M9 12h11M9 18h11M4 6l1 1 1.800-2M4 12l1 1 1.800-2M4 18l1 1 1.800-2"/>'),min:I('<path d="M5 12h14"/>'),tandwiel:I('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>'),vlag:I('<path d="M6 21V4M6 5c4-2.500 7 2 12 0v8.500c-5 2-8-2.500-12 0"/>'),reis:I('<path d="M6 19c0-5 12-4 12-9 0-3-3-4-6-4"/><circle cx="6" cy="19" r="1.8"/><path d="M14.500 3L11.500 6l3 3"/>'),spot:I('<circle cx="7" cy="16" r="4"/><circle cx="17" cy="16" r="4"/><path d="M11 15.500q1-.8 2 0M3.500 14L6 6h3l1.500 8M20.500 14L18 6h-3l-1.500 8"/>'),zoek:I('<circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21M9.200 9.300a1.900 1.900 0 1 1 2.500 2c-.5.2-.7.5-.7 1.100M11 14.600v.05"/>'),v:I('<path d="M5 12.500l4.500 4.500L19 7"/>'),x:I('<path d="M6 6l12 12M18 6L6 18"/>'),plus:I('<path d="M12 5v14M5 12h14"/>'),pijl:I('<path d="M7 17L17 7M8.500 7H17v8.500"/>'),pin:I('<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.400"/>'),foto:I('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.400"/>'),weg:I('<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>'),glas:I('<circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/>'),speel:I('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'),vlam:I('<path d="M12 2.500c.8 4 5.500 6 5.500 11.500a5.500 5.500 0 0 1-11 0c0-2.200 1-3.700 2.200-4.800.3 1.600 1 2.300 1.800 2.600C10 8 10.500 5 12 2.500z" fill="currentColor"/>'),ster:I('<path d="M12 3l2.700 5.700 6.200.8-4.600 4.300 1.200 6.200L12 17l-5.500 3 1.200-6.200L3.100 9.500l6.200-.8z" fill="currentColor"/>'),boek:I('<path d="M12 6c-2-1.500-5-2-8-1.500V18c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V4.500c-3-.5-6 0-8 1.500zM12 6v13.500"/>'),loep:I('<circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/>'),beker:I('<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4.500c0 3 1.500 4.500 3.700 4.500M16 6h3.500c0 3-1.500 4.500-3.700 4.500M12 14v4M8.500 20h7"/>'),terug:I('<path d="M15 5l-7 7 7 7"/>'),maat:I('<path d="M3 8h18v8H3zM7 8v3M11 8v4M15 8v3M19 8v4"/>'),lamp:I('<path d="M9 17.500h6M10 20.500h4M8.500 14.500a6 6 0 1 1 7 0c-.6.500-.8 1.200-.8 3h-5.400c0-1.800-.2-2.500-.8-3z"/>'),kal:I('<path d="M4 6h16v14H4zM4 10.500h16M8 3.500V8M16 3.500V8"/>'),oog:I('<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>'),wissel:I('<path d="M4 8.500h15l-3.500-3.500M20 15.500H5L8.500 19"/>'),klok:I('<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5.300l3.300 2"/>'),wolk:I('<path d="M7 18.500a4.500 4.500 0 0 1-.4-9 6 6 0 0 1 11.500 1.700 3.700 3.700 0 0 1-.6 7.300z"/>'),schild:I('<path d="M12 3l7.500 2.800v5.700c0 4.700-3.200 7.700-7.500 9.500-4.300-1.800-7.500-4.800-7.500-9.500V5.800z"/>'),veer:I('<path d="M5 19L15 9M7 17c7 1 13-3 13-13C10 4 6 10 7 17z"/>')};
/* een contentblok: icoon, titel en inhoud. Overal hetzelfde. */
const blok=(ic,titel,html,kl='',extra='')=>`<section class="blok ${kl}"><header><i class="bic">${IC[ic]}</i><h3>${titel}</h3>${extra}</header>${html}</section>`;
const kenmerken=v=>`<ol class="kenm">${KORT[v.id].k.map(x=>`<li>${x}</li>`).join('')}</ol>`;
const golfje='<span class="golf" aria-hidden="true">'+[5,9,14,8,17,22,12,19,26,15,9,20,13,24,16,8,18,11,6,13,9,5].map((h,i)=>`<i style="--h:${h}px;--i:${i}"></i>`).join('')+'</span>';

/* ---------- beeld en geluid ---------- */
const RL={LC:'Niet bedreigd',NT:'Bijna bedreigd',VU:'Kwetsbaar',EN:'Bedreigd',CR:'Ernstig bedreigd',NE:'Niet beoordeeld'};
const heeft=(v,k)=>!!FOTOS[v.id]?.[k];
const src=(v,k='m',klein)=>`${TREK.app}fotos/${v.id}-${k}${klein?'-s':''}.webp?f=2`;
const beeld=(v,k='m',klein,alt='')=>heeft(v,k)?`<img src="${src(v,k,klein)}" alt="${esc(alt)}" ${klein?'loading="lazy"':`style="object-position:${FOTOS[v.id][k].x}% ${FOTOS[v.id][k].y}%;--r:${(FOTOS[v.id][k].w/FOTOS[v.id][k].h).toFixed(3)}"`} decoding="async" draggable="false">`:'<span class="geen">Geen foto</span>';
const EIGEN={}; // id van de soort -> blob-url van je eigen foto
const eigenWaarn=id=>D.z.filter(z=>z.sp===id&&z.ft).sort((a,b)=>b.t-a.t)[0];
async function laadEigen(){for(const v of VOGELS){const z=eigenWaarn(v.id);if(!z){if(EIGEN[v.id]){URL.revokeObjectURL(EIGEN[v.id].u);delete EIGEN[v.id]}continue}if(EIGEN[v.id]?.z===z.id&&EIGEN[v.id].n===z.ft)continue;try{const b=await FOTO.haal(z.id);if(b)EIGEN[v.id]={u:URL.createObjectURL(b),z:z.id,n:z.ft}}catch(e){}}
 for(const [id,g] of Object.entries(EIGEN))for(const i of $$(`[data-eigen="${id}"] img`))i.src=g.u}
let AC,speler,spelend=null;
async function geluid(id,knop){const v=BIJ[id];if(speler){const zelfde=spelend===id;try{speler.stop()}catch(e){}speler=null;spelend=null;$$('.speelt').forEach(b=>b.classList.remove('speelt'));if(zelfde)return}
 try{AC||=new (window.AudioContext||window.webkitAudioContext)();AC.resume();spelend=id;knop?.classList.add('speelt');const b=await (await fetch(`${TREK.app}geluid/${id}.mp3`)).arrayBuffer(),d=await AC.decodeAudioData(b);if(spelend!==id)return;speler=AC.createBufferSource();speler.buffer=d;speler.connect(AC.destination);speler.onended=()=>{if(spelend===id){spelend=null;speler=null;$$('.speelt').forEach(b=>b.classList.remove('speelt'))}};speler.start()}
 catch(e){spelend=null;knop?.classList.remove('speelt');toast(`Het geluid van de ${laag(v)} kon niet worden geladen.`)}}
const stop=()=>{if(speler){try{speler.stop()}catch(e){}speler=null}spelend=null};
const laag=v=>v.nl.toLowerCase().replace(/^(afr|eur|iber|sen)/,x=>x[0].toUpperCase()+x.slice(1));

/* ---------- toestand en tekenen ---------- */
let tab='leren',zoek='',lijstF='gezien',ant={},vraagNu=null,Q=null,blad=null,toastT;
const uit=(h,el=$('#app'))=>{el.innerHTML=h};
const TABS={leren:['Leren',IC.reis],spotten:['Spotten',IC.spot],lijst:['Levenslijst',IC.lijst]};
function nav(){const n=$('#nav'),nu=tab==='welke'?'spotten':tab;if(!n.firstChild)n.innerHTML='<i class="glij"></i>'+Object.entries(TABS).map(([k,[t,i]])=>`<button data-a="tab" data-w="${k}">${i}<span>${t}</span></button>`).join('');
 n.style.setProperty('--n',Object.keys(TABS).indexOf(nu));$$('button',n).forEach(b=>{const k=b.dataset.w;k===nu?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');$('em',b)?.remove();if(k==='spotten'&&D.nu)b.insertAdjacentHTML('beforeend','<em aria-label="Je bent aan het spotten"></em>')})}
// De lucht kleurt mee met de plek op de route: Friesland, Extremadura, Marokko, Senegal.
// Een vliegende grutto, elk beeld opnieuw getekend: arm en hand bewegen los van elkaar, de hand sleept na.
function tekenVogel(c,x,y,g,fase,kracht,helling=0,soort='grutto'){const [L,K,rust]=soort==='pelikaan'?[1.22,1.5,.02]:soort==='flamingo'?[.98,1.02,.16]:[1,1,.66];const S=Math.sin,C=Math.cos,ph=fase+.35*S(fase),wip=-S(ph-.5)*.035*kracht;
 const arm=.16+(rust-.16)*(1-kracht)+.62*kracht*S(ph),hand=arm-.10+.62*kracht*S(ph-1.05),vouw=1-.34*kracht*Math.max(0,C(ph-.35)),yw=.5,pt=.42;
 const P=(px,h,z)=>[px*K*C(yw)-z*S(yw)*.9,-(h*C(pt))+z*S(pt)*.55];
 c.save();c.translate(x,y+wip*g);c.rotate(helling);c.scale(g,g);const a=c.globalAlpha;
 const vleugel=k=>{const z1=.37*L*C(arm),h1=.37*L*S(arm),z2=z1+.62*L*vouw*C(hand),h2=h1+.62*L*vouw*S(hand),zm=z1+.34*L*vouw*C(hand),hm=h1+.34*L*vouw*S(hand),b=.03;
  const v=[P(.17,b,k*.04),P(.21,b+h1,k*z1),P(.13-.05*vouw,b+hm,k*zm),P(-.16-.12*(1-vouw),b+h2,k*z2),P(-.14,b+hm*.98,k*zm*.97),P(-.13,b+h1*.95,k*z1),P(-.17,b-.01,k*.04)];
  c.beginPath();c.moveTo(...v[0]);c.quadraticCurveTo(...P(.23,b+h1*.55,k*z1*.6),...v[1]);c.quadraticCurveTo(...v[2],...v[3]);c.quadraticCurveTo(...v[4],...v[5]);c.quadraticCurveTo(...P(-.15,b+h1*.5,k*z1*.5),...v[6]);c.closePath();c.fill()};
 c.globalAlpha=a*.72;vleugel(1);c.globalAlpha=a;
 if(soort==='flamingo'){c.beginPath();c.moveTo(.2,-.06);c.bezierCurveTo(.4,-.05,.55,.03,.8,.005);c.bezierCurveTo(.86,-.02,.93,-.01,.94,.03);c.lineTo(.955,.085);c.lineTo(.92,.09);c.lineTo(.89,.045);c.bezierCurveTo(.8,.05,.6,.075,.42,.025);c.bezierCurveTo(.3,.01,.25,.06,.12,.08);c.bezierCurveTo(-.05,.1,-.2,.06,-.3,.015);c.lineTo(-.92,.045);c.lineTo(-1,.075);c.lineTo(-1,.03);c.lineTo(-.92,.02);c.lineTo(-.3,-.02);c.bezierCurveTo(-.15,-.075,.05,-.09,.2,-.06);c.closePath();c.fill()}
 else if(soort==='pelikaan'){c.beginPath();c.moveTo(.86,.05);c.lineTo(.46,-.02);c.bezierCurveTo(.44,-.1,.34,-.12,.28,-.06);c.bezierCurveTo(.18,-.1,.05,-.12,-.1,-.1);c.bezierCurveTo(-.25,-.075,-.35,-.04,-.5,-.025);c.lineTo(-.5,.025);c.bezierCurveTo(-.3,.09,-.05,.15,.15,.125);c.bezierCurveTo(.27,.11,.33,.1,.42,.075);c.bezierCurveTo(.56,.11,.7,.09,.86,.05);c.closePath();c.fill()}
 else{c.beginPath();c.moveTo(.93,.035);c.lineTo(.5,-.012);c.bezierCurveTo(.47,-.065,.39,-.07,.35,-.035);c.bezierCurveTo(.24,-.05,.1,-.095,-.08,-.075);c.bezierCurveTo(-.24,-.055,-.33,-.03,-.45,-.03);c.lineTo(-.6,-.012);c.lineTo(-.6,.012);c.lineTo(-.44,.022);c.bezierCurveTo(-.25,.075,-.02,.11,.14,.085);c.bezierCurveTo(.28,.06,.36,.035,.42,.035);c.bezierCurveTo(.46,.035,.49,.025,.51,.012);c.closePath();c.fill();}
 vleugel(-1);c.restore()}
// Het landschap onder de lucht: per stop twee lagen, heel vaag. 1600 breed, op een telefoon zie je het midden.
const PANORAMA=(()=>{const W=1600,H=260,f=n=>Math.round(n*10)/10,golf=(y,d,s,n=16)=>{let p=`M0 ${H}V${y}`;for(let i=0;i<=n;i++){const x=i*W/n,yy=y+Math.sin(i*1.7+s)*d+Math.sin(i*.63+s*2)*d*.8;p+=i?`S${f(x-W/n/2)} ${f(yy)} ${f(x)} ${f(yy)}`:`L0 ${f(yy)}`}return p+`V${H}Z`};
 const boom=(x,y,s)=>`M${x-s*.06} ${y}l${s*.02} ${-s*.5}h${s*.09}l${s*.03} ${s*.5}zM${x-s*.55} ${y-s*.42}c${-s*.12} ${-s*.22} ${s*.1} ${-s*.42} ${s*.3} ${-s*.38}c${s*.1} ${-s*.2} ${s*.5} ${-s*.18} ${s*.56} ${s*.02}c${s*.26} ${-s*.02} ${s*.36} ${s*.24} ${s*.22} ${s*.38}c${-s*.3} ${s*.1} ${-s*.8} ${s*.1} ${-s*1.08} ${-s*.02}z`;
 const acacia=(x,y,s)=>`M${x-s*.04} ${y}l${s*.01} ${-s*.45}l${-s*.34} ${-s*.34}l${s*.05} ${-s*.02}l${s*.31} ${s*.26}l${s*.03} ${-s*.3}h${s*.04}l${s*.03} ${s*.28}l${s*.3} ${-s*.25}l${s*.05} ${s*.03}l${-s*.35} ${s*.36}l${s*.01} ${s*.43}zM${x-s*.8} ${y-s*.74}c${s*.1} ${-s*.18} ${s*.5} ${-s*.27} ${s*.82} ${-s*.25}c${s*.36} ${-s*.02} ${s*.7} ${s*.08} ${s*.8} ${s*.24}c${-s*.4} ${s*.08} ${-s*1.2} ${s*.09} ${-s*1.62} ${s*.01}z`;
 const riet=(n,x0,x1,y,hoog,zaad)=>{let s='';for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+toeval(i+zaad))/n,h=hoog*(.55+.45*toeval(i*3+zaad)),b=(toeval(i*7+zaad)-.35)*h*.22;s+=`<path style="--d:${f(-toeval(i+zaad*2)*5)}s;transform-origin:${f(x)}px ${y}px" d="M${f(x-1)} ${y}Q${f(x)} ${f(y-h*.6)} ${f(x+b)} ${f(y-h)}l${f(h*.07)} ${f(-h*.12)}q${f(h*.03)} ${f(h*.12)} ${f(-h*.03)} ${f(h*.27)}Q${f(x+1.200)} ${f(y-h*.45)} ${f(x+1.200)} ${y}z"/>`}return s};
 const veel=(fn,l)=>l.map(a=>fn(...a)).join('');
 // terp met kerkje en stelpboerderij; bergrand met steeneiken; kustduinen met arganbomen; lagune met acacia's
 const kerk='M905 128v-40l11-13 11 13v13h34l6 9v18zM700 128l10-13h8l14-20h24l14 20h8l8 13z';
 return {n:[`<path d="${golf(127,1.500,1)}${kerk}${veel((x,s)=>boom(x,128,s),[[640,20],[662,26],[684,19],[985,24],[1004,18],[330,24],[352,18],[1290,26],[1316,20]])}"/>`,`<path d="${golf(160,3,4)}"/>`+riet(26,560,760,170,74,3)+riet(20,900,1060,170,62,9)+riet(30,60,420,170,60,5)+riet(30,1180,1560,170,64,7)],
 e:[`<path d="M0 ${H}V96L90 82 170 98 300 58 372 84 452 70 560 104 648 72 700 50 742 66 790 62 850 96 930 80 1010 102 1120 66 1190 88 1290 60 1400 92 1500 78 1600 98V${H}Z"/>`,`<path d="${golf(142,9,2)}${veel((x,y,s)=>boom(x,y,s),[[628,146,40],[700,150,27],[925,144,46],[985,150,30],[300,146,44],[430,150,30],[1220,146,42],[1360,150,34],[1480,146,46]])}"/>`],
 m:[`<path d="M0 ${H}V112C120 96 210 100 330 78S520 104 640 92 800 62 900 84s210 20 320 0 260 0 380 18V${H}Z"/>`,`<path d="M0 ${H}V150C140 128 260 160 400 148S620 122 760 146s180 6 300-8 200 26 320 12 140-8 220-2V${H}Z${veel((x,y,s)=>boom(x,y,s),[[642,136,34],[948,146,40],[1015,142,26],[260,152,38],[1300,152,38]])}"/>`+riet(12,700,800,150,26,2)+riet(12,860,930,150,24,8)],
 s:[`<path d="${golf(124,1.500,3)}${veel((x,s)=>acacia(x,126,s),[[655,40],[735,26],[940,48],[1010,28],[250,44],[420,30],[1230,46],[1420,34]])}"/>`,`<path d="${golf(162,2,5)}"/>`+riet(22,560,690,172,60,4)+riet(24,880,1060,172,70,6)+riet(30,60,420,172,60,2)+riet(30,1180,1560,172,62,8)]}})();
const maanstand=(d=new Date())=>((d-Date.UTC(2000,0,6,18,14))/864e5/29.530588853%1+1)%1;
function landschap(){const p=maanstand(),r=30,k=Math.cos(p*2*Math.PI)*r,was=p<.5,u=new Date(),uur=u.getHours()+u.getMinutes()/60,dag=Math.min(1,Math.max(0,(uur-7)/12));
 // de maan staat zoals hij vandaag echt staat, de zon waar hij rond dit uur hoort
 const maan=`M32 2A${r} ${r} 0 0 ${was?1:0} 32 62A${f1(Math.abs(k))} ${r} 0 0 ${was?(k>0?0:1):(k>0?1:0)} 32 2Z`;
 $('#lucht').insertAdjacentHTML('beforeend',`<b class="zon" style="--x:${Math.round(12+dag*76)}%;--y:${Math.round(58-Math.sin(dag*Math.PI)*30)}%"></b><svg class="maan" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" opacity=".14"/><path d="${maan}"/><g fill="#5d5a44" opacity=".15"><circle cx="23" cy="22" r="8"/><circle cx="37" cy="19" r="6"/><circle cx="17" cy="35" r="7"/><circle cx="42" cy="28" r="4.500"/><circle cx="27" cy="33" r="4"/></g></svg>${Object.entries(PANORAMA).map(([s,l])=>`<div class="land land-${s}">${l.map((x,i)=>`<svg class="l${i}" viewBox="0 0 1600 260" preserveAspectRatio="xMidYMax slice">${x}</svg>`).join('')}</div>`).join('')}${zwerm()}`)}
const f1=n=>Math.round(n*10)/10;
function toeval(n){const x=Math.sin(n*127.1)*43758.5;return x-Math.floor(x)}
// Elke stop heeft zijn eigen lucht. Alles volgt de klok en houdt geen stand bij, dus het vliegt door als het scherm wisselt.
const zwerm=(kl='')=>`<canvas class="zwerm ${kl}" aria-hidden="true"></canvas>`,zacht=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
// Tik je op de lucht, dan wijken de vogels even uit.
let TIK=null,OPVLUCHT=-9;addEventListener('pointerdown',e=>{TIK={x:e.clientX,y:e.clientY,t:performance.now()/1000}},{passive:true});
function wijk(x,y,t,ver=130){if(!TIK)return [0,0,0];const d=t-TIK.t;if(d>5||d<0)return [0,0,0];const dx=x-TIK.x,dy=y-TIK.y,r=Math.hypot(dx,dy)||1,s=Math.exp(-((r/ver)**2))*(1-Math.exp(-d*7))*Math.exp(-d*1.15);return [dx/r*s*74,dy/r*s*62-s*16,s]}
// Een troep in linie. grutto: V; flamingo: golvend lint; pelikaan: om de beurt een paar slagen, dan zweven.
const AARD={grutto:{gang:1.15,slag:13.5,stap:1.62},flamingo:{gang:.95,slag:9.5,stap:1.75},pelikaan:{gang:.8,slag:6.2,stap:2.05}};
function troep(c,w,h,t,g,n,zaad,alfa,soort='grutto',pauze=5){const A=AARD[soort],v=g*A.gang+10,lint=soort!=='grutto',lang=lint?n*g*A.stap:n*g*.95,duur=(w+lang+g*2)/v,k=Math.floor(t/(duur+pauze)),p=t-k*(duur+pauze);if(p>duur)return;
 const kop=-g+p*v,y0=h*(.16+.5*toeval(k+zaad))-p/duur*h*.07;
 for(let i=0;i<n;i++){const rang=lint?i:Math.ceil(i/2),kant=lint?.16:i%2?1:-.72,x=kop-rang*g*A.stap-toeval(i+zaad)*g*.4+Math.sin(t*.31+i*2.1)*g*.16;if(x<-g*1.4||x>w+g*1.4)continue;
  const y=y0+kant*rang*g*.5+(lint?Math.sin(i*.55-t*.8)*g*.34:Math.sin(t*.43+i*1.3)*g*.12),[ux,uy,s]=wijk(x,y,t);let f=t*A.slag*(1+.05*Math.sin(i*5))+i*1.9,kr=.78+.2*Math.sin(t*.37+i);
  if(soort==='pelikaan'){const b=((t-i*.42)%7.5+7.5)%7.5;kr=zacht(0,.5,b)*(1-zacht(2.6,3.4,b));f=b*A.slag;kr=Math.max(kr,s)}
  c.globalAlpha=alfa;tekenVogel(c,x+ux,y+uy,g*(.93+toeval(i*3+zaad)*.14),f+s*3,Math.min(1,kr+s*.4),-.05+.03*Math.sin(t*.5+i)-s*.25,soort)}}
// Bonte strandlopers boven het wad: een wolk die rekt, vouwt en oplicht als ze samen draaien.
function strandlopers(c,w,h,t,alfa,n=190){const br=Math.min(w,720),mx=w*.5+Math.sin(t*.11)*w*.34+Math.sin(t*.27+1)*w*.08,my=h*.44+Math.sin(t*.17+2)*h*.17,rek=1+.55*Math.sin(t*.23),B=br*.185*rek,H=br*.1/Math.sqrt(rek),dr=.5*Math.sin(t*.19);
 const plaats=(i,t)=>{const a=toeval(i)*6.283,r=Math.sqrt(toeval(i+.37)),z=toeval(i+.71)*2-1;let u=Math.cos(a+t*.35)*r,v=Math.sin(a+t*.35)*r;u+=.34*Math.sin(v*2.6+t*.9)+.12*Math.sin(z*5+t*1.7);v+=.46*Math.sin(u*2.1-t*.75)+.2*Math.cos(z*4+t*1.1);const x=u*B,y=v*H+z*H*.3;return [mx+x*Math.cos(dr)-y*Math.sin(dr),my+x*Math.sin(dr)+y*Math.cos(dr),z]};
 for(let i=0;i<n;i++){const [x,y,z]=plaats(i,t),[x2,y2]=plaats(i,t+.06),[ux,uy]=wijk(x,y,t,120),licht=Math.sin((x-mx)/B*2.4+(y-my)/H*1.1-t*1.9),g=3.7+z,ri=Math.atan2(y2-y,x2-x+.35),sl=Math.sin(t*26+i*2.3)*g*.55;
  c.globalAlpha=alfa*(.42+.58*zacht(-.5,.8,licht))*(.75+.25*z);c.save();c.translate(x+ux,y+uy);c.rotate(ri);c.beginPath();c.moveTo(g*.95,0);c.lineTo(0,-g*.18);c.lineTo(-g*.35,-g*.35-sl);c.lineTo(-g*.12,g*.06);c.lineTo(-g*.9,g*.05);c.closePath();c.fill();c.restore()}}
// Een vale gier op een thermiekbel, schuin van onderen: brede vleugels in een vlakke V, gespreide vingers, korte staart.
const GIER=[[.2,0],[.17,.07],[.23,.2],[.26,.42],[.2,.62],[.23,.8],[.17,.79],[.17,.93],[.1,.86],[.08,1],[.02,.88],[-.03,.98],[-.06,.84],[-.12,.89],[-.13,.72],[-.2,.5],[-.23,.28],[-.16,.1],[-.33,.09],[-.36,0]];
function tekenGier(c,x,y,g,koers,hel){const K=Math.cos(koers),S=Math.sin(koers),P=(f,z)=>{const op=.24*Math.abs(z)**1.4+z*hel,q=f*.86;return [(q*K-z*S)*g,((q*S+z*K)*.5-op*.86)*g]};c.save();c.translate(x,y);c.beginPath();
 GIER.forEach(([f,z],i)=>{const p=P(f,z);i?c.lineTo(...p):c.moveTo(...p)});for(let i=GIER.length-2;i>0;i--)c.lineTo(...P(GIER[i][0],-GIER[i][1]));c.closePath();c.fill();c.beginPath();c.ellipse(...P(.235,0),g*.065,g*.055,0,0,7);c.fill();c.restore()}
function gieren(c,w,h,t,alfa,g=24,n=5){const T=52,O=33;
 for(let i=0;i<n;i++){const tt=t+18-i*2.7,k=Math.floor(tt/T),p0=tt-k*T,ri=toeval(k)>.5?1:-1,R=(Math.min(w,620)*.13)*(1+.45*toeval(i+k*7)),cx=w*(.3+.4*toeval(k*3+1));
  const pl=p=>{const q=p<O?p:O+(1-Math.exp(-(p-O)*.7))/.7,a=q*.46+i*1.35,weg=Math.max(0,p-O);return [cx-w*1.1*Math.exp(-p/2.6)*ri+Math.cos(a)*R*ri+ri*weg*weg*2.6+Math.sin(p*.1)*w*.05,Math.sin(a)*R,h*(.72-.36*zacht(0,O+4,p))+weg*weg*.28+i*5]};
  const [X,Z,Y]=pl(p0),[X2,Z2]=pl(p0+.08),x=X,y=Y+Z*.46;if(x<-60||x>w+60)continue;const [ux,uy,s]=wijk(x,y,t);c.globalAlpha=alfa*zacht(0,2,p0);tekenGier(c,x+ux,y+uy,g*(.86+.24*toeval(i+3)),Math.atan2(Z2-Z,X2-X),(p0<O+2?.42:.42*Math.exp(-(p0-O-2)))*ri+s*.3)}}
// wat er per streek vliegt; in een les kleiner en stiller
const LUCHT={n(c,w,h,t,q){if(q)troep(c,w,h*.8,t+9,30,7,1,.12);else{strandlopers(c,w,h,t,.5,w>700?380:260);troep(c,w,h*.7,t+4,w>700?40:30,7,1,.13,'grutto',14)}},
 e(c,w,h,t,q){gieren(c,w,h,t,q?.13:.2,w>700?34:q?20:25,q?3:5)},
 m(c,w,h,t,q){troep(c,w,h,t+13,w>700?42:q?26:33,q?6:9,4,q?.13:.19,'flamingo',6);if(!q)troep(c,w,h*.7,t+40,15,8,8,.11,'flamingo',9)},
 s(c,w,h,t,q){troep(c,w,h,t+13,w>700?46:q?28:37,q?4:6,6,q?.13:.19,'pelikaan',6);if(!q)troep(c,w,h*.7,t+50,17,7,3,.11,'pelikaan',9)}};
// een goed antwoord: een groepje vliegt op uit het gras
function opvlucht(c,w,h,d,soort){if(d<0||d>3.4)return;for(let i=0;i<6;i++){const p=d-i*.09;if(p<0)continue;const g=23+toeval(i+5)*9,x=w*(.02+.1*i)+p*(70+30*p)+Math.sin(i*4)*8,y=h*.8-p*(150+26*toeval(i))-14*i%31;c.globalAlpha=.24*zacht(0,.25,p)*(1-zacht(2.2,3.2,p));tekenVogel(c,x,y,g,p*19+i,1,-.5*Math.exp(-p*.7)-.08,soort)}}
function maat(e){const w=e.clientWidth,h=e.clientHeight,d=Math.min(2,devicePixelRatio||1),c=e.getContext('2d');if(e.width!==Math.round(w*d)||e.height!==Math.round(h*d)){e.width=Math.round(w*d);e.height=Math.round(h*d)}c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);if(!e.kl||performance.now()-e.kl[1]>900)e.kl=[getComputedStyle(e).color,performance.now()];c.fillStyle=e.kl[0];return [c,w,h]}
let STREEK={nu:'',t:0},vorigY=0,waai=0;
function vlieg(nu){const t=nu/1000,q=$('#laag .zwerm'),e=q||($('.vel.groots')?null:$('#lucht .zwerm'));
 if(e&&!rustig()){const [c,w,h]=maat(e);if(w){e.t0??=t;if(e.classList.contains('feest')){troep(c,w,h*.62,t-e.t0+(w<500?0:3),44,11,3,.34);troep(c,w,h,t-e.t0+4,20,9,8,.2)}else{
  const s=LUCHT[document.body.dataset.th]?document.body.dataset.th:'n';if(STREEK.nu!==s)STREEK={was:STREEK.nu,nu:s,t};const d=t-STREEK.t,wis=STREEK.was&&d<.6;
  const y=scrollY;waai+=((y-vorigY)*.9-waai)*.12;vorigY=y;c.save();c.translate(0,-Math.max(-40,Math.min(40,waai)));e.style.opacity=wis?1-d/.6:Math.min(1,STREEK.was?(d-.6)/1.2:1);LUCHT[wis?STREEK.was:s](c,w,h,t,!!q);c.restore();
  if(q)opvlucht(c,w,h,t-OPVLUCHT,{m:'flamingo',s:'pelikaan'}[s]||'grutto')}}}
 for(const v of $$('.vogeltje')){v.t0??=t;const [c,w,h]=maat(v),a=t-v.t0,stil=rustig(),rem=Math.min(1,Math.max(0,(a-1)/.7)),slag=1-rem*(1-Math.max(0,Math.sin(a*.8-2))**3*.7);tekenVogel(c,w*.46,h*.56,w*.72,stil?1.3:a*17-rem*a*4,stil?1:.2+.8*slag,-.06)}
 if(!document.hidden)requestAnimationFrame(vlieg);else document.addEventListener('visibilitychange',()=>requestAnimationFrame(vlieg),{once:true})}
const rustig=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
// blokken onder de vouw komen op als je er bij bent
let KIJK;function verschijn(doos,wortel=null){KIJK?.disconnect();if(rustig()||!self.IntersectionObserver)return;KIJK=new IntersectionObserver(l=>{for(const e of l)if(e.isIntersecting){e.target.classList.remove('wacht');KIJK.unobserve(e.target)}},{root:wortel,rootMargin:'0px 0px -4% 0px'});
 const h=innerHeight;for(const e of $$('.blok,.kern,.tegels button,.stopkop,.langs,.uitjes li,.rol,.feitrol li,.spiek>li,.rijen>li',doos)){if(e.getBoundingClientRect().top>h){e.classList.add('wacht');KIJK.observe(e)}}}
// een nieuwe vogel vliegt naar je levenslijst
function vliegNaar(w){const b=$(`[data-a=vink][data-w="${w}"]`),im=b?.closest('li')?.querySelector('img')||$('.galerij img'),doel=$('#nav [data-w=lijst]');if(!im||!doel||rustig()||!im.animate)return;const a=im.getBoundingClientRect(),z=doel.getBoundingClientRect(),k=im.cloneNode(),g=Math.min(a.width,130);
 k.className='vliegt';k.style.cssText=`left:${a.left+a.width/2-g/2}px;top:${Math.max(60,a.top+a.height/2-g/2)}px;width:${g}px;height:${g}px`;document.body.append(k);const dx=z.left+z.width/2-(a.left+a.width/2),dy=z.top+z.height/2-parseFloat(k.style.top)-g/2;
 k.animate([{transform:'none',opacity:1},{transform:`translate(${dx*.12}px,${dy*.12-26}px) scale(.94)`,opacity:1,offset:.3},{transform:`translate(${dx}px,${dy}px) scale(.16)`,opacity:0}],{duration:620,easing:'cubic-bezier(.5,0,.2,1)'}).onfinish=()=>{k.remove();doel.classList.remove('plop');void doel.offsetWidth;doel.classList.add('plop')}}
// getallen tellen op
function telOp(){if(rustig())return;for(const e of $$('[data-tel]')){const n=+e.dataset.tel,na=e.dataset.na||'',t0=performance.now()+300;e.textContent='0'+na;const stap=t=>{if(!e.isConnected)return;const p=Math.min(1,Math.max(0,(t-t0)/800));e.textContent=Math.round(n*(1-(1-p)**3))+na;if(p<1)requestAnimationFrame(stap)};requestAnimationFrame(stap)}}
// de titel blijft staan als de grote kop wegschuift
function kopbalk(){const k=$('#kopje'),t=$('.top:not(.veld) h1');k.classList.toggle('aan',!!t&&t.getBoundingClientRect().bottom<parseFloat(getComputedStyle(k).paddingTop)+16);if(t){const x=t.textContent.trim();if(k.textContent!==x)k.textContent=x}const st=$('.hier'),d=st?.closest('section,.route')?.querySelectorAll('.deel');if(st&&d){const y=st.getBoundingClientRect();st.classList.toggle('weg',[...d].some(e=>{const r=e.getBoundingClientRect();return r.top<y.bottom&&r.bottom>y.top-2}))}}
const thema=t=>{if(document.body.dataset.th!==t)document.body.dataset.th=t};
function luchtje(){if(Q)return thema(Q.th||'n');if(tab==='lijst')return thema('l');if(tab!=='leren')return thema(D.nu?.land||D.land);const m=innerHeight*.45,e=$$('.route').findLast(x=>x.getBoundingClientRect().top<m);thema(e?.dataset.r||'n')}
let luchtW;addEventListener('scroll',()=>{luchtW||=requestAnimationFrame(()=>{luchtW=0;if(!Q)luchtje();kopbalk();const y=Math.min(1,scrollY/(document.documentElement.scrollHeight-innerHeight||1)).toFixed(3);for(const g of $$('.land .l0,.land .l1'))g.style.setProperty('--sy',y)})},{passive:true});
// Het eerste beeld klopt op elk scherm: de foto geeft ruimte tot het belangrijkste er helemaal op staat.
const plek=(e,w)=>{let y=0;for(;e&&e!==w;e=e.offsetParent)y+=e.offsetTop;return y},knel=(n,a,b)=>Math.round(Math.min(b,Math.max(a,n)));
function pas(){const n=$('#nav'),grens=innerHeight-(n.offsetHeight+(parseFloat(getComputedStyle(n).bottom)||0))-14,q=$('.quiz:not(.einde)'),g=$('.vel.groots .galerij');
 if(q){const d=$('.qin',q),im=$('.toonstuk img',d);if(!im||q.dataset.na)return;im.style.height='';const over=d.scrollHeight-d.clientHeight;if(over>0)im.style.height=knel(im.offsetHeight-over-4,120,900)+'px';return}
 if(g){const v=$('.vel.groots'),k=$('.kern',v);g.style.removeProperty('--foto');if(k){const b=$('button',g).offsetWidth,rest=v.clientHeight-plek(k,v)-k.offsetHeight;g.style.setProperty('--foto',knel(b+(rest<10?rest-10:rest>13&&rest<82?rest-82:0),200,Math.min(g.clientWidth,620))+'px')}return}
 if(tab==='spotten'){const o=$('.opstap>img'),h=$('.opstap~.hulp');if(o&&h&&innerWidth<760){o.style.height=o.style.width='';const w=o.offsetWidth,y=knel(o.offsetHeight+grens-plek(h)-h.offsetHeight,150,w);o.style.height=y+'px';if(y<w/1.5)o.style.width=Math.round(y*1.5)+'px'}}
 if(tab==='lijst'){const im=$('.leeg img'),h=$('.leeg~.kn');if(im&&h){im.style.width=im.style.height='';const over=plek(h)+h.offsetHeight-grens;if(over>0)im.style.width=im.style.height=knel(im.offsetHeight-over,84,190)+'px'}}
 if(tab==='leren'){const r=document.documentElement;r.style.removeProperty('--gat');r.style.removeProperty('--op');const l=$$('.slang')[0]?.children;if(!l)return;const ond=e=>{const m=e.querySelector('small');return plek(m)+m.offsetHeight},ruim=i=>grens+6-ond(l[i])+i*12+22;let k=0;while(l[k+1]&&ruim(k+1)>=0)k++;
  const over=grens+6-ond(l[k]);if(over>=0)r.style.setProperty('--gat',16+knel(over/Math.max(k,1),0,66)+'px');else{const g=k?Math.min(12,Math.ceil(-over/k)):0;r.style.setProperty('--gat',16-g+'px');r.style.setProperty('--op',Math.max(0,-over-g*k)+'px')}}}
addEventListener('resize',()=>requestAnimationFrame(pas));
function toon(omhoog){document.body.dataset.tab=tab;nav();({leren,spotten,lijst:levenslijst,welke})[tab]();pas();laadEigen();if(omhoog){const a=$('#app');a.classList.remove('nieuw');void a.offsetWidth;a.classList.add('nieuw')}else $('#app').classList.remove('nieuw');luchtje();if(omhoog){scrollTo(0,0);verschijn($('#app'))}kopbalk()}
function toast(t,actie){clearTimeout(toastT);$('#toast').innerHTML=`<div><span>${t}</span>${actie?`<button data-a="${actie[1]}" data-w="${esc(actie[2])}">${actie[0]}</button>`:''}</div>`;toastT=setTimeout(()=>$('#toast').innerHTML='',actie?4500:3500)}

/* ---------- vragen maken ---------- */
const stam=v=>v.nl.toLowerCase().split(' ').map(w=>w.slice(0,5)).concat(v.id.slice(0,5));
const verklapt=(t,v)=>stam(v).some(s=>s.length>3&&!['afrik','europ','grote','bonte','roze','zwart'].includes(s)&&t.toLowerCase().includes(s));
function afleiders(v,n=3){const l=[BIJ[v.v]],rest=schud(VOGELS.filter(x=>x!==v&&x!==BIJ[v.v]));
 rest.sort((a,b)=>lijkt(b,v)-lijkt(a,v));return schud(l.concat(rest.slice(0,n+2).sort(()=>Math.random()-.5).slice(0,n-1)))}
const lijkt=(a,b)=>(a.p.t===b.p.t?2:0)+(a.r===b.r?1:0)+(a.b===b.b?1:0)+(Math.abs(a.cm-b.cm)<12?1:0);
function maakVraag(v,soort){
 const s=['plaat','naam','flits','latijn','dichtbij','duel'];if(v.snd)s.push('geluid','geluid','geluid');else if(!verklapt(v.s,v))s.push('geluid');if(v.ft.some(f=>!verklapt(f,v)))s.push('feit');if(v.pf&&heeft(v,'v'))s.push('vrouw','vrouw');if(heeft(v,'j'))s.push('jong','jong');
 const t=soort||s[Math.random()*s.length|0];if(t==='duel'){const q=vraagDuel(v),w=BIJ[v.v];q.sp=v.id;if(!(heeft(v,q.k)&&heeft(w,q.k)))q.k='m';return q}const o=schud([v,...afleiders(v)]).map(x=>x.id);
 return {t,sp:v.id,o,f:t==='feit'?v.ft.find(f=>!verklapt(f,v)):''}}


/* ---------- spotten ---------- */
// Een uitstapje (D.nu) loopt tot je op Klaar tikt. Elke soort staat er een keer in, met een aantal.
const GEB=Object.entries(WAAR);
const chips=(l,nu,a)=>`<div class="chips">${l.map(([k,n])=>`<button data-a="${a}" data-w="${k}" aria-pressed="${k===nu}">${n}</button>`).join('')}</div>`;
const tijd=t=>new Date(t).toLocaleTimeString('nl-NL',{hour:'2-digit',minute:'2-digit'}),datum=t=>new Date(t).toLocaleDateString('nl-NL',{day:'numeric',month:'long',year:'numeric'});
const kz=z=>({vrouw:'v',juveniel:'j',kuiken:'k'}[z.kl]||'m');
const letter=n=>`<span class="letter" aria-hidden="true">${esc((n||'?')[0].toUpperCase())}</span>`;
const plaatje=z=>{const v=BIJ[z.sp];return v?`<span class="pl" ${z.ft&&eigenWaarn(z.sp)===z?`data-eigen="${z.sp}"`:''}>${beeld(v,heeft(v,kz(z))?kz(z):'m',1)}</span>`:letter(z.eigen)};
const inUitje=u=>D.z.filter(z=>z.u===u.id).sort((a,b)=>b.t-a.t);
const sleutel=z=>z.sp||'eigen:'+z.eigen.toLowerCase();
const ooit=z=>D.z.some(x=>x!==z&&sleutel(x)===sleutel(z)&&x.t<=z.t);
const duur=ms=>{const m=Math.max(0,Math.round(ms/6e4));return m<60?`${m} min`:`${Math.floor(m/60)} uur${m%60?` ${m%60} min`:''}`};
const kansrijk=()=>NU[D.land][new Date().getMonth()].map(i=>BIJ[i]);
const LAND_='<svg class="horizon" viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 52C60 30 110 34 170 50S310 66 400 26V90H0z"/></svg>';
function spotten(){if(D.nu&&Date.now()-D.nu.t>432e5){const l=inUitje(D.nu);klaarUit(l[0]?.t||D.nu.t)}
 if(!D.nu)return uit(`<header class="top"><h1>Spotten</h1>${LAND_}</header><div class="wrap"><section class="opstap" style="--f:url(${src(BIJ.steltkluut,'m',1)})">${beeld(BIJ.steltkluut)}<div><p>Zet onderweg vogels op je levenslijst, zoek ze op of laat je helpen.</p><button class="kn" data-a="opstap">Ik ga vogelspotten</button></div></section>
 <button class="hulp" data-a="tab" data-w="welke">${IC.zoek}<span><b>Welke vogel is dit?</b><small>Een paar vragen, en je weet het</small></span>${IC.pijl}</button>
 <h2 class="kop">Nu te zien</h2><p class="tel">${MND[new Date().getMonth()][0].toUpperCase()+MND[new Date().getMonth()].slice(1)}, ${WAAR[D.land]}</p><div class="rol">${kansrijk().slice(0,8).map(v=>`<button data-a="soort" data-w="${v.id}">${beeld(v,'m',1)}<b>${v.nl}</b><small>${gezien(v.id)?'Gezien':'Nog niet gezien'}</small></button>`).join('')}</div>
 ${D.uit.length?`<h2 class="kop">Eerder op pad</h2><ul class="uitjes">${[...D.uit].reverse().slice(0,30).map(u=>{const l=inUitje(u);return `<li><button data-a="uitje" data-w="${u.id}"><span class="stapel">${l.slice(0,3).map(plaatje).join('')||letter('–')}</span><span><b>${esc(u.pl||WAAR[u.land]||'Onderweg')}</b><small>${datum(u.t)}, ${mv(l.length,'soort','soorten')}</small></span>${IC.pijl}</button></li>`}).join('')}</ul>`:''}</div>`);
 const l=inUitje(D.nu);
 uit(`<header class="top veld"><div class="veldkop"><div><small id="duur">${duur(Date.now()-D.nu.t)} onderweg</small><h1>${mv(l.length,'soort','soorten')}</h1></div><button class="kn" data-a="uitklaar">Klaar</button></div>
 <label class="zoek">${IC.glas}<input id="zoek" type="search" placeholder="Wat zie je?" value="${esc(zoek)}" autocomplete="off" autocorrect="off" enterkeyhint="done" aria-label="Zoek een vogel"></label></header>
 <div class="wrap"><button class="hulp" data-a="tab" data-w="welke">${IC.zoek}<span><b>Geen idee wat het is?</b><small>Beantwoord een paar vragen</small></span>${IC.pijl}</button>
 <div id="gezienu">${gezienuHtml(l)}</div><div id="treffers"></div></div>`);treffers()}
const gezienuHtml=l=>l.length?`<div class="strook">${l.map(z=>`<button data-a="waarn" data-w="${z.id}">${plaatje(z)}${z.n>1?`<em>${z.n}×</em>`:''}<b>${esc(naamVan(z))}</b></button>`).join('')}</div>`:'';
/* zoeken: eerst de vogels uit de app, dan andere Nederlandse namen, dan wat je zelf typt */
function vind(q){q=q.trim().toLowerCase();const rang=n=>{n=n.toLowerCase();return n.startsWith(q)?0:n.split(/[ -]/).some(w=>w.startsWith(q))?1:2},op=(a,b)=>rang(a)-rang(b)||a.localeCompare(b,'nl');
 const eigen=[...new Set(D.z.filter(z=>z.eigen).map(z=>z.eigen))],a=VOGELS.filter(v=>(v.nl+' '+v.sci).toLowerCase().includes(q)).sort((x,y)=>op(x.nl,y.nl)),b=[...new Set([...eigen,...NAMEN])].filter(n=>n.toLowerCase().includes(q)).sort(op).slice(0,12);
 return {l:[...a.map(v=>[v,v.nl]),...b.map(n=>[null,n])].sort((x,y)=>op(x[1],y[1])),precies:[...a.map(v=>v.nl),...b].some(n=>n.toLowerCase()===q)}}
const rij=(v,n,knop)=>`<li>${v?`<button class="wie" data-a="soort" data-w="${v.id}">${beeld(v,'m',1)}<span><b>${v.nl}</b><small>${gezien(v.id)?'Staat op je levenslijst':'Nieuw voor jou'}</small></span></button>`:`<span class="wie">${letter(n)}<span><b>${esc(n)}</b><small>${D.z.some(z=>z.eigen?.toLowerCase()===n.toLowerCase())?'Staat op je levenslijst':'Nieuw voor jou'}</small></span></span>`}${knop}</li>`;
const plusKnop=(v,n)=>{const z=D.nu&&D.z.find(z=>z.u===D.nu.id&&(v?z.sp===v.id:z.eigen?.toLowerCase()===n.toLowerCase())),nm=esc(v?v.nl:n);return `<button class="vink ${z?'al':''}" data-a="${v?'vink':'vinkeigen'}" data-w="${v?v.id:nm}" aria-label="${z?`Nog een ${nm}, nu ${z.n||1}`:`${nm} gezien`}">${z?`<b>${z.n||1}</b>`:IC.plus}</button>`};
const zelf=(q,a)=>`<button class="kn licht breed" data-a="${a}" data-w="${esc(q.trim())}">"${esc(q.trim())}" toevoegen</button>`;
function treffers(){const el=$('#treffers');if(!el)return;const q=zoek.trim();$$('.veld~.wrap .hulp,#gezienu').forEach(e=>e.hidden=!!q);
 if(!q){el.innerHTML=`<h2 class="kop">Grote kans nu</h2><p class="tel">${MND[new Date().getMonth()][0].toUpperCase()+MND[new Date().getMonth()].slice(1)} in ${WAAR[D.land]}, uit de vogels in deze app.</p><ul class="rijen">${kansrijk().map(v=>rij(v,'',plusKnop(v))).join('')}</ul>`;return}
 const r=vind(q);el.innerHTML=`<ul class="rijen">${r.l.map(([v,n])=>rij(v,n,plusKnop(v,n))).join('')}</ul>${r.precies?'':zelf(q,'vinkeigen')}`}
function noteer(o){if(o.t===0)PIEP.goed(1);const z={id:'z'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),t:Date.now(),n:1,pl:'',no:'',kl:'',...(D.nu?{u:D.nu.id}:{}),...o};if(!z.t)delete z.u;const nieuw=!D.z.some(x=>sleutel(x)===sleutel(z));D.z.push(z);if(z.t){dagpunt();if(D.gps)gps(z.id,true)}bewaar();return [z,nieuw]}
function zet(o){const k=sleutel(o),al=D.nu&&D.z.find(z=>z.u===D.nu.id&&sleutel(z)===k);
 if(al){al.n=(al.n||1)+1;bewaar();toast(`${mv(al.n,'','').trim()}× ${esc(naamVan(al))}`,['Aanpassen','waarn',al.id])}
 else{const [z,nieuw]=noteer(o);PIEP[nieuw?'nieuw':'vlucht']();toast(nieuw?`<b>Nieuw!</b> ${esc(naamVan(z))}, nummer ${soortenGezien()} op je levenslijst.`:`${esc(naamVan(z))} staat erbij.`,['Aanpassen','waarn',z.id])}
 if(tab==='spotten'&&!blad){const y=scrollY,had=!!zoek;zoek='';spotten();nav();if(!had)scrollTo(0,y)}else if(tab==='lijst'&&!blad)toon()}
function opstap(){D.nu={id:'u'+Date.now().toString(36),t:Date.now(),land:D.land,pl:''};bewaar();zoek='';dicht();tab='spotten';toon(true)}
function opstapBlad(){blad={t:'opstap'};vel(`<div class="v-kop"><h2>Waar ga je heen?</h2><p>Dan zetten we de kansrijke vogels vast klaar.</p></div><div class="keus landen">${GEB.map(([k,n])=>`<button data-a="land" data-w="${k}" aria-pressed="${D.land===k}">${beeld(BIJ[GEZICHT[k]],'m',1)}<span>${n}</span></button>`).join('')}</div><button class="kn breed" data-a="opstapnu">Start</button>`,'Waar ga je heen?','klein')}
function klaarUit(e=Date.now()){const u=D.nu;if(!u)return;D.nu=null;if(inUitje(u).length)D.uit.push({...u,e});ant={};vraagNu=null;zoek='';bewaar();return u}
function uitje(id,vers){const u=D.uit.find(x=>x.id===id);if(!u)return dicht();const l=inUitje(u),nw=l.filter(z=>!ooit(z));blad={t:'uitje',id};
 vel(`${vers?`<div class="uitkop">${beeld(BIJ[(nw.find(z=>z.sp)||l.find(z=>z.sp)||{sp:'grutto'}).sp],'m',1)}<h2>Mooie dag</h2><p>${mv(l.length,'soort','soorten')} in ${duur(u.e-u.t)}${nw.length?`, waarvan <b>${nw.length} nieuw</b>`:''}.</p></div>`:`<div class="v-kop"><h2>${esc(u.pl||WAAR[u.land])}</h2><p>${datum(u.t)}, ${duur(u.e-u.t)}</p></div>`}
 <div class="velden"><label for="u-pl">Waar was je?<input id="u-pl" data-uitpl="${u.id}" value="${esc(u.pl)}" placeholder="Bijvoorbeeld Lauwersmeer" autocomplete="off"></label></div>
 <ul class="rijen">${l.map(z=>`<li><button class="wie" data-a="waarn" data-w="${z.id}">${plaatje(z)}<span><b>${esc(naamVan(z))}</b><small>${tijd(z.t)}${z.n>1?`, ${z.n} stuks`:''}${nw.includes(z)?', nieuw':''}</small></span>${IC.pijl}</button></li>`).join('')}</ul><div class="acties plak"><button class="kn" data-a="sluit">Klaar</button></div>`,'Uitstapje')}
function gps(id,stil){if(!navigator.geolocation)return stil||toast('Je telefoon geeft hier geen locatie door.');
 navigator.geolocation.getCurrentPosition(p=>{const z=D.z.find(x=>x.id===id);if(!z)return;z.lat=+p.coords.latitude.toFixed(5);z.lon=+p.coords.longitude.toFixed(5);D.gps=true;bewaar();const e=$('#gpsvak');if(e&&blad?.id===id)e.innerHTML=gpsHtml(z)},()=>{if(!stil)toast('Geen locatie. Geef toestemming in Instellingen of probeer het buiten opnieuw.')},{enableHighAccuracy:true,timeout:12000,maximumAge:60000})}
const gpsHtml=z=>z.lat!=null?`<a href="https://maps.apple.com/?q=${encodeURIComponent(naamVan(z))}&ll=${z.lat},${z.lon}" target="_blank" rel="noopener">${IC.pin} Bekijk op de kaart</a><button data-a="gpsweg" data-w="${z.id}">Wis plek</button>`:`<button data-a="gps" data-w="${z.id}">${IC.pin} Bewaar mijn locatie</button>`;

/* ---------- levenslijst ---------- */
function perSoort(){const m=new Map();for(const z of D.z){const k=sleutel(z),e=m.get(k)||{z,eerst:0,laatst:0,n:0};e.n++;if(z.t){e.eerst=e.eerst?Math.min(e.eerst,z.t):z.t;if(z.t>e.laatst){e.laatst=z.t;e.z=z}}m.set(k,e)}return [...m.values()].sort((a,b)=>b.eerst-a.eerst||naamVan(a.z).localeCompare(naamVan(b.z),'nl'))}
function levenslijst(){const l=perSoort(),open=VOGELS.filter(v=>!gezien(v.id));
 uit(`<header class="top lijstkop"><h1><em>${l.length}</em> ${l.length===1?'soort':'soorten'} gezien</h1><div class="tweeluik" role="group" aria-label="Toon">${[['gezien','Gezien'],['open',`Nog te zien (${open.length})`]].map(([k,n])=>`<button data-a="lijstf" data-w="${k}" aria-pressed="${lijstF===k}">${n}</button>`).join('')}</div>${LAND_}</header><div class="wrap">
 ${lijstF==='open'?`<p class="tel">Tik op een vogel voor informatie. Heb je hem al eens gezien? Tik op het plusje.</p><ul class="rijen">${open.map(v=>`<li><button class="wie" data-a="soort" data-w="${v.id}">${beeld(v,'m',1)}<span><b>${v.nl}</b><small>${geleerd(v.id)?'Geleerd':[...v.w].map(x=>WAAR[x]).join(', ')}</small></span></button><button class="vink" data-a="ooit" data-w="${v.id}" aria-label="${v.nl} al eerder gezien">${IC.plus}</button></li>`).join('')}</ul>`
 :`${l.length?`<ul class="ringen" aria-label="Gezien per stop">${STOPS.map(x=>{const a=VOGELS.filter(v=>v.r===x.r),n=a.filter(v=>gezien(v.id)).length;return `<li class="th-${x.r}"><span style="--p:${n/a.length}"><b>${n}</b></span>${x.naam}<small>van ${a.length}</small></li>`}).join('')}</ul><h2 class="kop">Jouw soorten</h2><div class="tegels">${l.map(({z,eerst},i)=>`<button data-a="${z.sp?'soort':'waarn'}" data-w="${z.sp||z.id}"><span ${z.sp?`data-eigen="${z.sp}"`:''}>${z.sp?beeld(BIJ[z.sp],'m',1):letter(z.eigen)}</span><b>${esc(naamVan(z))}</b><small>${eerst?datum(eerst):'Eerder gezien'}</small></button>`).join('')}</div>`:`<div class="leeg">${beeld(BIJ.kievit,'m',1)}<h2>Je lijst begint hier</h2><p>Ga op pad, of zet er vogels op die je al eens hebt gezien.</p><button class="kn" data-a="tab" data-w="spotten">Ik ga vogelspotten</button></div>`}<button class="kn licht breed" data-a="erbij">${IC.plus} Eerder geziene vogel toevoegen</button>`}</div>`)}
function erbij(){blad={t:'erbij'};zoek='';vel(`<div class="v-kop"><h2>Eerder gezien</h2><p>Tik aan welke vogels je al kent uit het veld.</p></div><label class="zoek">${IC.glas}<input id="zoek" type="search" placeholder="Zoek een vogel" autocomplete="off" autocorrect="off" aria-label="Zoek een vogel"></label><div id="erbijl"></div><div class="acties plak"><button class="kn" data-a="sluit">Klaar</button></div>`,'Eerder gezien');erbijLijst()}
function erbijLijst(){const q=zoek.trim(),r=q?vind(q):{l:[...VOGELS.map(v=>[v,v.nl]),...NAMEN.map(n=>[null,n])].sort((a,b)=>a[1].localeCompare(b[1],'nl')),precies:1},op=new Set(D.z.map(z=>naamVan(z).toLowerCase())),k=(v,n)=>{const nm=v?v.nl:n,al=op.has(nm.toLowerCase());return `<button class="vink ${al?'al':''}" data-a="${v?'ooit':'ooiteigen'}" data-w="${v?v.id:esc(n)}" ${al?'disabled':''} aria-label="${esc(nm)}${al?', staat op je lijst':' toevoegen'}">${al?IC.v:IC.plus}</button>`};
 $('#erbijl').innerHTML=`<ul class="rijen">${r.l.map(([v,n])=>rij(v,n,k(v,n))).join('')}</ul>${r.precies?'':zelf(q,'ooiteigen')}`}

/* ---------- bladen ---------- */
function vel(h,label,kl=''){document.body.classList.add('vast');const was=$('.vel');$('#laag').innerHTML=`<div class="achter" data-a="sluit"></div><div class="vel ${kl} ${was?'':'in'}" role="dialog" aria-modal="true" aria-label="${esc(label)}" tabindex="-1"><button class="rond dicht-k" data-a="sluit" aria-label="Sluiten">${IC.x}</button><div class="velbalk" aria-hidden="true"><b>${esc(label)}</b></div>${h}</div>`;const e=$('.vel');e.focus({preventScroll:true});
 pas();const kop=$('.gal-k,.soortnaam,.v-kop+*',e),balk=$('.velbalk',e),kijk=()=>{const b=balk.getBoundingClientRect().top;balk.classList.toggle('aan',!!kop&&e.scrollTop>8&&kop.getBoundingClientRect().top<b+62)};e.addEventListener('scroll',kijk,{passive:true});if(!was)verschijn(e,e)}
const KL=[['m','Man'],['v','Vrouw'],['j','Juveniel'],['k','Kuiken']],KLN={m:'',v:'vrouw',j:'juveniel',k:'kuiken'};
const HAB={weide:'Weiland',moeras:'Moeras en riet',kust:'Kust en wad',akker:'Akkers',heide:'Heide',stad:'Stad en dorp',water:'Open water',droog:'Droog, steppe of savanne',rivier:'Rivieroever',bos:'Bos en bomen',berg:'Berg en rots'};
const kleedKeus=(v,k)=>`<div class="kleden" role="group" aria-label="Kleed">${KL.map(([c,n])=>`<button data-a="kleed" data-w="${c}" aria-pressed="${c===k}">${c==='m'&&!heeft(v,'v')&&!v.pf?'Volwassen':n}</button>`).join('')}</div>${tekstVan(v,k)?`<div class="kleedtip">${heeft(v,k)?beeld(v,k,1):''}<p>${tekstVan(v,k)}</p></div>`:''}`;
const hoorHtml=v=>v.snd?`<button class="hoor speler" data-a="hoor" data-w="${v.id}"><i>${IC.speel}</i><span>Beluister</span>${golfje}</button><a class="credit" href="${esc(v.snd.p)}" target="_blank" rel="noopener">Opname: ${esc(v.snd.a)}, ${esc(v.snd.l)}</a>`:`<a href="https://xeno-canto.org/explore?query=${encodeURIComponent(v.sci)}" target="_blank" rel="noopener">Beluister op xeno-canto</a>`;
function waarn(id){const z=D.z.find(x=>x.id===id);if(!z)return dicht();const v=BIJ[z.sp],k=kz(z),terug=blad?.t==='uitje'?blad.id:blad?.terug;blad={t:'waarn',id,k,sp:z.sp,terug};
 const lt=t=>{const d=new Date(t);return dagStr(d)+'T'+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
 vel(`<div class="v-kop"><h2>${esc(naamVan(z))}</h2>${v?`<p class="lat">${v.sci}</p>`:''}</div><div id="fotovak">${v?`<div class="toonstuk">${beeld(v,heeft(v,k)?k:'m')}</div>`:''}</div>
 <label class="kn licht fotokn" for="w-foto">${IC.foto} <span>${z.ft?'Andere foto kiezen':'Eigen foto toevoegen'}</span><input id="w-foto" type="file" accept="image/*"></label>
 ${z.t?`<div class="aantal"><b>Aantal</b><button class="rond" data-a="aantal" data-w="-1" aria-label="Een minder">${IC.min}</button><output id="aantal">${z.n||1}</output><button class="rond" data-a="aantal" data-w="1" aria-label="Een meer">${IC.plus}</button></div>`:''}
 ${v?`<div id="kl">${kleedKeus(v,k)}</div>`:''}
 <div class="velden"><label for="w-t">Wanneer<input id="w-t" data-veld="t" type="datetime-local" value="${z.t?lt(z.t):''}"></label><label for="w-pl">Plek<input id="w-pl" data-veld="pl" value="${esc(z.pl)}" placeholder="Bijvoorbeeld Lauwersmeer" autocomplete="off"></label><div class="gps" id="gpsvak">${gpsHtml(z)}</div>
 <label for="w-no">Notitie<textarea id="w-no" data-veld="no" rows="2" placeholder="Wat deed hij?">${esc(z.no)}</textarea></label></div><button class="wis" data-a="wisz" data-w="${id}">${IC.weg} Verwijderen</button>
 <div class="acties plak"><button class="kn" data-a="${terug?'uitje':'sluit'}" data-w="${terug||''}">Klaar</button>${v?`<button class="kn licht" data-a="soort" data-w="${v.id}">Alles over deze vogel</button>`:''}</div>`,naamVan(z));
 if(z.ft)FOTO.haal(id).then(b=>{const e=$('#fotovak');if(b&&e&&blad?.id===id){const u=URL.createObjectURL(b),i=new Image();i.src=u;i.alt='Jouw foto';i.onload=()=>URL.revokeObjectURL(u);e.replaceChildren(i)}}).catch(()=>{});laadEigen()}
async function fotoErin(id,file){try{const im=await createImageBitmap(file).catch(()=>new Promise((ok,nee)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=nee;i.src=URL.createObjectURL(file)}));const s=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));await FOTO.zet(id,b);const z=D.z.find(x=>x.id===id);if(z){z.ft=Date.now();bewaar();await laadEigen();waarn(id)}}catch(e){toast('Deze foto kon niet worden bewaard.')}}

function dicht(){if(kijkDicht())return;Q=null;blad=null;stop();clearTimeout(flitsT);$('#laag').innerHTML='';document.body.classList.remove('vast');toon()}
const b64=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});
async function exporteer(){const fotos={};for(const z of D.z.filter(z=>z.ft)){try{const b=await FOTO.haal(z.id);if(b)fotos[z.id]=await b64(b)}catch(e){}}
 const f=new File([JSON.stringify({app:'trek',d:D,fotos})],`trek-${dagStr()}.json`,{type:'application/json'});
 if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)}
const DATUM=/^\d{4}-\d\d-\d\d$/;
async function importeer(f){try{const j=JSON.parse(await f.text()),d=j.d;if(j.app!=='trek'||!Array.isArray(d?.z)||typeof d.l!=='object')throw 0;
 const heb=new Set(D.z.map(z=>z.id)),ok=d.z.filter(z=>z&&/^z[a-z0-9]+$/.test(z.id)&&(BIJ[z.sp]||z.eigen)&&!heb.has(z.id)).map(z=>({id:z.id,t:+z.t||0,n:Math.max(1,Math.min(9999,+z.n||1)),...(BIJ[z.sp]?{sp:z.sp}:{eigen:String(z.eigen)}),...(/^u[a-z0-9]+$/.test(z.u)?{u:z.u}:{}),pl:String(z.pl||''),no:String(z.no||''),kl:String(z.kl||''),ft:z.ft?+z.ft||1:0,...(Number.isFinite(z.lat)&&Number.isFinite(z.lon)?{lat:z.lat,lon:z.lon}:{})}));
 D.z.push(...ok);
 for(const u of d.uit||[])if(/^u[a-z0-9]+$/.test(u?.id)&&!D.uit.some(x=>x.id===u.id))D.uit.push({id:u.id,t:+u.t||0,e:+u.e||+u.t||0,land:WAAR[u.land]?u.land:'n',pl:String(u.pl||'')});D.uit.sort((a,b)=>a.t-b.t);
 for(const [id,l] of Object.entries(d.l))if(BIJ[id]&&(+l.n||0)>niv(id))D.l[id]={n:Math.min(5,+l.n),d:+l.d||0};
 for(const [k,n] of Object.entries(d.dag||{}))if(DATUM.test(k))D.dag[k]=Math.max(D.dag[k]||0,+n||0);
 for(const [k,n] of Object.entries(d.pad||{}))if(PAD.some(x=>x.id===k))D.pad[k]=Math.max(D.pad[k]||0,Math.min(3,+n||0));
 for(const k in d.rust||{})if(DATUM.test(k))D.rust[k]=1;
 if(d.str&&DATUM.test(d.str.last)&&(!D.str.last||d.str.last>D.str.last||(d.str.last===D.str.last&&+d.str.n>D.str.n)))D.str={n:+d.str.n||0,last:d.str.last,best:Math.max(+d.str.best||0,D.str.best),vrij:Math.min(2,+d.str.vrij||0)};else streakStart();
 for(const z of ok)if(z.ft&&/^data:image\/jpeg;base64,/.test(j.fotos?.[z.id]||''))await FOTO.zet(z.id,await (await fetch(j.fotos[z.id])).blob()).catch(()=>{});
 bewaar();dicht();toast(`Teruggezet: ${mv(ok.length,'nieuwe waarneming','nieuwe waarnemingen')}.`)}catch(e){toast('Dit is geen geldige back-up van Trek.')}}

/* ---------- offline ---------- */
let off={n:0,t:0};
const offTekst=()=>!('serviceWorker' in navigator)||!self.caches?'Offline gebruik kan niet in deze browser.':off.t&&off.n>=off.t?'Alle foto\'s en geluiden staan op je telefoon. Je kunt zonder bereik op pad.':off.t?`Foto's en geluiden worden opgeslagen: ${off.n} van ${off.t}. Laat de app even open.`:'Wordt voorbereid.';
async function haalAlles(){if(!self.caches||!('serviceWorker' in navigator))return;try{caches.delete('trekmedia-1');const c=await caches.open('trekmedia-2'),l=VOGELS.flatMap(v=>[...Object.keys(FOTOS[v.id]||{}).flatMap(k=>[src(v,k),src(v,k,1)]),...(v.snd?[`${TREK.app}geluid/${v.id}.mp3`]:[])]);off.t=l.length;const heb=new Set((await c.keys()).map(r=>r.url));const rest=l.filter(u=>!heb.has(new URL(u,location).href));off.n=l.length-rest.length;
 await Promise.all([1,2,3].map(async()=>{let u;while(u=rest.shift()){try{const r=await fetch(u);if(r.ok){await c.put(u,r);off.n++;const e=$('#offl');if(e)e.textContent=offTekst()}}catch(e){return}}}))}catch(e){}}

/* ---------- herkennen ---------- */
const kopje=s=>`<svg viewBox="0 0 96 56" aria-hidden="true"><path d="M30,10 Q48,12 46,29 Q43,40 36,56 H6 Q12,42 10,30 Q12,10 30,10Z" fill="currentColor" opacity=".85"/><path d="${s}" fill="#b5603a"/><circle cx="36" cy="22" r="2.600" fill="#fff"/></svg>`;
const SN={dun:['kort','dun','spits'],recht:['lang','middel','dolk','spits'],neer:['krom'],op:['opgewipt'],breed:['lepel','eend','zak','knik'],haak:['haak'],dik:['kegel','stevig']};
const VR=[
 {k:'w',n:'Plek',v:'Waar ben je?',o:[['n','Nederland'],['e','Spanje'],['m','Marokko'],['s','Senegal']]},
 {k:'maat',n:'Formaat',v:'Hoe groot is hij?',beeld:1,o:[['0','Kleiner dan een spreeuw','tapuit',24],['1','Spreeuw tot merel','klauwier',34],['2','Duif of kievit','kievit',50],['3','Kraai of eend','scholekster',66],['4','Reiger of groter','kraanvogel',92]]},
 {k:'g',n:'Gedrag',v:'Wat doet hij?',max:2,o:[['prikt','Prikt in de grond'],['zwemt','Zwemt'],['loopt','Loopt rustig rond'],['rent','Rent en stopt'],['uitkijk','Zit op een uitkijkpost'],['zweeft','Zweeft of cirkelt'],['bidt','Hangt stil in de lucht'],['duikt','Duikt in het water'],['maait','Maait met de snavel'],['zingt','Zingt'],['grondzoeker','Scharrelt op de grond'],['luchtjager','Jaagt vliegend op insecten'],['groep','Zit in een groep'],['paraplu','Maakt een paraplu van zijn vleugels']]},
 {k:'b',n:'Snavel',v:'Welke snavel lijkt het meest?',beeld:1,o:[['dun','Kort en fijn','M43,25 L58,28 L43,31Z'],['recht','Lang en recht','M43,25 L88,29 L43,32Z'],['neer','Omlaag gebogen','M43,24 Q72,24 84,44 Q66,32 43,32Z'],['op','Omhoog gebogen','M43,27 Q70,30 88,14 Q72,35 43,31Z'],['breed','Breed, lepel of geknikt','M43,23 L70,26 Q86,22 86,30 Q84,38 68,33 L43,33Z'],['haak','Haak','M42,20 Q60,18 60,38 Q55,30 42,34Z'],['dik','Dik en stevig','M42,19 L62,30 L42,37Z']]},
 {k:'c',n:'Kleur',v:'Welke kleuren vallen op?',max:3,o:[['bruin','Bruin','#8a6444'],['zwart','Zwart','#1d1d1f'],['wit','Wit','#ffffff'],['grijs','Grijs','#9aa3a8'],['oranje','Oranje of roest','#d8662c'],['geel','Geel','#f2c928'],['groen','Groen','#2f7a57'],['blauw','Blauw','#2f7fc4'],['roze','Roze','#f0a4ac']]},
 {k:'h',n:'Leefgebied',v:'Waar zit hij?',o:['weide','akker','moeras','water','rivier','kust','heide','droog','bos','berg','stad'].map(h=>[h,HAB[h]])}];
const maatVan=cm=>cm<=19?0:cm<=27?1:cm<=37?2:cm<=65?3:4;
function score(v){let s=1;const waarom=[],a=ant;
 if(a.w){if(v.w.includes(a.w))waarom.push(WAAR[a.w]);else s*=.12}
 if(a.maat!=null){const d=Math.abs(maatVan(v.cm)-a.maat);s*=[1,.45,.05,.01,.01][d];if(!d)waarom.push('formaat')}
 if(a.g)for(const g of a.g){if(v.g.includes(g))waarom.push('gedrag');else s*=.35}
 if(a.b){if(SN[a.b].includes(v.b))waarom.push('snavel');else s*=.14}
 if(a.c){const br=v.pf&&['wit','bruin','grijs'];const n=a.c.filter(c=>v.c.includes(c)).length+a.c.filter(c=>!v.c.includes(c)&&c==='bruin'&&br).length*.7;s*=.08+.92*Math.pow(n/a.c.length,1.3);if(n)waarom.push('kleur')}
 if(a.h){if(v.h.includes(a.h))waarom.push('leefgebied');else s*=.25}
 return {v,s,waarom:[...new Set(waarom)]}}
const uitslag=()=>VOGELS.map(score).sort((a,b)=>b.s-a.s||a.v.nl.localeCompare(b.v.nl));
const klaarMet=k=>k in ant;

function welke(){const open=VR.filter(q=>!klaarMet(q.k)),q=vraagNu?VR.find(x=>x.k===vraagNu):open[0],gegeven=VR.filter(x=>klaarMet(x.k)),r=uitslag(),echt=gegeven.filter(x=>ant[x.k]!=null).length;
 const top=r.filter(x=>x.s>=r[0].s*.3&&x.s>.01).slice(0,q?6:8),sel=q?[].concat(ant[q.k]??[]):[];
 const oms=x=>{const a=ant[x.k];return a==null?x.n+' onbekend':[].concat(a).map(i=>x.o.find(o=>o[0]===String(i))[1]).join(', ')};
 uit(`<header class="top"><button class="terugkn" data-a="tab" data-w="spotten">${IC.terug} Spotten</button><div><h1>Herkennen</h1><p>${q?`Vraag ${VR.indexOf(q)+1} van ${VR.length}. Sla over wat je niet zag.`:'Vergelijk en bevestig.'}</p></div>${gegeven.length?`<div class="chips gegeven">${gegeven.map(x=>`<button data-a="herzie" data-w="${x.k}">${oms(x)}</button>`).join('')}<button class="op" data-a="opnieuw">Opnieuw</button></div>`:''}</header><div class="wrap">
 ${q?`<section class="vraag"><h2>${q.v}</h2>${q.max?`<p class="tel">Kies er maximaal ${q.max}.</p>`:''}<div class="keus k-${q.k}">${q.o.map(o=>`<button data-a="antw" data-w="${o[0]}" aria-pressed="${sel.map(String).includes(o[0])}">${q.k==='maat'?`<i style="height:${o[3]}px">${vogel(BIJ[o[2]])}</i>`:q.k==='b'?kopje(o[2]):q.k==='c'?`<i style="background:${o[2]}"></i>`:''}<span>${o[1]}</span></button>`).join('')}</div>
 <div class="acties">${q.max?`<button class="kn" data-a="volgende" ${sel.length?'':'disabled'}>Volgende</button>`:''}<button class="kn licht" data-a="weetniet">Weet ik niet</button></div></section>`:''}
 ${echt?`<section class="kans"><h2>${r[0].s<.02?'Geen goede match':q?'Voorlopig':'Waarschijnlijk deze'}</h2>${r[0].s<.02?`<p>Deze combinatie past bij geen van de ${VOGELS.length} soorten in de app. Pas een antwoord aan, of voeg de vogel zelf toe bij Spotten.</p>`:`<ul>${top.map(x=>`<li><button class="wie" data-a="soort" data-w="${x.v.id}">${beeld(x.v,'m',1)}<span><b>${x.v.nl}</b><small>${x.waarom.length?'Klopt: '+x.waarom.join(', '):'Past gedeeltelijk'}</small><em><i style="width:${Math.round(x.s/r[0].s*100)}%"></i></em></span></button><button class="vink" data-a="vink" data-w="${x.v.id}" aria-label="Dit is hem: ${x.v.nl}">${IC.v}</button></li>`).join('')}</ul><p class="tel">Tik op een vogel om alle kleden te bekijken, of op het vinkje als dit hem is. De app kent ${VOGELS.length} soorten, dus het kan ook een andere zijn.</p>`}</section>`:''}</div>`)}
const GEZICHT={n:'grutto',e:'bijeneter',m:'flamingo',s:'zeearend'},LAND=WAAR,kies1=a=>a[Math.random()*a.length|0];
function week(){const nu=new Date(),ma=new Date(nu);ma.setDate(nu.getDate()-(nu.getDay()+6)%7);return 'mdwdvzz'.split('').map((l,i)=>{const d=new Date(ma);d.setDate(ma.getDate()+i);return {l,aan:!!D.dag[dagStr(d)],nu:dagStr(d)===dagStr(nu)}})}
function start(q){Q={th:q.knoop?.[0]||D.nu?.land||D.land,i:0,goed:0,fout:[],gek:null,fase:'kies',reeks:0,top:0,t0:Date.now(),n:q.st.filter(s=>!GEENVRAAG.includes(s.t)).length,...q};blad=null;R=null;luchtje();quiz()}
const vraagDuel=v=>{const w=BIJ[v.v],j=Math.random()<.5,s=j?v:w,ks=['m','m','v','j'].filter(k=>heeft(v,k)&&heeft(w,k));return {t:'duel',sp:s.id,o:schud([v.id,w.id]),k:kies1(ks)||'m',f:''}};

/* ---------- soortpagina ---------- */
const MND=['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
const tekstVan=(v,k)=>({m:v.m,v:v.f,j:v.j,k:heeft(v,'k')?v.kt:''}[k]);
function jaarHtml(v,l){const J=JAAR[v.id];if(!J)return '';const ls=Object.keys(J).filter(x=>v.w.includes(x));if(!ls.length)return '';l=ls.includes(l)?l:ls.includes('n')?'n':ls[0];const a=J[l],nu=new Date().getMonth(),top=a.indexOf(100);
 return `<section class="blok"><header><i class="bic">${IC.kal}</i><h3>Wanneer</h3></header>${ls.length>1?chips(ls.map(x=>[x,LAND[x]]),l,'jaarl'):''}<p class="jtop" id="jtop">In ${LAND[l]} het vaakst gemeld in <b>${MND[top]}</b>${a[nu]>=60?', en nu is ook een goede tijd':a[nu]<=10?'. Nu is de kans klein':''}.</p>
 <div class="jaar" role="group" aria-label="Meldingen per maand in ${LAND[l]}">${a.map((x,i)=>`<button data-a="jaarm" data-w="${l}${i}" class="${i===nu?'nu':''}" aria-label="${MND[i]}: ${x} procent van de topmaand"><i style="height:${Math.max(2,x)}%"></i><span>${MND[i][0].toUpperCase()}</span></button>`).join('')}</div><p class="credit">Aandeel in alle vogelmeldingen per maand, topmaand is 100. GBIF, 2015 tot en met 2025.</p></section>`}
function soort(id,k='m'){const v=BIJ[id],w=BIJ[v.v],zs=D.z.filter(z=>z.sp===id).sort((a,b)=>b.t-a.t),nu=D.nu&&zs.find(z=>z.u===D.nu.id);if(!heeft(v,k))k='m';blad={t:'soort',id,k};stop();
 const fs=KL.filter(([c])=>heeft(v,c)),naam=c=>c==='m'&&!heeft(v,'v')&&!v.pf?'Volwassen':KL.find(x=>x[0]===c)[1],mt=MAAT[id]||['',''],Wi=WIKI[id]||{},br=BRON[id];
 vel(`${gloed(v)}<div class="galerij" id="gal">${fs.map(([c])=>{const f=FOTOS[id][c];return `<figure data-k="${c}"><button data-a="kijk" data-w="${id} ${c}" aria-label="Bekijk de foto groot">${beeld(v,c,0,`${v.nl}, ${naam(c).toLowerCase()}`)}</button><a href="${esc(f.p)}" target="_blank" rel="noopener">${esc(f.a)}, ${esc(f.l)}</a></figure>`}).join('')}</div>
 <div class="binnen">${fs.length>1?`<div class="kleden gal-k" role="group" aria-label="Kleed">${fs.map(([c])=>`<button data-a="gal" data-w="${c}" aria-pressed="${c===k}">${naam(c)}</button>`).join('')}</div>`:''}
 <h2 class="soortnaam">${v.nl}</h2><p class="lat">${v.sci}</p>
 <div class="acties"><button class="kn" data-a="vink" data-w="${id}">${nu?`Nog een gezien (${nu.n||1})`:'Nu gezien'}</button>${zs.length?'':`<button class="kn licht" data-a="ooit" data-w="${id}">Al eerder gezien</button>`}</div>
 <dl class="kern">${[['Lengte',`${v.cm} cm`],...(mt[0]?[['Spanwijdte',`${mt[0].replace('-','–')} cm`]]:[]),...(mt[1]?[['Gewicht',mt[1].replace('-','–')]]:[])].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
 ${blok('oog','Hier herken je hem aan',`${kenmerken(v)}<p class="noot">${groot(v.cm)[0].toUpperCase()+groot(v.cm).slice(1)}.</p>`)}
 <section class="blok los"><header><i class="bic">${IC.lamp}</i><h3>Wist je dat?</h3></header><ol class="feitrol" tabindex="0" aria-label="Weetjes, veeg opzij">${v.ft.map((f,i)=>`<li><small>${i+1} van ${v.ft.length}</small><p>${f}</p></li>`).join('')}</ol></section>
 ${blok('veer','Kleden',`<ul class="herken">${KL.filter(([c])=>tekstVan(v,c)).map(([c])=>`<li>${heeft(v,c)?`<button data-a="kijk" data-w="${id} ${c}" aria-label="Foto groot: ${naam(c)}">${beeld(v,c,1)}</button>`:''}<p><b>${naam(c)}</b>${tekstVan(v,c)}</p></li>`).join('')}</ul>`)}
 ${blok('speel','Geluid',`${hoorHtml(v)}<p>${v.s}</p>`)}
 ${blok('wissel','Lijkt op',`<button class="verwar" data-a="soort" data-w="${w.id}" aria-label="Bekijk de ${laag(w)}"><figure>${beeld(v,'m',1)}<figcaption>${v.nl}</figcaption></figure><i class="vs" aria-hidden="true">of</i><figure>${beeld(w,'m',1)}<figcaption>${w.nl}</figcaption></figure></button><p>${v.vt}</p><button class="kn licht breed" data-a="duelmet" data-w="${id}">Oefen het verschil</button>`)}
 <div id="jaar">${jaarHtml(v,D.land)}</div>
 ${blok('pin','Waar',`<ol class="routelijn" aria-label="Te zien in">${STOPS.map(x=>`<li class="${v.w.includes(x.r)?'aan':''}"><i></i>${WAAR[x.r]}${v.w.includes(x.r)?'':'<span class="lees"> niet</span>'}</li>`).join('')}</ol><div class="labels">${v.h.map(h=>`<span>${HAB[h]}</span>`).join('')}</div><p class="status s-${v.rl}">${IC.schild}<span>Wereldwijd</span><b>${RL[v.rl]}</b></p>`)}
 ${zs.length?blok('lijst','Jouw waarnemingen',`<ul class="eigenz">${zs.map(z=>`<li><button data-a="waarn" data-w="${z.id}"><span>${z.t?datum(z.t):'Al eerder gezien'}${z.pl?', '+esc(z.pl):''}</span>${IC.pijl}</button></li>`).join('')}</ul>`):''}
 <details class="blok bronblok"><summary>Bronnen${IC.plus}</summary><ul class="bronnen">${['en','nl'].filter(l=>Wi[l]).map(l=>`<li><a href="https://${l}.wikipedia.org/wiki/${encodeURIComponent(Wi[l].replace(/ /g,'_'))}" target="_blank" rel="noopener">Wikipedia, ${l==='en'?'Engels':'Nederlands'}: ${esc(Wi[l])}</a></li>`).join('')}${br?`<li><a href="${esc(br[1])}" target="_blank" rel="noopener">${esc(br[0])}</a></li>`:''}</ul></details></div>`,v.nl,'groots');
 const g=$('#gal'),naar=(c,s)=>{const f=$(`[data-k=${c}]`,g);if(f)g.scrollTo({left:f.offsetLeft,behavior:s||'auto'})};naar(k);DOE.naar=naar;
 g.addEventListener('scroll',()=>{const i=Math.round(g.scrollLeft/g.clientWidth),c=fs[i]?.[0];if(c&&blad?.t==='soort'&&blad.k!==c){blad.k=c;$$('.gal-k button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===c))}},{passive:true})}
function kijk(w){const [id,k]=w.split(' '),v=BIJ[id],e=document.createElement('div');e.className='kijk';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-label',v.nl);
 e.innerHTML=`<div class="k-rol"><button data-a="zoom" aria-label="Inzoomen"><img src="${src(v,k)}" alt="${v.nl}"></button></div><button class="rond glas k-x" data-a="kijkdicht" aria-label="Foto sluiten">${IC.x}</button><p>Tik om in te zoomen</p>`;DOE.terug=document.activeElement;$('#laag').append(e);$('.k-x',e).focus()}
function kijkDicht(){const e=$('.kijk');if(!e)return false;e.remove();DOE.terug?.focus?.({preventScroll:true});return true}

/* ---------- streak ---------- */
const dagNr=s=>{const [j,m,d]=s.split('-');return Math.round(Date.UTC(j,m-1,d)/DAG)};
// De streak loopt door zolang je elke dag iets doet. Rustdagen vangen een gemiste dag op: je krijgt er een per zeven dagen, met een maximum van twee.
function streakBij(){const k=dagStr(),s=D.str;if(s.last===k)return;const gat=s.last?dagNr(k)-dagNr(s.last):99;if(gat<1)return;if(gat-1<=s.vrij&&s.n){for(let i=1;i<gat;i++){const d=new Date();d.setDate(d.getDate()-i);D.rust[dagStr(d)]=1}s.vrij-=gat-1;s.n++}else s.n=1;s.last=k;s.best=Math.max(s.best,s.n);if(s.n%7===0)s.vrij=Math.min(2,s.vrij+1);D.nieuweDag=k}
function streak(){const s=D.str;if(!s.last)return {n:0,nu:false};const gat=dagNr(dagStr())-dagNr(s.last);return {n:gat<=0?s.n:gat-1<=s.vrij?s.n:0,nu:gat<=0}}
function streakStart(){if(D.str.last||!Object.keys(D.dag).length)return;const l=Object.keys(D.dag).filter(k=>/^\d{4}-\d\d-\d\d$/.test(k)&&D.dag[k]).sort();let n=0,b=0,v=null;for(const k of l){n=v&&dagNr(k)-dagNr(v)===1?n+1:1;b=Math.max(b,n);v=k}if(v)D.str={n,last:v,best:b,vrij:1}}
streakStart();

/* ---------- geluidjes en trillen ---------- */
// Alles wordt ter plekke gemaakt: houten klankstaafjes, wind, vleugelslagen en vogelroepjes.
let UIT,WIND;
function klank(doe){if(!D.piep)return;try{AC||=new (window.AudioContext||window.webkitAudioContext)();AC.resume();if(!UIT||UIT.context!==AC){UIT=AC.createGain();UIT.gain.value=.8;const c=AC.createDynamicsCompressor();UIT.connect(c).connect(AC.destination)}doe(AC.currentTime+.01)}catch(e){}}
function noot(t,f,d,vol=.12,vorm='sine',naar){const o=AC.createOscillator(),g=AC.createGain();o.type=vorm;o.frequency.setValueAtTime(f,t);if(naar)o.frequency.exponentialRampToValueAtTime(naar,t+d*.8);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(UIT);o.start(t);o.stop(t+d+.02)}
const hout=(t,f,vol=.13)=>{noot(t,f,.42,vol);noot(t,f*3.93,.1,vol*.35);noot(t,f*2,.2,vol*.2)};
function wind(t,d,van,naar,vol=.1,slag=0){if(!WIND||WIND.sampleRate!==AC.sampleRate){WIND=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const x=WIND.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}
 const b=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();b.buffer=WIND;b.loop=true;f.type='bandpass';f.Q.value=.9;f.frequency.setValueAtTime(van,t);f.frequency.exponentialRampToValueAtTime(naar,t+d);
 g.gain.setValueAtTime(.0001,t);if(slag)for(let i=0;i<slag;i++){const a=t+i*d/slag;g.gain.linearRampToValueAtTime(vol*(1-i/slag*.7),a+d/slag*.35);g.gain.linearRampToValueAtTime(.001,a+d/slag*.95)}else{g.gain.linearRampToValueAtTime(vol,t+d*.4);g.gain.linearRampToValueAtTime(.0001,t+d)}b.connect(f).connect(g).connect(UIT);b.start(t);b.stop(t+d+.02)}
const roep=(t,h=1,n=2,vol=.05)=>{for(let i=0;i<n;i++){noot(t+i*.13,2300*h,.07,vol,'sine',3300*h);noot(t+i*.13+.055,3200*h,.07,vol*.8,'sine',2600*h)}};
const LADDER=[523,587,659,784,880,1047,1175,1319,1568];
const PIEP={tik:()=>klank(t=>noot(t,760,.05,.05,'sine',520)),kies:()=>klank(t=>hout(t,587,.06)),tab:()=>klank(t=>{noot(t,440,.07,.05,'sine',660)}),
 goed:(r=1)=>klank(t=>{const i=Math.min(Math.max(r,1),7)-1;hout(t,LADDER[i]);hout(t+.09,LADDER[i+2]);if(r>=3)roep(t+.24,1+Math.min(r,8)*.03,r>=5?3:2)}),
 mis:()=>klank(t=>{noot(t,233,.22,.11,'sine',196);noot(t+.13,185,.32,.1,'sine',155)}),
 kaart:()=>klank(t=>{wind(t,.5,500,2600,.07);noot(t+.62,1175,.3,.05);noot(t+.7,1568,.4,.045)}),
 vlucht:()=>klank(t=>wind(t,.6,700,1500,.13,5)),
 nieuw:()=>klank(t=>{wind(t,.55,700,1500,.11,5);[523,659,784].forEach((f,i)=>hout(t+.3+i*.08,f,.1));roep(t+.62,1.1,3)}),
 klaar:()=>klank(t=>{[523,659,784,1047].forEach((f,i)=>hout(t+i*.1,f,.13));[523,784,1047].forEach(f=>noot(t+.46,f,1,.05));roep(t+.62,1,2);roep(t+1.02,1.25,3,.035)}),
 ster:i=>klank(t=>{const a=t+.35+i*.22;hout(a,[784,988,1319][i],.12);noot(a,2637,.35,.02)}),
 streak:()=>klank(t=>{[392,523,659,784,1047].forEach((f,i)=>hout(t+.15+i*.09,f,.12));wind(t,.7,300,1800,.06)})};

/* ---------- leerpad ---------- */
// Per hoofdstuk van vijf vogels: twee lessen, soms een verhaal, dan kleden en een proef. Elke stop eindigt met een toets.
const PAD=STOPS.flatMap(s=>{const g=LESSEN.filter(l=>l.r===s.r),half=Math.ceil(g.length/2),u=[];
 g.forEach((l,i)=>{const N=(t,ids)=>({id:s.r+l.n+t,r:s.r,g:i,s:t,ids,n:l.n});u.push(N('l',l.ids.slice(0,3)),N('k',l.ids));if(i===0||i===half)u.push({id:s.r+(i?'u2':'u1'),r:s.r,g:i,s:'u'});u.push(N('d',l.ids),N('m',l.ids))});
 u.push({id:s.r+'t',r:s.r,g:g.length-1,s:'t'});return u});
if(!D.v5){for(const k of PAD)if(k.s==='k'&&D.pad[k.r+k.n+'l'])D.pad[k.id]||=D.pad[k.r+k.n+'l'];D.v5=1}
const SRT={l:['Les 1','Drie nieuwe vogels.','ster'],k:['Les 2','Twee nieuwe erbij, en de eerste drie herhalen.','ster'],u:['Verhaal','','boek'],d:['Kleden','Vrouwtjes, jonge vogels en dubbelgangers.','loep'],m:['Proef','Alles van dit hoofdstuk door elkaar.','vlag'],t:['Toets','Tien vragen. Met acht goed reis je door.','beker']};
const uKey=k=>k.r+'u'+k.id.slice(-1),stopVan=k=>STOPS.find(s=>s.r===k.r);
const knoopNaam=k=>k.s==='u'?UITLEG[uKey(k)].n:k.s==='t'?`Toets ${stopVan(k).naam}`:`${GROEP[k.r+k.n]}: ${SRT[k.s][0].toLowerCase()}`;
const knoopKlaar=k=>!!D.pad[k.id]||('lk'.includes(k.s)&&k.ids.every(geleerd));
const volgende=()=>PAD.find(k=>!knoopKlaar(k));
function speelKnoop(id){const k=PAD.find(x=>x.id===id),b={soort:'les',knoop:id,titel:knoopNaam(k),ids:k.ids||[]};padOpen=null;
 if(k.s==='u'){const p=UITLEG[uKey(k)].d.map(([sp,kl,kop,t,q,o,u])=>[{t:'dia',sp,kl,kop,x:t},{t:'stel',sp,q,o:schud([sp,...o]),u,f:''}]);start({...b,ids:[],soort:'uitleg',st:[p[0][0],p[1][0],p[0][1],p[1][1],p[2][0],p[3][0],p[3][1],p[2][1]]})}
 else if(k.s==='t'){const l=VOGELS.filter(v=>v.r===k.r);start({...b,soort:'toets',ids:l.map(v=>v.id),st:schud(l).slice(0,10).map(mengVraag)})}
 else start({...b,st:{l:planEen,k:planTwee,d:planKleden,m:planProef}[k.s](k.ids)})}

/* vragen voor in de lessen */
const vraagParen=ids=>({t:'paren',sp:ids[0],l:schud(ids),r:schud(ids),f:''});
function vraagVolgorde(ids){for(let i=0;i<60;i++){const l=schud([...ids,...schud(VOGELS.map(v=>v.id)).slice(0,6)].filter((x,i,a)=>a.indexOf(x)===i)),p=[];for(const x of l){if(p.every(y=>Math.max(BIJ[x].cm,BIJ[y].cm)/Math.min(BIJ[x].cm,BIJ[y].cm)>=1.25))p.push(x);if(p.length===3)break}if(p.length===3)return {t:'volgorde',sp:p[0],o:p,rij:[],f:''}}return maakVraag(BIJ[ids[0]],'plaat')}
const fout=v=>schud(VOGELS.filter(x=>x!==v)).sort((a,b)=>(lijkt(b,v)>1)-(lijkt(a,v)>1)).flatMap(x=>KORT[x.id].e.slice(0,1).map(t=>[t,x.id]));
const vraagKlopt=v=>{const waar=Math.random()<.5,[f,van]=waar?[kies1(KORT[v.id].k),v.id]:kies1(fout(v).slice(0,8));return {t:'klopt',sp:v.id,f,van,waar}};
const vraagDrie=v=>({t:'drie',sp:v.id,goed:KORT[v.id].k,o:schud([...KORT[v.id].k,...schud(fout(v).slice(0,7)).slice(0,3).map(x=>x[0])]),f:''});
const vraagWie=v=>({t:'wie',sp:v.id,k:'m',o:schud([v,...afleiders(v)]).map(x=>x.id),l:KORT[v.id].k,f:''});
const vraagSpel=v=>{const n=KORT[v.id].n;if(!n)return maakVraag(v,'naam');const rest=[...new Set(VOGELS.flatMap(x=>x===v?[]:KORT[x.id].n||[]))].filter(x=>!n.includes(x)&&!x.includes(' '));return {t:'spel',sp:v.id,o:schud([...n,...schud(rest).slice(0,n.length>4?1:2)]),f:''}};
const vraagNieuw=(v,t='plaat')=>({t,sp:v.id,o:schud([v,...schud(VOGELS.filter(x=>x!==v&&x.id!==v.v&&lijkt(x,v)<2)).slice(0,3)]).map(x=>x.id),f:''});
const EXTRA={klopt:vraagKlopt,drie:vraagDrie,wie:vraagWie,spel:vraagSpel};
const mengVraag=v=>{const t=kies1(['','','','wie','spel','drie']);return t?EXTRA[t](v):maakVraag(v)};
const hoor=ids=>{const v=kies1(ids.map(i=>BIJ[i]).filter(v=>v.snd));return v?[maakVraag(v,'geluid')]:[]};
const oud=(ids,n)=>schud(teHerhalen().filter(v=>!ids.includes(v.id))).slice(0,n).map(mengVraag);
const vier=ids=>[...ids,...schud(VOGELS.filter(v=>geleerd(v.id)&&!ids.includes(v.id))).slice(0,Math.max(0,4-ids.length)).map(v=>v.id)].slice(0,4);
const K=i=>({t:'kennis',sp:i}),F=(i,n)=>({t:'wist',sp:i,n}),W=(i,t)=>EXTRA[t]?EXTRA[t](BIJ[i]):maakVraag(BIJ[i],t);
function planEen(ids){const [a,b,c]=ids;return [K(a),vraagNieuw(BIJ[a]),W(a,'klopt'),F(a,0),K(b),vraagNieuw(BIJ[b],'naam'),W(a,'drie'),K(c),vraagNieuw(BIJ[c]),W(b,'klopt'),W(a,'spel'),F(c,0),...hoor(ids),vraagParen(vier(ids)),W(b,'wie'),W(c,'duel'),...oud(ids,1)]}
function planTwee(ids){const [a,b,c,d,e]=ids;return [K(d),vraagNieuw(BIJ[d],'naam'),W(d,'klopt'),F(d,0),K(e),vraagNieuw(BIJ[e]),W(e,'drie'),W(d,'duel'),W(b,'spel'),...hoor(ids),W(d,'wie'),vraagParen(schud([a,b,c]).slice(0,2).concat(d,e)),W(c,'naam'),F(e,0),W(e,'spel'),...oud(ids,2)]}
function planKleden(ids){const kl=schud(ids).flatMap(i=>{const v=BIJ[i];return [...(heeft(v,'v')&&v.pf?[W(i,'vrouw')]:[]),...(heeft(v,'j')?[W(i,'jong')]:[])]}).slice(0,6),[a,b]=schud(ids),x=i=>[{t:'verschil',sp:i},W(i,'duel')];
 return [...x(a),...kl.slice(0,2),F(a,1),...hoor(ids),...x(b),...kl.slice(2,4),F(b,1),vraagVolgorde(ids),...kl.slice(4),W(a,'klopt'),...hoor(ids),...oud(ids,1)]}
function planProef(ids){const x=schud(ids),f=i=>BIJ[i].ft.some(t=>!verklapt(t,BIJ[i]))?'feit':'latijn';return [W(x[0],'flits'),W(x[1],'spel'),W(x[2],f(x[2])),W(x[3],'wie'),...hoor(x),W(x[4],'dichtbij'),vraagParen(x.slice(0,4)),W(x[0],'drie'),W(x[4],'duel'),W(x[1],'latijn'),vraagVolgorde(ids),W(x[3],'spel'),...oud(ids,2)]}

/* leren: het pad */
const balkje=()=>{const s=streak();return `<header class="boven"><button data-a="streakblad" class="${s.nu?'brandt':''}" aria-label="Streak: ${mv(s.n,'dag','dagen')}">${IC.vlam}<b>${s.n}</b></button><span><b>${VOGELS.filter(v=>geleerd(v.id)).length}</b> van ${VOGELS.length} geleerd</span><button data-a="instellingen" aria-label="Instellingen">${IC.tandwiel}</button></header>`};
let padOpen=null;
const GOLF=[0,-1,-1.55,-1,0,1,1.55,1];
function wolk(n,ok,nu){const st=D.pad[n.id]||0,open=ok||nu||n.s==='t';
 return `<div class="wolk ${open?'':'slot'}"><b>${knoopNaam(n)}</b><p>${n.s==='u'?UITLEG[uKey(n)].t:n.s==='t'&&!ok?'Ken je deze stop al? Haal acht van de tien en sla de lessen over.':open?SRT[n.s][1]:'Deze komt later. Eerst de lessen hiervoor.'}</p>${ok&&st?`<em aria-label="${st} van 3 sterren">${'★'.repeat(st)}<s>${'★'.repeat(3-st)}</s></em>`:''}<button class="kn" data-a="speelknoop" data-w="${n.id}">${ok?'Nog een keer':open?'Start':'Toch alvast doen'}</button></div>`}
function leren(){const nu=volgende(),her=teHerhalen();
 uit(`${balkje()}<h1 class="lees">Leren</h1>${her.length>2?`<div class="wrap"><button class="opfris" data-a="herhaal"><b>${her.length}</b><span>vogels opfrissen</span>${IC.pijl}</button></div>`:''}${STOPS.map((s,i)=>{const alle=PAD.filter(n=>n.r===s.r),kl=alle.filter(knoopKlaar).length;let j=0;
  return `<section class="route th-${s.r}" data-r="${s.r}"><div class="stopkop">${beeld(BIJ[GEZICHT[s.r]],'m',1)}<div><small>Stop ${i+1}, ${s.land}</small><h2>${s.naam}</h2><p>${kl} van ${alle.length} klaar</p><span class="voort" aria-hidden="true"><i style="width:${kl/alle.length*100}%"></i></span></div></div>
  ${LESSEN.filter(l=>l.r===s.r).map((l,g)=>`<div class="hoofdstuk"><header class="deel"><div><small>${s.naam}, hoofdstuk ${g+1}</small><h3>${GROEP[l.r+l.n]}</h3></div><button data-a="gidsje" data-w="${l.r+l.n}" aria-label="Spiekbriefje: de vijf vogels van dit hoofdstuk">${IC.boek}</button></header><ol class="slang">${alle.filter(n=>n.g===g).map((n,q)=>{const x=GOLF[j++%8],y=GOLF[j%8],ok=knoopKlaar(n),laatst=q===alle.filter(m=>m.g===g).length-1,is=n===nu,op=padOpen===n.id,foto=q===2?l.ids[(g+3)%5]:'';
   return `<li style="--x:${x}">${laatst?'':`<svg class="spoor ${ok?'af':''}" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><path d="M${100+x*46} 0C${100+x*46} 50 ${100+y*46} 50 ${100+y*46} 100"/></svg>`}${is&&!op?'<span class="hier" aria-hidden="true">Start</span>':''}<button data-a="knoop" data-w="${n.id}" aria-expanded="${op}" aria-label="${esc(knoopNaam(n))}${ok?', klaar':is?', nu aan de beurt':', nog op slot'}" class="${ok?'klaar':is?'nu':'straks'} s-${n.s}">${ok?IC.v:IC[SRT[n.s][2]]}</button><small>${SRT[n.s][0]}</small>${foto?`<span class="langs ${x<0?'':'links'} ${geleerd(foto)?'':'grijs'}">${beeld(BIJ[foto],'m',1)}</span>`:''}${op?wolk(n,ok,is):''}</li>`}).join('')}</ol></div>`).join('')}</section>`}).join('')}`)}
function naarNu(zacht){if(tab!=='leren')return;const e=$('.slang .wolk')||$('.slang .nu');if(!e)return;const y=e.getBoundingClientRect().top+scrollY-innerHeight*.5;scrollTo({top:y<220?0:y,behavior:zacht?'smooth':'auto'})}
function knoop(id){padOpen=padOpen===id?null:id;leren();const w=$('.wolk');if(w){const r=w.getBoundingClientRect(),o=r.bottom-innerHeight+110;if(o>0)scrollBy({top:o,behavior:'smooth'})}$(`[data-a=knoop][data-w=${id}]`)?.focus({preventScroll:true})}
const gloed=v=>heeft(v,'m')?`<div class="gloed" aria-hidden="true" style="background-image:url(${src(v,'m',1)})"></div>`:'';
const kortHtml=v=>`<ul class="kort">${KORT[v.id].k.map(x=>`<li>${x}</li>`).join('')}</ul>`;
function gidsje(w){const l=LESSEN.find(x=>x.r+x.n===w);blad={t:'gidsje'};vel(`<div class="v-kop"><h2>${GROEP[w]}</h2><p>Spiek gerust. Hier let je op.</p></div><ul class="spiek">${l.ids.map(i=>{const v=BIJ[i];return `<li><button data-a="soort" data-w="${i}" aria-label="Alles over de ${laag(v)}">${beeld(v,'m',1)}</button><div><b>${v.nl}</b>${kenmerken(v)}${v.snd?`<button class="hoor" data-a="hoor" data-w="${i}">${IC.speel} Beluister</button>`:''}</div></li>`}).join('')}</ul>`,GROEP[w])}
function streakBlad(){const s=streak(),nu=new Date(),j=nu.getFullYear(),m=nu.getMonth(),n=new Date(j,m+1,0).getDate(),voor=(new Date(j,m,1).getDay()+6)%7;blad={t:'streak'};
 vel(`<div class="vuur ${s.nu?'':'uit'}">${IC.vlam}<b>${s.n}</b><p>${s.n===1?'dag':'dagen'} op rij</p></div><h3>${MND[m]}</h3><ol class="kalender">${'mdwdvzz'.split('').map(x=>`<li class="k">${x}</li>`).join('')}${'<li></li>'.repeat(voor)}${Array.from({length:n},(_,i)=>{const d=dagStr(new Date(j,m,i+1));return `<li class="${D.dag[d]?'aan':D.rust[d]?'rust':''} ${d===dagStr()?'nu':''}">${i+1}</li>`}).join('')}</ol>
 <div class="cijfers vier"><div><b>${D.str.best}</b>langste streak</div><div><b>${D.str.vrij}</b>rustdagen over</div></div><p>Een les of een echte vogel: allebei telt. Voor elke zeven dagen krijg je een rustdag, met een maximum van twee. Mis je een dag, dan vangt die hem op.</p>`,'Streak','klein')}
/* ---------- eerste keer ---------- */
function welkom(st=0){const ios=/iPhone|iPad/.test(navigator.userAgent)&&!navigator.standalone;if(!ios&&st===1)st=2;document.body.classList.add('vast');blad={t:'welkom'};
 const s=[['grutto','Leer vogels kennen','Korte lessen, leuke feitjes en een levenslijst voor alles wat je buiten ziet. Reis mee met de grutto, van Friesland tot Senegal.',`<button class="kn" data-a="welkom" data-w="1">Begin</button>`],
 ['hop','Zet Trek op je beginscherm','Tik onderin Safari op Deel en kies Zet op beginscherm. Daar werkt Trek zonder bereik en blijft je lijst bewaard.',`<button class="kn licht" data-a="welkom" data-w="2">Verder in de browser</button>`],
 ['blauwborst','Hoeveel weet je al?','Ken je veel Nederlandse vogels? Maak dan de toets. Met acht van de tien goed begin je in Spanje.',`<button class="kn" data-a="ob" data-w="n1l">Begin met les 1</button><button class="kn licht" data-a="ob" data-w="nt">Maak de toets</button><button class="kn kaal" data-a="obspot">Ik wil alleen spotten</button>`]][st];
 $('#laag').innerHTML=`<div class="welkom" role="dialog" aria-modal="true" aria-label="${s[1]}">${beeld(BIJ[s[0]])}<div><h1>${s[1]}</h1><p>${s[2]}</p>${s[3]}</div></div>`}

/* ---------- instellingen ---------- */
const resetHtml=zeker=>zeker?`<p role="alert"><b>Weet je het zeker?</b> Je lessen, streak, levenslijst (${mv(soortenGezien(),'soort','soorten')}), uitstapjes en eigen foto's in Trek zijn dan weg. Dit kun je niet terugdraaien.</p><div class="acties"><button class="kn licht" data-a="resetvraag" data-w="">Nee, terug</button><button class="kn gevaar" data-a="reset">Ja, wis alles</button></div>`:`<p>Wis alles op dit toestel en start weer bij les 1. Wil je iets bewaren, maak dan eerst een back-up.</p><button class="wis" data-a="resetvraag" data-w="1">${IC.weg} Alles wissen</button>`;
async function reset(){try{const db=await FOTO.open();await new Promise((ok,nee)=>{const t=db.transaction('f','readwrite');t.objectStore('f').clear();t.oncomplete=ok;t.onerror=t.onabort=()=>nee(t.error)})}catch(e){return toast('Wissen lukt nu niet. Er is niets veranderd.')}
 localStorage.removeItem(SLEUTEL);history.replaceState(null,'',location.pathname);location.reload()}
function instellingen(){blad={t:'inst'};vel(`<div class="v-kop"><h2>Instellingen</h2></div><section class="blok"><button class="schakel" role="switch" aria-checked="${!!D.piep}" data-a="piep"><i class="bic">${IC.speel}</i><span>Geluidjes</span><i></i></button></section>
 ${blok('schild','Back-up',`<p>Alles staat alleen op dit toestel. Bewaar af en toe een kopie, bijvoorbeeld in Bestanden.</p><div class="acties"><button class="kn" data-a="export">Maken</button><label class="kn licht" for="imp">Terugzetten<input id="imp" type="file" accept=".json,application/json"></label></div>`)}
 ${blok('wolk','Offline',`<p id="offl">${offTekst()}</p>`)}
 ${blok('klok','Versie',`<p id="versie">Je hebt Trek ${esc(TREK.v)}. Nieuwe versies komen vanzelf binnen als je de app met internet opent.</p>`)}
 ${blok('weg','Opnieuw beginnen',`<div id="reset">${resetHtml()}</div>`)}
 <details class="blok bronblok"><summary>Bronnen en makers${IC.plus}</summary><p class="tel">Foto's en opnames zijn van natuurfotografen op Wikimedia Commons en iNaturalist, met een vrije licentie. De maker staat bij elke foto. Foto's zijn bijgesneden, en soms is de achtergrond verlengd zodat de hele vogel in beeld past. Tekstbronnen staan onder elke soort. Maandgrafieken: GBIF. Rode Lijst: IUCN via GBIF. Lettertype: Manrope (OFL).</p></details>`,'Instellingen')}

/* ---------- vragen tonen ---------- */
const TITEL={plaat:'Tik op de',naam:'Welke vogel is dit?',flits:'Kijk goed, hij vliegt zo weg',latijn:'Wie draagt deze naam?',geluid:'Wie hoor je?',feit:'Over wie gaat dit?',vrouw:'Een vrouwtje. Welke soort?',jong:'Een jonge vogel. Welke soort?',dichtbij:'Van wie is dit stukje?',duel:'Welke is de',paren:'Zoek de paren',volgorde:'Zet ze van klein naar groot',klopt:'Klopt dit?',drie:'Tik drie kenmerken aan',wie:'Wie is dit?',spel:'Hoe heet hij?'};
const VLIEGER='<canvas class="vogeltje" aria-hidden="true"></canvas>';
const boog=p=>+(15+Math.sin(p/100*Math.PI*2.5)*7).toFixed(1);
const GEENVRAAG=['kennis','wist','dia','verschil','tussen'],BIJZ=['paren','volgorde'],MACHTIG=['klopt','drie','wie','spel'];
let flitsT;
const spelNaam=()=>Q.leg.map(i=>Q.st[Q.i].o[i]).join('');
const klaarOm=st=>st.t==='volgorde'?st.rij.length===st.o.length:st.t==='drie'?Q.leg.length===3:st.t==='spel'?Q.leg.length>0:!!Q.gek;
function quiz(){clearTimeout(flitsT);const st=Q.st[Q.i];document.body.classList.add('vast');if(!st)return quizKlaar();Q.leg||=[];
 const v=BIJ[st.sp],na=Q.fase==='na',goed=Q.ok,T=st.t,les=GEENVRAAG.includes(T),kl={naam:'m',flits:'m',vrouw:'v',jong:'j',dichtbij:'m',spel:'m',klopt:'m',drie:'m'}[T],dis=na?'disabled':'';let m='';
 const foto=(k='m',x='')=>`<div class="toonstuk ${x}">${beeld(v,k)}</div>`,hoorK=v&&v.snd?`<button class="hoor" data-a="hoor" data-w="${v.id}">${IC.speel} Beluister</button>`:'';
 if(T==='kennis')m=`<p class="pil">Nieuwe vogel</p><div class="vkaart"><div class="draai"><div class="voor">${foto()}<div class="bord"><h2 class="naam">${v.nl}</h2><p class="lat">${v.sci}</p></div></div></div></div>${kenmerken(v)}${hoorK}`;
 else if(T==='wist')m=`<div class="feitkaart"><i class="waas" aria-hidden="true" style="background-image:url(${src(v,'m',1)})"></i>${foto()}<p class="pil">${IC.lamp} Wist je dat?</p><p class="feit">${v.ft[st.n].split(' ').map((w,i)=>`<span style="--i:${i}">${w}</span>`).join(' ')}</p></div>`;
 else if(T==='dia')m=`${foto(st.kl)}<h2 class="naam">${st.kop}</h2><p class="kltxt groter">${st.x}</p>`;
 else if(T==='verschil'){const w=BIJ[v.v];m=`<h2>Let op het verschil</h2><div class="samen">${[v,w].map(x=>`<figure>${beeld(x,'m',1)}<figcaption>${x.nl}</figcaption></figure>`).join('')}</div><p class="kltxt groter">${v.vt}</p>`}
 else if(T==='tussen')m=`<div class="tussen">${beeld(BIJ.grutto,'m',1)}<h2>Nu je missers</h2><p>${st.n===1?'Eentje ging er mis. Probeer hem nog een keer.':`${st.n} gingen er mis. Probeer ze nog een keer.`}</p></div>`;
 else if(T==='paren'){const af=Q.af||(Q.af=[]);m=`<h2>${TITEL.paren}</h2><div class="paren"><div>${st.l.map((i,n)=>`<button data-a="paar" data-w="l${i}" aria-label="Foto ${n+1}" class="${af.includes(i)?'ok':Q.pk==='l'+i?'gek':''}" ${af.includes(i)?'disabled':''}>${beeld(BIJ[i],'m',1)}</button>`).join('')}</div><div>${st.r.map(i=>`<button data-a="paar" data-w="r${i}" class="${af.includes(i)?'ok':Q.pk==='r'+i?'gek':''}" ${af.includes(i)?'disabled':''}>${BIJ[i].nl}</button>`).join('')}</div></div>`}
 else if(T==='volgorde')m=`<h2>${TITEL.volgorde}</h2><p class="tel">Tik eerst op de kleinste.</p><div class="opties platen drie">${st.o.map(i=>{const p=st.rij.indexOf(i);return `<button data-a="rij" data-w="${i}" class="${p>=0?'gek':''}" ${dis}>${beeld(BIJ[i],'m',1)}<span>${BIJ[i].nl}${na?`<br>${BIJ[i].cm} cm`:''}</span>${p>=0?`<i class="nr">${p+1}</i>`:''}</button>`}).join('')}</div>`;
 else if(T==='klopt')m=`<h2>${TITEL.klopt}</h2>${foto()}<p class="stelling"><b>${v.nl}</b>${st.f}</p><div class="opties">${[['ja','Klopt'],['nee','Klopt niet']].map(([w,n])=>`<button data-a="kies" data-w="${w}" ${dis} class="mid ${Q.gek===w?'gek':''} ${na&&(w==='ja')===st.waar?'ok':na&&Q.gek===w?'mis':''}">${n}</button>`).join('')}</div>`;
 else if(T==='drie')m=`<h2>${TITEL.drie}</h2><div class="wieis">${beeld(v,'m',1)}<p>Welke horen bij de <b>${laag(v)}</b>?</p></div><div class="woorden">${st.o.map((x,i)=>{const k=Q.leg.includes(i),r=st.goed.includes(x);return `<button data-a="leg" data-w="${i}" ${dis} aria-pressed="${k}" class="${k?'gek':''} ${na?(r?'ok':k?'mis':'dof'):''}">${x}</button>`}).join('')}</div>`;
 else if(T==='spel')m=`<h2>${TITEL.spel}</h2>${foto()}<div class="regel" aria-label="Jouw antwoord: ${spelNaam()}">${Q.leg.map(i=>`<button data-a="leg" data-w="${i}" ${dis}>${st.o[i].trim()}</button>`).join('')}</div><div class="woorden">${st.o.map((x,i)=>`<button data-a="leg" data-w="${i}" ${Q.leg.includes(i)||na?'disabled':''} class="${Q.leg.includes(i)?'op':''}">${x.trim()}</button>`).join('')}</div>`;
 else{const pl=['plaat','duel','stel','wie'].includes(T),h=T==='geluid'&&v.snd,naamBij=na||T==='stel';
  m=`<h2 class="${T==='stel'?'lang':''}">${T==='stel'?st.q:TITEL[T]}${['plaat','duel'].includes(T)?` <mark>${laag(v)}</mark>`:''}${T==='duel'?'?':''}</h2>${T==='wie'?`<ul class="kort">${st.l.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${kl?foto(kl,`${T==='flits'&&!na?'flits':''} ${T==='dichtbij'?(na?'uitgezoomd':'dichtbij'):''}`):pl?'':h?`<button class="groothoor" data-a="hoor" data-w="${v.id}" aria-label="Speel het geluid af">${IC.speel}<span>Tik om te luisteren</span></button>`:`<blockquote class="${T}">${T==='latijn'?v.sci:T==='geluid'?v.s:st.f}</blockquote>`}
  <div class="opties ${pl?'platen':''} ${pl&&st.o.length===2?'twee':''}">${st.o.map((id,i)=>`<button data-a="kies" data-w="${id}" ${dis} class="${Q.gek===id?'gek':''} ${na&&id===st.sp?'ok':na&&Q.gek===id?'mis':''}" ${pl&&!naamBij?`aria-label="Foto ${i+1}"`:''}>${pl?beeld(BIJ[id],st.k||'m',1)+(naamBij?`<span>${BIJ[id].nl}</span>`:''):BIJ[id].nl}</button>`).join('')}</div>`}
 const w=BIJ[Q.gek],k3=v&&KORT[v.id].k,feit=v&&v.ft.find(f=>f!==st.f&&!(f.length>130));
 const uitleg=!na?'':st.u?st.u:T==='volgorde'?[...st.o].sort((a,b)=>BIJ[a].cm-BIJ[b].cm).map(i=>laag(BIJ[i])).join(', ')+'.':T==='paren'?'':T==='klopt'?(st.waar?`Hier herken je de ${laag(v)} aan.`:`Dit hoort bij de ${laag(BIJ[st.van])}.`):T==='spel'&&!goed?`Zo schrijf je het: <b>${v.nl}</b>`:T==='vrouw'?v.f:T==='jong'&&v.j?v.j:!goed&&w?(v.v===w.id?v.vt:w.v===v.id?w.vt:`Let op: ${k3[0][0].toLowerCase()+k3[0].slice(1)}.`):T==='duel'?v.vt:Q.i%2&&feit?feit:T==='drie'?'':`Let op: ${k3[Q.i%3][0].toLowerCase()+k3[Q.i%3].slice(1)}.`;
 const nieuw=Q.getoond!==Q.i,oudS=nieuw?0:$('.quiz .qin')?.scrollTop||0;Q.getoond=Q.i;
 const kop=!na?'':goed?(Q.reeks>=3&&!st.her?`${Q.reeks} op rij!`:['Goed!','Goed gezien!','Klopt!','Scherp!'][Q.i%4]):T==='klopt'?(st.waar?'Dit klopt wel':'Dit klopt niet'):T==='drie'?'Bijna. Groen hoort erbij':['volgorde','paren','spel'].includes(T)?'Net niet':`Het is de ${laag(v)}`;
 const zij=na&&!goed&&w&&w!==v&&T!=='stel'?`<div class="zij"><figure>${beeld(w,st.k||'m',1)}<figcaption>Jij koos: ${laag(w)}</figcaption></figure><figure>${beeld(v,st.k||kl||'m',1)}<figcaption>Goed: ${laag(v)}</figcaption></figure></div>`:'';
 const was=Q.vol||0,vol=Math.max(was,Math.round((Q.i+(na?1:0))/Q.st.length*100));Q.vol=vol;
 $('#laag').innerHTML=`<div class="quiz ${nieuw?'in':''}" ${na?'data-na="1"':''} role="dialog" aria-modal="true" aria-label="${esc(Q.titel)}"><header class="qkop"><div class="qrij"><button class="rond" data-a="stopquiz" aria-label="Stoppen">${IC.x}</button><b>${esc(Q.titel)}</b>${Q.reeks>1?`<span class="reeks" aria-label="${Q.reeks} op rij">${IC.vlam}${Q.reeks}</span>`:''}</div><div class="vlucht" role="progressbar" aria-label="Voortgang" aria-valuemin="0" aria-valuemax="${Q.st.length}" aria-valuenow="${Q.i}" style="--van:${was}%;--naar:${vol}%;--y:${boog(vol)}px;--y0:${boog(was)}px">${Array.from({length:25},(_,j)=>`<i class="${j/24*100<=vol?'aan':''}" style="left:${j/24*100}%;top:${boog(j/24*100)}px"></i>`).join('')}<span>${VLIEGER}</span></div></header>
 ${['kennis','wist','dia'].includes(T)?gloed(v):''}${zwerm()}<div class="qin t-${T}">${st.her&&!les?'<p class="pil">Nog een keer</p>':''}${m}</div>
 <div class="qvoet ${na?(goed?'ok':'mis'):''}">${les?`<button class="kn" data-a="verder">${T==='kennis'?'Onthouden':'Verder'}</button>`:na?`<div role="status"><b>${goed?IC.v:IC.x}${kop}</b>${uitleg?`<p>${uitleg}</p>`:''}${zij}</div><span class="maatje" aria-hidden="true">${vogel(BIJ.grutto)}</span><button class="kn" data-a="verder">Verder</button>`:T==='paren'?'':`<button class="kn" data-a="controleer" ${klaarOm(st)?'':'disabled'}>Controleer</button>`}</div></div>`;
 pas();{const q=$('.quiz .qin'),k=$('h2',q);if(k)q.onscroll=()=>k.classList.toggle('weg',q.scrollTop>0&&k.getBoundingClientRect().top<q.getBoundingClientRect().top+2)}$('.quiz .qin').scrollTop=oudS;if(na&&!les){const e=$('.qin .ok'),q=$('.quiz .qin');if(e){const a=e.getBoundingClientRect(),c=q.getBoundingClientRect(),y=a.bottom>c.bottom?a.bottom-c.bottom+14:a.top<c.top?a.top-c.top-14:0;if(y)q.scrollTo({top:q.scrollTop+y,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
 if(T==='flits'&&!na){if(Q.gek||Q.geflitst===Q.i)$('.flits').classList.add('weg');else{const im=$('.flits img'),ga=()=>{flitsT=setTimeout(()=>{Q&&(Q.geflitst=Q.i);$('.flits')?.classList.add('weg')},1700)};im.complete?ga():im.onload=ga}}
 if(nieuw&&T==='kennis')PIEP.kaart();
 if(T==='geluid'&&nieuw&&v.snd&&!na)geluid(v.id,$('.groothoor'));
 if(na||les)$('.quiz .qvoet .kn')?.focus({preventScroll:true})}
function controleer(){const st=Q.st[Q.i],r=st.rij;if(!klaarOm(st))return;stop();antwoord(st.t==='volgorde'?r.every((x,i)=>!i||BIJ[x].cm>BIJ[r[i-1]].cm):st.t==='drie'?Q.leg.every(i=>st.goed.includes(st.o[i])):st.t==='spel'?spelNaam().toLowerCase()===BIJ[st.sp].nl.toLowerCase():st.t==='klopt'?(Q.gek==='ja')===st.waar:Q.gek===st.sp)}
function antwoord(goed){const st=Q.st[Q.i],bijz=BIJZ.includes(st.t);Q.fase='na';Q.ok=goed;
 if(!st.her){if(goed)Q.goed++;else if(!bijz)Q.fout.push(st.sp)}
 if(goed){Q.reeks++;Q.top=Math.max(Q.top,Q.reeks);PIEP.goed(Q.reeks);OPVLUCHT=performance.now()/1000}else{Q.reeks=0;PIEP.mis()}
 if(Q.soort!=='toets'){if(!bijz)leerpunt(st.sp,goed);
  if(!goed&&Q.soort!=='oefen'&&(st.her||0)<2){let t=Q.st.find(x=>x.t==='tussen');if(!t){t={t:'tussen',n:0};Q.st.push(t)}if(!st.her)t.n++;const v=BIJ[st.sp];Q.st.push({...(MACHTIG.includes(st.t)?EXTRA[st.t](v):bijz||st.t==='stel'?{...st,...(st.rij?{rij:[]}:{})}:maakVraag(v,st.t)),her:(st.her||0)+1})}}
 dagpunt();bewaar();quiz()}
function leg(w){if(Q.fase!=='kies')return;const st=Q.st[Q.i],n=+w,i=Q.leg.indexOf(n);if(i>=0)Q.leg.splice(i,1);else{if(st.t==='drie'&&Q.leg.length===3)Q.leg.shift();Q.leg.push(n)}quiz()}
function paar(w){const st=Q.st[Q.i];if(!Q.pk||Q.pk[0]===w[0]){Q.pk=w;return quiz()}const a=Q.pk.slice(1),b=w.slice(1);Q.pk=null;if(a===b){Q.af.push(a);PIEP.goed(Q.af.length);if(Q.af.length===st.l.length)return antwoord(!Q.misp||Q.misp<2);quiz()}else{Q.misp=(Q.misp||0)+1;PIEP.mis();quiz();for(const x of ['l'+a,'r'+a,'l'+b,'r'+b])if(x===w||x[0]!==w[0]&&x.slice(1)===a)$(`[data-w=${x}]`)?.classList.add('schud')}}

/* ---------- resultaat ---------- */
let R=null;
function quizKlaar(){stop();const pc=Q.n?Q.goed/Q.n:1,sterren=pc===1?3:pc>=.8?2:1;let kop,txt,volg='',gehaald=true;
 if(Q.soort==='oefen'){kop=pc===1?'Foutloos':'Goed geoefend';txt=`${Q.goed} van de ${Q.n} goed.`}
 else if(Q.soort==='herhaal'){kop='Weer opgefrist';txt='Deze vogels komen terug vlak voordat je ze zou vergeten.'}
 else if(Q.soort==='toets'){const nodig=Math.ceil(Q.n*.8);gehaald=Q.goed>=nodig;if(gehaald){Q.ids.forEach(id=>{const l=D.l[id]||={n:0,d:0};if(l.n<3){l.n=3;l.d=Date.now()+(4+Math.random()*8)*DAG}});const r=PAD.find(k=>k.id===Q.knoop).r;PAD.filter(k=>k.r===r).forEach(k=>D.pad[k.id]||=1)}Q.fout.forEach(id=>{D.l[id]={n:Math.max(gehaald?2:0,Math.min(niv(id),2)),d:Date.now()}});kop=gehaald?'Je reist door':'Nog even oefenen';txt=gehaald?'Je kent deze stop. De lessen kun je later altijd nog doen.':`Je had er ${Q.goed} goed en ${nodig} nodig. De lessen helpen je op weg.`}
 else{if(Q.soort==='les')Q.ids.forEach(id=>{const l=D.l[id]||={n:0,d:0};if(l.n<2){l.n=2;l.d=Date.now()+DAG}});kop=pc===1?'Foutloos':pc<.5?'Goed geoefend':'Les gehaald';const s=PAD.find(k=>k.id===Q.knoop).s,n=VOGELS.filter(v=>geleerd(v.id)).length;txt=s==='u'?'Weer iets om op te letten als je buiten bent.':s==='d'?'Nu herken je ook de vrouwtjes en jonge vogels.':s==='m'?'Dit hoofdstuk zit erin.':`Je kent nu ${n} van de ${VOGELS.length} vogels.`}
 if(Q.knoop&&gehaald)D.pad[Q.knoop]=Math.max(D.pad[Q.knoop]||0,sterren);
 if(Q.knoop)volg=volgende()?.id||'';
 const id=kies1(Q.ids.length?Q.ids:[Q.st[0].sp]),v=BIJ[id];bewaar();
 const r=R={volg,knoop:!!Q.knoop},t=Math.round((Date.now()-Q.t0)/1000),st=Q.knoop&&gehaald?sterren:0,fout=[...new Set(Q.fout)];blad={t:'klaar'};
 $('#laag').innerHTML=`<div class="quiz einde" role="dialog" aria-modal="true" aria-label="${kop}">${zwerm(st>1?'feest':'')}<div class="qin">${st?`<div class="sterren" aria-label="${st} van 3 sterren">${[1,2,3].map(i=>`<i class="${i<=st?'aan':''}">${IC.ster}</i>`).join('')}</div>`:''}<h2>${kop}</h2><p>${txt}</p>
 <div class="cijfers"><div>${IC.v}<b data-tel="${Math.round(pc*100)}" data-na="%">${Math.round(pc*100)}%</b>goed</div><div>${IC.vlam}<b data-tel="${Q.top}">${Q.top}</b>op rij</div><div>${IC.klok}<b>${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}</b>tijd</div></div>
 <section class="blok vertelblok">${beeld(v,'m',1)}<div><small>${IC.lamp} Leuk om te vertellen</small><p><b>${v.nl}.</b> ${kies1(v.ft)}</p></div></section>
 ${fout.length?`<section class="blok"><header><i class="bic">${IC.oog}</i><h3>Nog even op letten</h3></header><div class="oefen">${fout.slice(0,8).map(i=>`<button data-a="soort" data-w="${i}">${beeld(BIJ[i],'m',1)}<small>${BIJ[i].nl}</small></button>`).join('')}</div></section>`:''}
</div><div class="qvoet"><button class="kn" data-a="klaarverder">Verder</button></div></div>`;telOp();if(st)for(let i=0;i<st;i++)PIEP.ster(i);if(gehaald)setTimeout(()=>PIEP.klaar(),st?350+st*220:0);$('.qvoet .kn').focus({preventScroll:true});Q=null}
function klaarVerder(){const r=R;if(!r)return dicht();
 if(D.nieuweDag===dagStr()){delete D.nieuweDag;bewaar();const s=streak();$('#laag').innerHTML=`<div class="quiz einde streakscherm" role="dialog" aria-modal="true" aria-label="Streak">${zwerm('feest')}<div class="qin"><div class="vuur">${IC.vlam}<b data-tel="${s.n}">${s.n}</b><p>${s.n===1?'dag. Je streak is begonnen.':'dagen op rij'}</p></div><ol class="weekrij">${week().map(x=>`<li class="${x.aan?'aan':''} ${x.nu?'nu':''}"><i>${x.aan?IC.v:''}</i>${x.l}</li>`).join('')}</ol><p>${s.n%7===0?'Een week vol. Je krijgt er een rustdag bij.':'Morgen weer een les of een vogel, en hij groeit verder.'}</p></div><div class="qvoet"><button class="kn" data-a="klaarverder">Verder</button></div></div>`;PIEP.streak();telOp();$('.qvoet .kn').focus({preventScroll:true});return}
 R=null;if(r.volg){padOpen=r.volg;tab='leren'}dicht();if(r.volg)naarNu(true)}

/* ---------- bediening ---------- */
const DOE={
 tab(w){if(w!=='welke'&&tab==='welke'){ant={};vraagNu=null}if(w==='welke'&&D.nu&&!('w' in ant))ant.w=D.nu.land;tab=w;blad=null;zoek='';padOpen=null;if(location.hash!=='#'+w)history.replaceState(null,'','#'+w);toon(true);naarNu()},
 sluit:dicht,streakblad:streakBlad,instellingen,knoop,gidsje,controleer,leg,speelknoop:speelKnoop,klaarverder:klaarVerder,paar,erbij,uitje(w){uitje(w)},
 piep(){D.piep=!D.piep;bewaar();$('.schakel').setAttribute('aria-checked',D.piep);if(D.piep)PIEP.goed(1)},
 welkom(w){welkom(+w)},ob(w){D.ob=1;bewaar();speelKnoop(w)},obspot(){D.ob=1;bewaar();dicht();DOE.tab('spotten')},
 opstap:opstapBlad,opstapnu:opstap,land(w){D.land=w;bewaar();$$('.landen button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===w))},
 uitklaar(){const u=klaarUit();if(D.uit.some(x=>x.id===u.id)){PIEP.klaar();toon(true);uitje(u.id,1)}else{toon(true);toast('Niets genoteerd. Volgende keer beter.')}},
 reset,resetvraag(w){$('#reset').innerHTML=resetHtml(w);$('#reset button').focus({preventScroll:true});if(w)$('#reset').scrollIntoView({block:'center'})},
 lijstf(w){lijstF=w;toon()},aantal(w){const z=D.z.find(x=>x.id===blad.id);z.n=Math.max(1,(z.n||1)+ +w);bewaar();$('#aantal').textContent=z.n},
 rij(w){const r=Q.st[Q.i].rij,i=r.indexOf(w);i<0?r.push(w):r.splice(i);quiz()},
 doorgaan(){quiz()},ververs(){location.reload()},kijk,kijkdicht:kijkDicht,zoom(){const r=$('.k-rol'),a=r.classList.toggle('in');if(a){r.scrollLeft=(r.scrollWidth-r.clientWidth)/2;r.scrollTop=(r.scrollHeight-r.clientHeight)/2}},
 gal(w){DOE.naar(w,'smooth')},jaarl(w){$('#jaar').innerHTML=jaarHtml(BIJ[blad.id],w);$(`[data-a=jaarl][data-w=${w}]`)?.focus({preventScroll:true})},
 jaarm(w){const l=w[0],i=+w.slice(1);$$('.jaar button').forEach(b=>b.classList.toggle('op',b.dataset.w===w));$('#jtop').innerHTML=`<b>${MND[i][0].toUpperCase()+MND[i].slice(1)}</b> in ${LAND[l]}: ${JAAR[blad.id][l][i]}% van de topmaand.`},
 duelmet(w){start({soort:'oefen',titel:'Oefen het verschil',ids:[w],st:[{t:'verschil',sp:w},...Array.from({length:6},()=>vraagDuel(BIJ[w]))]})},
 herhaal(){const l=schud(teHerhalen()).slice(0,12);if(l.length)start({soort:'herhaal',titel:'Opfrissen',ids:[],st:l.map(mengVraag)})},
 kies(w){if(Q.fase==='kies'){Q.gek=w;quiz()}},hoor(w){geluid(w,$(`[data-a=hoor][data-w=${w}]`))},
 verder(){stop();Q.i++;Q.gek=null;Q.pk=null;Q.af=null;Q.misp=0;Q.leg=[];Q.fase='kies';quiz();$('.qin')?.scrollTo(0,0)},
 stopquiz(){if(!Q||Q.i<2)return dicht();clearTimeout(flitsT);$('.qvoet').className='qvoet';$('.qvoet').innerHTML='<div><b>Toch stoppen?</b><p>Deze les begint dan de volgende keer opnieuw.</p></div><button class="kn" data-a="doorgaan">Ga door</button><button class="kn licht" data-a="sluit">Stoppen</button>'},
 vink(w){vliegNaar(w);zet({sp:w});if(tab==='welke'){ant={};vraagNu=null;tab=D.nu?'spotten':'lijst';if(!blad)toon(true)}else if(blad?.t==='soort')soort(w,blad.k)},
 vinkeigen(w){const b=D.z.find(z=>z.eigen?.toLowerCase()===w.toLowerCase());zet({eigen:b?b.eigen:w[0].toUpperCase()+w.slice(1)})},
 ooit(w){noteer({sp:w,t:0});DOE.naOoit(BIJ[w].nl);if(blad?.t==='soort')soort(w,blad.k)},ooiteigen(w){const n=w[0].toUpperCase()+w.slice(1);noteer({eigen:n,t:0});DOE.naOoit(n)},
 naOoit(n){toast(`${esc(n)} staat op je levenslijst.`);if(blad?.t==='erbij'){const y=$('.vel').scrollTop;erbijLijst();$('.vel').scrollTop=y}else if(!blad)toon()},
 soort(w){soort(w)},waarn(w){waarn(w)},
 kleed(w){blad.k=w;const v=BIJ[blad.sp],z=D.z.find(x=>x.id===blad.id);z.kl=KLN[w];bewaar();$('#kl').innerHTML=kleedKeus(v,w);if(!z.ft&&heeft(v,w))$('#fotovak').innerHTML=`<div class="toonstuk">${beeld(v,w)}</div>`;$(`#kl [data-w=${w}]`).focus({preventScroll:true})},
 gps(w){gps(w)},gpsweg(w){const z=D.z.find(x=>x.id===w);delete z.lat;delete z.lon;D.gps=false;bewaar();$('#gpsvak').innerHTML=gpsHtml(z)},
 wisz(w){const i=D.z.findIndex(z=>z.id===w),z=D.z[i];D.z.splice(i,1);DOE.laatst=z;bewaar();dicht();toast(`${esc(naamVan(z))} verwijderd.`,['Zet terug','terugz','1'])},
 terugz(){if(DOE.laatst){D.z.push(DOE.laatst);DOE.laatst=null;bewaar();$('#toast').innerHTML='';toon()}},export:exporteer,
 antw(w){const q=VR.find(x=>x.k===(vraagNu||VR.find(y=>!klaarMet(y.k)).k));if(q.max){const a=ant[q.k]||[];vraagNu=q.k;ant[q.k]=a.includes(w)?a.filter(x=>x!==w):[...a,w].slice(-q.max);if(!ant[q.k].length)delete ant[q.k];toon()}else{ant[q.k]=q.k==='maat'?+w:w;vraagNu=null;toon(true)}},
 volgende(){vraagNu=null;toon(true)},weetniet(){ant[vraagNu||VR.find(y=>!klaarMet(y.k)).k]=null;vraagNu=null;toon(true)},
 herzie(w){vraagNu=w;toon(true)},opnieuw(){ant=D.nu?{w:D.nu.land}:{};vraagNu=null;toon(true)}
};
const GELUIDJE={tab:'tab',kies:'kies',leg:'kies',rij:'kies',paar:'',controleer:'',hoor:'',vink:'',vinkeigen:'',piep:'',ooit:'',ooiteigen:'',opstapnu:'vlucht',uitklaar:'',klaarverder:'',verder:''};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled){if(b.dataset.a!=='terugz')$('#toast').innerHTML='';const a=b.dataset.a,g=GELUIDJE[a]??'tik';if(g)PIEP[g]();DOE[a](b.dataset.w)}else if(padOpen&&tab==='leren'&&!e.target.closest('.wolk')&&!$('#laag').firstChild){padOpen=null;leren()}});
document.addEventListener('error',e=>{if(e.target.tagName==='IMG'){e.target.classList.add('stuk')}},true);
document.addEventListener('input',e=>{const t=e.target;if(t.id==='zoek'){zoek=t.value;blad?.t==='erbij'?erbijLijst():treffers()}
 else if(t.dataset.uitpl){const u=D.uit.find(x=>x.id===t.dataset.uitpl);if(u){u.pl=t.value;bewaar()}}
 else if(t.dataset.veld&&blad?.t==='waarn'){const z=D.z.find(x=>x.id===blad.id);if(!z)return;if(t.dataset.veld==='t'){const n=new Date(t.value).getTime();if(n)z.t=n}else z[t.dataset.veld]=t.value;bewaar()}});
document.addEventListener('change',e=>{const f=e.target.files?.[0];if(!f)return;if(e.target.id==='w-foto')fotoErin(blad.id,f);if(e.target.id==='imp')importeer(f)});
document.addEventListener('pointerdown',()=>document.body.classList.remove('kb'),true);document.addEventListener('keydown',e=>{if(e.key==='Tab')document.body.classList.add('kb');if(e.key==='Enter'&&e.target.id==='zoek')e.target.blur();if(e.key==='Escape'&&$('#laag').innerHTML)dicht();
 if(e.key==='Tab'&&$('#laag').firstChild){const f=$$('#laag button:not([disabled]),#laag a,#laag input,#laag textarea').filter(x=>x.offsetParent);if(!f.length)return;const i=f.indexOf(document.activeElement);if(e.shiftKey?i<=0:i===f.length-1||i<0){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}}});
if(!NU[D.land])D.land='n';
const uitHash=()=>{let h=location.hash.slice(1);h={gids:'lijst',jij:'leren',spelen:'leren'}[h]||h;if((TABS[h]||h==='welke')&&h!==tab){tab=h;toon(true)}};
addEventListener('hashchange',uitHash);
if(D.z.length||Object.keys(D.l).length)D.ob=1;
landschap();requestAnimationFrame(vlieg);
if(D.nu)tab='spotten';toon();verschijn($('#app'));uitHash();naarNu();if(!D.ob)welkom();
setInterval(()=>{const e=$('#duur');if(e&&D.nu)e.textContent=duur(Date.now()-D.nu.t)+' onderweg'},3e4);
// melding als er een nieuwe versie op de site staat, ook als de app open bleef
let keek=Date.now();async function versie(){if(!navigator.onLine)return;try{const t=await (await fetch(TREK.sw,{cache:'no-store'})).text(),v=t.match(/const V="([\d.]+)"/)?.[1];if(v&&v!==TREK.v)toast('Er is een nieuwe versie van Trek.',['Ververs','ververs','1'])}catch(e){}}
setTimeout(versie,6000);document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(!Q&&!blad&&!zoek)toon();if(Date.now()-keek>6e5){keek=Date.now();versie()}});
setTimeout(haalAlles,2500);
if(opslagStuk)toast('Je browser bewaart niets. Zet privémodus uit om je vogels te bewaren.');
if('serviceWorker' in navigator)navigator.serviceWorker.register(TREK.sw,{scope:TREK.scope}).catch(()=>{});
}
