{
'use strict';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BIJ=Object.fromEntries(VOGELS.map(v=>[v.id,v]));
const dagStr=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const DAG=864e5,schud=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const mv=(n,e,m)=>`${n} ${n===1?e:m}`;

/* ---------- opslag ---------- */
const SLEUTEL='trek-v1',LEEG=()=>({v:1,z:[],l:{},dag:{},zk:{zg:0,zf:0,gg:0,gf:0},mys:null,plek:'',gps:false,hint:false,pt:0,rec:{},mis:{},bd:[],land:'n',pad:{},dp:{},rust:{},str:{n:0,last:'',best:0,vrij:1},dt:null,doel:80,piep:true,ob:0});
let D=LEEG(),opslagStuk=false;
try{const r=localStorage.getItem(SLEUTEL);if(r)D={...D,...JSON.parse(r)}}catch(e){opslagStuk=true}
function bewaar(){try{localStorage.setItem(SLEUTEL,JSON.stringify(D))}catch(e){opslagStuk=true;toast('Bewaren lukt niet: de opslag van je telefoon is vol of staat uit.')}}
navigator.storage?.persist?.().catch(()=>{});
const FOTO={
 db:null,open(){return this.db||=new Promise((ok,nee)=>{const q=indexedDB.open('trek-fotos',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>ok(q.result);q.onerror=()=>nee(q.error)})},
 async doe(m,f){const db=await this.open();return new Promise((ok,nee)=>{const t=db.transaction('f',m),q=f(t.objectStore('f'));t.oncomplete=()=>ok(q.result);t.onerror=()=>nee(t.error)})},
 zet(k,b){return this.doe('readwrite',s=>s.put(b,k))},haal(k){return this.doe('readonly',s=>s.get(k))},weg(k){return this.doe('readwrite',s=>s.delete(k))}
};

/* ---------- gegevens afleiden ---------- */
const STOPS=[
 {r:'n',naam:'Friesland',land:'Nederland',t:'Je thuisbasis. Fris op wat je kent, let nu op vrouwtjes en jonge vogels.'},
 {r:'e',naam:'Extremadura',land:'Spanje',t:'Steeneiken, steppe en rijstvelden. Hier tankt de grutto bij.'},
 {r:'m',naam:'Souss-Massa',land:'Marokko',t:'Tussen Atlas, oceaan en woestijn.'},
 {r:'s',naam:'Djoudj',land:'Senegal',t:'De delta van de Senegalrivier. Einde van de reis, begin van de regentijd.'}];
STOPS[3].t='De delta van de Senegalrivier, het winterverblijf van de grutto.';
const WAAR={n:'Nederland',e:'Extremadura',m:'Marokko',s:'Senegal'};
const LESSEN=STOPS.flatMap(s=>{const v=VOGELS.filter(x=>x.r===s.r),u=[];for(let i=0;i<v.length;i+=5)u.push({r:s.r,n:i/5+1,ids:v.slice(i,i+5).map(x=>x.id)});return u});
const niv=id=>D.l[id]?.n||0,geleerd=id=>niv(id)>=2,gezien=id=>D.z.some(z=>z.sp===id),keer=id=>D.z.filter(z=>z.sp===id).length;
const lesKlaar=l=>l.ids.every(geleerd),naamVan=z=>BIJ[z.sp]?.nl||z.eigen||'Onbekend';
const teHerhalen=()=>VOGELS.filter(v=>geleerd(v.id)&&(D.l[v.id].d||0)<=Date.now());
const huidigeStop=()=>{const i=STOPS.findIndex(s=>LESSEN.some(l=>l.r===s.r&&!lesKlaar(l)));return i<0?3:i};
const soortenGezien=()=>new Set(D.z.map(z=>z.sp||'eigen:'+z.eigen.toLowerCase())).size;
const WACHT=[0,1,1,3,8,21];
function leerpunt(id,goed){const l=D.l[id]||={n:0,d:0};l.n=goed?Math.min(5,l.n+1):Math.max(0,l.n-1);l.d=Date.now()+WACHT[l.n]*DAG}
function dagpunt(n=1){const k=dagStr();D.dag[k]=(D.dag[k]||0)+n;streakBij()}
const GROOT=[[14,'een roodborst'],[22,'een spreeuw'],[30,'een merel of iets groter'],[37,'een stadsduif'],[50,'een kraai'],[66,'een wilde eend of kleine gans'],[105,'een blauwe reiger of ooievaar'],[999,'groter dan een blauwe reiger']];
const groot=cm=>{const g=GROOT.find(g=>cm<=g[0]);return g[0]===999?g[1]:'ongeveer als '+g[1]};

/* ---------- iconen ---------- */
const I=(d,x='')=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${d}</svg>`;
const IC={reis:I('<path d="M6 19c0-5 12-4 12-9 0-3-3-4-6-4"/><circle cx="6" cy="19" r="1.8"/><path d="M14.500 3L11.500 6l3 3"/>'),spot:I('<circle cx="7" cy="16" r="4"/><circle cx="17" cy="16" r="4"/><path d="M11 15.500q1-.8 2 0M3.500 14L6 6h3l1.500 8M20.500 14L18 6h-3l-1.500 8"/>'),gids:I('<rect x="4" y="5" width="11" height="15" rx="2"/><path d="M9 2.500h9a2 2 0 0 1 2 2V16"/>'),zoek:I('<circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21M9.200 9.300a1.900 1.900 0 1 1 2.500 2c-.5.2-.7.5-.7 1.100M11 14.600v.05"/>'),v:I('<path d="M5 12.500l4.500 4.500L19 7"/>'),x:I('<path d="M6 6l12 12M18 6L6 18"/>'),plus:I('<path d="M12 5v14M5 12h14"/>'),ik:I('<circle cx="12" cy="8" r="4"/><path d="M4.500 20c1-4.500 4-6.500 7.500-6.500s6.500 2 7.500 6.500"/>'),pijl:I('<path d="M7 17L17 7M8.500 7H17v8.500"/>'),pin:I('<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.400"/>'),foto:I('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.400"/>'),weg:I('<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>'),glas:I('<circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/>'),speel:I('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'),slot:I('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),spel:I('<path d="M13 2.500L5 14h6l-1 7.500L19 10h-6.500z"/>'),vlam:I('<path d="M12 2.500c.8 4 5.500 6 5.500 11.500a5.500 5.500 0 0 1-11 0c0-2.200 1-3.700 2.200-4.800.3 1.600 1 2.300 1.800 2.600C10 8 10.500 5 12 2.500z" fill="currentColor"/>'),doel:I('<path d="M13 2.500L5 14h6l-1 7.500L19 10h-6.500z" fill="currentColor"/>'),ster:I('<path d="M12 3l2.700 5.700 6.200.8-4.600 4.300 1.200 6.200L12 17l-5.500 3 1.200-6.200L3.100 9.500l6.200-.8z" fill="currentColor"/>'),boek:I('<path d="M12 6c-2-1.500-5-2-8-1.500V18c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V4.500c-3-.5-6 0-8 1.500zM12 6v13.500"/>'),kaartje:I('<rect x="5" y="3.500" width="14" height="17" rx="2"/><path d="M8.500 16h7"/>'),loep:I('<circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/>'),beker:I('<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4.500c0 3 1.500 4.500 3.700 4.500M16 6h3.500c0 3-1.500 4.500-3.700 4.500M12 14v4M8.500 20h7"/>'),terug:I('<path d="M15 5l-7 7 7 7"/>')};

/* ---------- beeld, kaarten en geluid ---------- */
const RL={LC:'Niet bedreigd',NT:'Bijna bedreigd',VU:'Kwetsbaar',EN:'Bedreigd',CR:'Ernstig bedreigd',NE:'Niet beoordeeld'};
const nr=v=>String(VOGELS.indexOf(v)+1).padStart(3,'0');
const heeft=(v,k)=>!!FOTOS[v.id]?.[k];
const src=(v,k='m',klein)=>`${TREK.app}fotos/${v.id}-${k}${klein?'-s':''}.webp`;
const beeld=(v,k='m',klein,alt='')=>heeft(v,k)?`<img src="${src(v,k,klein)}" alt="${esc(alt)}" ${klein?'loading="lazy"':`style="object-position:${FOTOS[v.id][k].x}% ${FOTOS[v.id][k].y}%"`} decoding="async" draggable="false">`:'<span class="geen">Geen foto</span>';
const EIGEN={}; // id van de soort -> blob-url van je eigen foto
const eigenWaarn=id=>D.z.filter(z=>z.sp===id&&z.ft).sort((a,b)=>b.t-a.t)[0];
async function laadEigen(){for(const v of VOGELS){const z=eigenWaarn(v.id);if(!z){if(EIGEN[v.id]){URL.revokeObjectURL(EIGEN[v.id].u);delete EIGEN[v.id]}continue}if(EIGEN[v.id]?.z===z.id&&EIGEN[v.id].n===z.ft)continue;try{const b=await FOTO.haal(z.id);if(b)EIGEN[v.id]={u:URL.createObjectURL(b),z:z.id,n:z.ft}}catch(e){}}
 $$('[data-kaart]').forEach(e=>{const g=EIGEN[e.dataset.kaart],i=$('img',e);if(g&&i&&e.classList.contains('kl')){i.src=g.u;e.classList.add('eig')}});for(const g of Object.values(EIGEN)){const i=$(`[data-z="${CSS.escape(g.z)}"] img`);if(i)i.src=g.u}}
const fase=v=>gezien(v.id)?'kl':geleerd(v.id)?'zw':'dicht';
function kaart(v,o={}){const f=o.fase||fase(v),k=o.k||'m',g=f==='kl'&&!o.k&&EIGEN[v.id],rl=v.rl;
 return `<div class="kaart rl-${rl} ${f} ${g?'eig':''} ${o.groot?'groot':''}" data-kaart="${v.id}"><div class="k-beeld">${g?`<img src="${g.u}" alt="">`:beeld(v,k,!o.groot,o.alt)}</div>
 <span class="k-rl" title="Rode Lijst: ${RL[rl]}">${rl}</span><span class="k-nr">${nr(v)}</span>${f==='dicht'&&!o.groot?`<span class="k-slot">${IC.slot}</span>`:''}
 <div class="k-voet">${o.stil?'<b>&nbsp;</b>':`<b>${v.nl}</b><i>${v.sci}</i>`}</div></div>`}
let AC,speler,spelend=null;
async function geluid(id,knop){const v=BIJ[id];if(speler){const zelfde=spelend===id;try{speler.stop()}catch(e){}speler=null;spelend=null;$$('.speelt').forEach(b=>b.classList.remove('speelt'));if(zelfde)return}
 try{AC||=new (window.AudioContext||window.webkitAudioContext)();AC.resume();spelend=id;knop?.classList.add('speelt');const b=await (await fetch(`${TREK.app}geluid/${id}.mp3`)).arrayBuffer(),d=await AC.decodeAudioData(b);if(spelend!==id)return;speler=AC.createBufferSource();speler.buffer=d;speler.connect(AC.destination);speler.onended=()=>{if(spelend===id){spelend=null;speler=null;$$('.speelt').forEach(b=>b.classList.remove('speelt'))}};speler.start()}
 catch(e){spelend=null;knop?.classList.remove('speelt');toast(`Het geluid van de ${laag(v)} kon niet worden geladen.`)}}
const stop=()=>{if(speler){try{speler.stop()}catch(e){}speler=null}spelend=null};
const laag=v=>v.nl.toLowerCase().replace(/^(afr|eur|iber|sen)/,x=>x[0].toUpperCase()+x.slice(1));

/* ---------- toestand en tekenen ---------- */
let tab='leren',zoek='',gebied='',gidsF='alles',ant={},vraagNu=null,Q=null,blad=null,toastT;
const uit=(h,el=$('#app'))=>{el.innerHTML=h};
function nav(){$('#nav').innerHTML=[['leren','Leren',IC.reis],['spelen','Spelen',IC.spel],['spotten','Spotten',IC.spot],['gids','Album',IC.gids],['jij','Jij',IC.ik]].map(([k,n,i])=>`<button data-a="tab" data-w="${k}" ${tab===k||tab==='welke'&&k==='spotten'?'aria-current="page"':''}>${i}<span>${n}</span></button>`).join('')}
function toon(omhoog){document.body.dataset.tab=tab;nav();({leren,jij,spelen,spotten,gids,welke})[tab]();laadEigen();missieCheck();badgeCheck();if(omhoog)scrollTo(0,0)}
function toast(t,actie){clearTimeout(toastT);$('#toast').innerHTML=`<div><span>${esc(t)}</span>${actie?`<button data-a="${actie[1]}" data-w="${esc(actie[2])}">${actie[0]}</button>`:''}</div>`;toastT=setTimeout(()=>$('#toast').innerHTML='',actie?7000:3500)}

function mysterie(d=new Date()){const n=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAG);return VOGELS[(n*17+11)%VOGELS.length]}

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


function mysSpel(){const v=mysterie(),c=[['Leefgebied',`${v.h.map(h=>HAB[h]).join('. ')}. Formaat: ${groot(v.cm)}.`],['Geluid',v.s],['Weetje',v.ft[1]],['Uiterlijk',v.m]].filter(x=>!verklapt(x[1],v));
 const af=D.mys?.d===dagStr()?D.mys:null;blad={t:'mys',n:blad?.t==='mys'?blad.n:1,o:blad?.o};const n=af?c.length:Math.min(blad.n,c.length);
 const op=blad.o||(blad.o=[...VOGELS].filter(x=>x===v||lijkt(x,v)>=2).sort((a,b)=>(b===v)-(a===v)||lijkt(b,v)-lijkt(a,v)).slice(0,8).sort((a,b)=>a.nl.localeCompare(b.nl)).map(x=>x.id));
 vel(`<div class="toonstuk mysb s${af?9:n}">${beeld(v)}</div><h2>${af?v.nl:'Wie ben ik?'}</h2><ol class="hints">${c.slice(0,n).map(x=>`<li><b>${x[0]}</b>${x[1]}</li>`).join('')}</ol>${af?`<p>${af.ok?`Opgelost met ${mv(af.n,'aanwijzing','aanwijzingen')}.`:'Morgen een nieuwe kans.'}</p><button class="kn" data-a="soort" data-w="${v.id}">Bekijk de kaart</button>`:`${n<c.length?`<button class="kn licht" data-a="meerhint">Nog een aanwijzing</button>`:''}<div class="opties klein">${op.map(id=>`<button data-a="raad" data-w="${id}">${BIJ[id].nl}</button>`).join('')}</div>`}`,'Mysterievogel')}

/* ---------- spotten ---------- */
const GEB=[['','Overal'],['n','Nederland'],['e','Spanje'],['m','Marokko'],['s','Senegal']];
const chips=(l,nu,a)=>`<div class="chips">${l.map(([k,n])=>`<button data-a="${a}" data-w="${k}" aria-pressed="${k===nu}">${n}</button>`).join('')}</div>`;
const tijd=t=>new Date(t).toLocaleTimeString('nl-NL',{hour:'2-digit',minute:'2-digit'}),datum=t=>new Date(t).toLocaleDateString('nl-NL',{day:'numeric',month:'long',year:'numeric'});
const kz=z=>({vrouw:'v',juveniel:'j',kuiken:'k'}[z.kl]||'m');
const plaatje=z=>{const v=BIJ[z.sp],e=EIGEN[z.sp];return `<span class="pl" data-z="${z.id}">${z.ft&&e?.z===z.id?`<img src="${e.u}" alt="">`:v?beeld(v,heeft(v,kz(z))?kz(z):'m',1):`<span class="eigen">${esc((z.eigen||'?')[0].toUpperCase())}</span>`}</span>`};
function spotten(){
 const van=D.z.filter(z=>z.t&&dagStr(new Date(z.t))===dagStr()).sort((a,b)=>b.t-a.t),oud=D.z.filter(z=>z.t&&!van.includes(z)).sort((a,b)=>b.t-a.t);
 uit(`<header class="top"><div><h1>Spotten</h1><p><b>${soortenGezien()}</b> ${soortenGezien()===1?'soort':'soorten'} op je lijst, <b>${van.length}</b> vandaag</p></div>
 <label class="zoek">${IC.glas}<input id="zoek" type="search" placeholder="Wat zie je?" value="${esc(zoek)}" autocomplete="off" autocorrect="off" aria-label="Zoek een vogel om af te vinken"></label><button class="hulp" data-a="tab" data-w="welke">${IC.zoek}<span><b>Welke vogel is dit?</b><small>Beantwoord een paar vragen, dan zoeken we mee</small></span>${IC.pijl}</button></header>
 <div class="wrap">${missieHtml()}${van.length?`<section class="vandaag"><h2>Vandaag</h2><div class="strook">${van.map(z=>`<button data-a="waarn" data-w="${z.id}">${plaatje(z)}<b>${esc(naamVan(z))}</b><small>${tijd(z.t)}${z.pl?', '+esc(z.pl):''}</small></button>`).join('')}</div></section>`:''}
 <section><h2>Alle soorten</h2>${chips(GEB,gebied,'gebied')}<div class="lijst" id="lijst"></div></section>
 ${oud.length?`<section class="logboek"><h2>Logboek</h2><ul>${oud.slice(0,60).map(z=>`<li><button data-a="waarn" data-w="${z.id}">${plaatje(z)}<span><b>${esc(naamVan(z))}</b><small>${datum(z.t)}${z.pl?', '+esc(z.pl):''}</small></span></button></li>`).join('')}</ul></section>`:''}</div>`);lijst()}
function lijst(){const el=$('#lijst');if(!el)return;const q=zoek.trim().toLowerCase();
 const rang=v=>{const n=v.nl.toLowerCase();return n.startsWith(q)?0:n.split(' ').some(w=>w.startsWith(q))?1:2};
 let l=VOGELS.filter(v=>(!gebied||v.w.includes(gebied))&&(!q||(v.nl+' '+v.sci).toLowerCase().includes(q)));l.sort((a,b)=>q?rang(a)-rang(b)||a.nl.localeCompare(b.nl):a.nl.localeCompare(b.nl));
 const eig=[...new Set(D.z.filter(z=>z.eigen).map(z=>z.eigen))].filter(e=>!q||e.toLowerCase().includes(q)),precies=l.some(v=>v.nl.toLowerCase()===q)||eig.some(e=>e.toLowerCase()===q);
 el.innerHTML=`<ul>${l.map(v=>{const n=keer(v.id);return `<li><button class="wie" data-a="soort" data-w="${v.id}">${beeld(v,'m',1)}<span><b>${v.nl}</b><small>${n?`${n}× gezien`:geleerd(v.id)?'Geleerd, nog niet gezien':`<i>${v.sci}</i>`}</small></span></button><button class="vink ${n?'al':''}" data-a="vink" data-w="${v.id}" aria-label="${v.nl} gezien">${n?IC.v:IC.plus}</button></li>`}).join('')}
 ${eig.map(e=>`<li><span class="wie"><span class="eigen">${esc(e[0].toUpperCase())}</span><span><b>${esc(e)}</b><small>Eigen soort, ${D.z.filter(z=>z.eigen===e).length}× gezien</small></span></span><button class="vink al" data-a="vinkeigen" data-w="${esc(e)}" aria-label="${esc(e)} gezien">${IC.v}</button></li>`).join('')}</ul>
 ${q&&!precies?`<button class="kn ${l.length?'licht':''}" data-a="vinkeigen" data-w="${esc(zoek.trim())}">"${esc(zoek.trim())}" zelf toevoegen</button>`:''}${q?'':`<p class="tel">Staat je vogel er niet tussen? Typ zijn naam hierboven en voeg hem zelf toe.</p>`}<button class="kn licht" data-a="tab" data-w="welke">Ik weet niet welke het is</button>`}
function noteer(o){const z={id:'z'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),t:Date.now(),pl:'',no:'',kl:'',...o};const vp=veldpunten(),nieuw=!D.z.some(x=>o.sp?x.sp===o.sp:x.eigen===o.eigen);if(z.t)z.pl=(D.z.some(x=>x.t&&dagStr(new Date(x.t))===dagStr())?D.plek:'')||'';D.z.push(z);bewaar();
 if(D.gps&&z.t)gps(z.id,true);if(z.t){dp(veldpunten()-vp);dagpunt();dagt().spot++;bewaar()}missieCheck();const x=dagCheck();if(x)toast('Dagopdracht gehaald: 20 punten.');return [z,nieuw]}
function gps(id,stil){if(!navigator.geolocation)return stil||toast('Je telefoon geeft hier geen locatie door.');
 navigator.geolocation.getCurrentPosition(p=>{const z=D.z.find(x=>x.id===id);if(!z)return;z.lat=+p.coords.latitude.toFixed(5);z.lon=+p.coords.longitude.toFixed(5);D.gps=true;bewaar();const e=$('#gpsvak');if(e&&blad?.id===id)e.innerHTML=gpsHtml(z);},()=>{if(!stil)toast('Geen locatie. Geef toestemming in Instellingen of probeer het buiten opnieuw.')},{enableHighAccuracy:true,timeout:12000,maximumAge:60000})}
const gpsHtml=z=>z.lat!=null?`<a href="https://maps.apple.com/?q=${encodeURIComponent(naamVan(z))}&ll=${z.lat},${z.lon}" target="_blank" rel="noopener">${IC.pin} Bekijk op de kaart</a><button data-a="gpsweg" data-w="${z.id}">Wis plek</button>`:`<button data-a="gps" data-w="${z.id}">${IC.pin} Bewaar mijn locatie</button>`;


/* ---------- bladen ---------- */
function vel(h,label,kl=''){document.body.classList.add('vast');const was=$('.vel');$('#laag').innerHTML=`<div class="achter" data-a="sluit"></div><div class="vel ${kl} ${was?'':'in'}" role="dialog" aria-modal="true" aria-label="${esc(label)}" tabindex="-1"><button class="rond dicht-k" data-a="sluit" aria-label="Sluiten">${IC.x}</button>${h}</div>`;$('.vel').focus({preventScroll:true})}
const KL=[['m','Man'],['v','Vrouw'],['j','Juveniel'],['k','Kuiken']],KLN={m:'',v:'vrouw',j:'juveniel',k:'kuiken'};
const HAB={weide:'Weiland',moeras:'Moeras en riet',kust:'Kust en wad',akker:'Akkers',heide:'Heide',stad:'Stad en dorp',water:'Open water',droog:'Droog, steppe of savanne',rivier:'Rivieroever',bos:'Bos en bomen',berg:'Berg en rots'};
const kleedKeus=(v,k)=>`<div class="kleden" role="group" aria-label="Kleed">${KL.map(([c,n])=>`<button data-a="kleed" data-w="${c}" aria-pressed="${c===k}">${c==='m'&&!heeft(v,'v')&&!v.pf?'Volwassen':n}</button>`).join('')}</div>${tekstVan(v,k)?`<div class="kleedtip">${heeft(v,k)?beeld(v,k,1):''}<p>${tekstVan(v,k)}</p></div>`:''}`;
const hoorHtml=v=>v.snd?`<button class="hoor" data-a="hoor" data-w="${v.id}">${IC.speel} Beluister</button><a class="credit" href="${esc(v.snd.p)}" target="_blank" rel="noopener">Opname: ${esc(v.snd.a)}, ${esc(v.snd.l)}</a>`:`<a href="https://xeno-canto.org/explore?query=${encodeURIComponent(v.sci)}" target="_blank" rel="noopener">Beluister op xeno-canto</a>`;
function waarn(id,vers){const z=D.z.find(x=>x.id===id);if(!z)return dicht();const v=BIJ[z.sp],k=kz(z);blad={t:'waarn',id,k,sp:z.sp,vers};
 const n=soortenGezien(),i=v?(D.z.filter(x=>x.sp===z.sp).length-1)%v.ft.length:0,lt=t=>{const d=new Date(t);return dagStr(d)+'T'+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
 vel(`${vers&&v?`<div class="onthul ${vers.nieuw?'nieuw':''}"><p>${vers.nieuw?`Nieuwe soort, nummer ${n} op je lijst`:vers.foto?'Jouw foto, jouw kaart':'Genoteerd'}</p>${kaart(v,{groot:1,fase:'kl'})}</div>`:`<div class="v-kop"><h2>${esc(naamVan(z))}</h2>${v?`<p class="lat">${v.sci}</p>`:''}</div>`}
 ${v?`<h3>Welk kleed zag je?</h3><div id="kl">${kleedKeus(v,k)}</div>`:''}
 <label class="kn fotokn" for="w-foto">${IC.foto} <span>${z.ft?'Andere foto kiezen':'Zet je eigen foto op de kaart'}</span><input id="w-foto" type="file" accept="image/*"></label><div id="fotovak"></div>
 <div class="velden"><label for="w-pl">Plek<input id="w-pl" data-veld="pl" value="${esc(z.pl)}" placeholder="Bijvoorbeeld Lauwersmeer" autocomplete="off"></label><div class="gps" id="gpsvak">${gpsHtml(z)}</div>
 <label for="w-t">Wanneer<input id="w-t" data-veld="t" type="datetime-local" value="${z.t?lt(z.t):''}"></label>
 <label for="w-no">Notitie<textarea id="w-no" data-veld="no" rows="2" placeholder="Gedrag, aantal, met wie">${esc(z.no)}</textarea></label></div><button class="wis" data-a="wisz" data-w="${id}">${IC.weg} Waarneming verwijderen</button>
 ${v?`<p class="weet"><b>Wist je dat?</b> ${v.ft[i]}</p>`:''}
 <div class="acties plak"><button class="kn" data-a="sluit">Klaar</button>${v?`<button class="kn licht" data-a="soort" data-w="${v.id}">Alles over deze soort</button>`:''}</div>`,naamVan(z));
 if(z.ft)FOTO.haal(id).then(b=>{const e=$('#fotovak');if(b&&e&&blad?.id===id&&!$('.onthul')){const u=URL.createObjectURL(b),i=new Image();i.src=u;i.alt='Jouw foto';i.onload=()=>URL.revokeObjectURL(u);e.append(i)}}).catch(()=>{});laadEigen()}
async function fotoErin(id,file){try{const im=await createImageBitmap(file).catch(()=>new Promise((ok,nee)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=nee;i.src=URL.createObjectURL(file)}));const s=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));await FOTO.zet(id,b);const z=D.z.find(x=>x.id===id);if(z){z.ft=Date.now();bewaar();await laadEigen();waarn(id,{nieuw:0,foto:1})}}catch(e){toast('Deze foto kon niet worden bewaard.')}}

function dicht(){if(kijkDicht())return;sprintStop();Q=null;blad=null;stop();clearTimeout(flitsT);$('#laag').innerHTML='';document.body.classList.remove('vast');toon()}
const b64=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});
async function exporteer(){const fotos={};for(const z of D.z.filter(z=>z.ft)){try{const b=await FOTO.haal(z.id);if(b)fotos[z.id]=await b64(b)}catch(e){}}
 const f=new File([JSON.stringify({app:'trek',d:D,fotos})],`trek-${dagStr()}.json`,{type:'application/json'});
 if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)}
async function importeer(f){try{const j=JSON.parse(await f.text());if(j.app!=='trek'||!Array.isArray(j.d?.z)||typeof j.d.l!=='object')throw 0;
 const heb=new Set(D.z.map(z=>z.id)),ok=j.d.z.filter(z=>z&&/^z[a-z0-9]+$/.test(z.id)&&(BIJ[z.sp]||z.eigen)&&!heb.has(z.id)).map(z=>({id:z.id,t:+z.t||0,sp:BIJ[z.sp]?z.sp:undefined,eigen:BIJ[z.sp]?undefined:String(z.eigen),pl:String(z.pl||''),no:String(z.no||''),kl:String(z.kl||''),ft:!!z.ft,...(Number.isFinite(z.lat)&&Number.isFinite(z.lon)?{lat:z.lat,lon:z.lon}:{})}));
 D.z.push(...ok);for(const [id,l] of Object.entries(j.d.l))if(BIJ[id]&&(+l.n||0)>niv(id))D.l[id]={n:Math.min(5,+l.n),d:+l.d||0};for(const [k,n] of Object.entries(j.d.dag||{}))if(/^\d{4}-\d\d-\d\d$/.test(k))D.dag[k]=Math.max(D.dag[k]||0,+n||0);
 for(const z of ok)if(z.ft&&/^data:image\/jpeg;base64,/.test(j.fotos?.[z.id]||''))await FOTO.zet(z.id,await (await fetch(j.fotos[z.id])).blob()).catch(()=>{});
 const d=j.d;D.pt=Math.max(D.pt,+d.pt||0);for(const [k,n] of Object.entries(d.pad||{}))if(PAD.some(x=>x.id===k))D.pad[k]=Math.max(D.pad[k]||0,Math.min(3,+n||0));for(const [k,n] of Object.entries(d.dp||{}))if(/^\d{4}-\d\d-\d\d$/.test(k))D.dp[k]=Math.max(D.dp[k]||0,+n||0);for(const k in d.rust||{})if(/^\d{4}-\d\d-\d\d$/.test(k))D.rust[k]=1;if(d.str&&/^\d{4}-\d\d-\d\d$/.test(d.str.last)&&(!D.str.last||d.str.last>D.str.last||(d.str.last===D.str.last&&+d.str.n>D.str.n)))D.str={n:+d.str.n||0,last:d.str.last,best:Math.max(+d.str.best||0,D.str.best),vrij:Math.min(2,+d.str.vrij||0)};else streakStart();if(DOELEN.some(x=>x[0]===d.doel))D.doel=d.doel;for(const [k,n] of Object.entries(d.rec||{}))if(k in SPEL&&+n>=0)D.rec[k]=Math.max(D.rec[k]||0,+n);for(const [k,l] of Object.entries(d.mis||{}))if(/^\d{4}-\d\d-\d\d[nems]$/.test(k)&&Array.isArray(l))D.mis[k]=[...new Set([...(D.mis[k]||[]),...l.filter(x=>[0,1,2].includes(x))])].sort();for(const b of d.bd||[])if(BADGES.some(x=>x[0]===b)&&!D.bd.includes(b))D.bd.push(b);if(d.zk&&!(D.zk.zg+D.zk.zf+D.zk.gg+D.zk.gf))for(const k in D.zk)D.zk[k]=+d.zk[k]||0;
 bewaar();dicht();toast(`Teruggezet: ${mv(ok.length,'nieuwe waarneming','nieuwe waarnemingen')}.`)}catch(e){toast('Dit is geen geldige back-up van Trek.')}}


/* ---------- offline ---------- */
let off={n:0,t:0};
const offTekst=()=>!('serviceWorker' in navigator)||!self.caches?'Offline gebruik kan niet in deze browser.':off.t&&off.n>=off.t?'Alle foto\'s en geluiden staan op je telefoon. Je kunt zonder bereik op pad.':off.t?`Foto's en geluiden worden opgeslagen: ${off.n} van ${off.t}. Laat de app even open.`:'Wordt voorbereid.';
async function haalAlles(){if(!self.caches||!('serviceWorker' in navigator))return;try{const c=await caches.open('trekmedia-1'),l=VOGELS.flatMap(v=>[...Object.keys(FOTOS[v.id]||{}).flatMap(k=>[src(v,k),src(v,k,1)]),...(v.snd?[`${TREK.app}geluid/${v.id}.mp3`]:[])]);off.t=l.length;const heb=new Set((await c.keys()).map(r=>r.url));const rest=l.filter(u=>!heb.has(new URL(u,location).href));off.n=l.length-rest.length;
 await Promise.all([1,2,3].map(async()=>{let u;while(u=rest.shift()){try{const r=await fetch(u);if(r.ok){await c.put(u,r);off.n++;const e=$('#offl');if(e)e.textContent=offTekst()}}catch(e){return}}}))}catch(e){}}

/* ---------- album ---------- */
function gids(){const f={alles:()=>1,gezien:v=>gezien(v.id),geleerd:v=>geleerd(v.id)&&!gezien(v.id),open:v=>!gezien(v.id)&&!geleerd(v.id)}[gidsF],eig=[...new Set(D.z.filter(z=>z.eigen).map(z=>z.eigen))];
 const gz=VOGELS.filter(v=>gezien(v.id)).length;
 uit(`<header class="top"><div><h1>Album</h1><p><b>${gz}</b> van ${VOGELS.length} in kleur</p></div>${chips([['alles','Alles'],['gezien','In kleur'],['geleerd','Zwart-wit'],['open','Onbekend']],gidsF,'gidsf')}</header>
 <div class="wrap">${gz+VOGELS.filter(v=>geleerd(v.id)).length?'':`<p class="uitleg">Leer een vogel en zijn kaart wordt zwart-wit. Zie hem buiten en hij krijgt kleur. Zet er je eigen foto op en hij is echt van jou.</p>`}${STOPS.map(s=>{const a=VOGELS.filter(v=>v.r===s.r),l=a.filter(f);return l.length?`<section class="blok"><h2>${s.naam}<small>${a.filter(v=>gezien(v.id)).length}/${a.length}</small></h2><div class="raster">${l.map(v=>`<button data-a="soort" data-w="${v.id}" aria-label="${v.nl}, ${{kl:'gezien',zw:'geleerd',dicht:'nog onbekend'}[fase(v)]}">${kaart(v)}</button>`).join('')}</div></section>`:''}).join('')}
 ${eig.length&&['alles','gezien'].includes(gidsF)?`<section class="blok"><h2>Zelf toegevoegd</h2><div class="raster">${eig.map(e=>`<button data-a="waarn" data-w="${D.z.find(z=>z.eigen===e).id}"><div class="kaart rl-LC kl"><div class="k-beeld"><span class="eigen">${esc(e[0].toUpperCase())}</span></div><div class="k-voet"><b>${esc(e)}</b><i>${D.z.filter(z=>z.eigen===e).length}× gezien</i></div></div></button>`).join('')}</div></section>`:''}
 ${gidsF!=='alles'&&!VOGELS.some(f)?`<p class="uitleg">${gidsF==='gezien'?'Nog niets gezien. Vink je eerste vogel af bij Spotten.':gidsF==='geleerd'?'Hier komen vogels die je kent, maar nog moet vinden.':'Je kent ze allemaal.'}</p>`:''}</div>`)}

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
const GEZICHT={n:'grutto',e:'bijeneter',m:'flamingo',s:'zeearend'};
function week(){const nu=new Date(),ma=new Date(nu);ma.setDate(nu.getDate()-(nu.getDay()+6)%7);return 'mdwdvzz'.split('').map((l,i)=>{const d=new Date(ma);d.setDate(ma.getDate()+i);return {l,aan:!!D.dag[dagStr(d)],nu:dagStr(d)===dagStr(nu)}})}
function start(q){sprintStop();Q={i:0,goed:0,fout:[],gek:null,fase:'kies',pt:0,reeks:0,top:0,t0:Date.now(),n:q.st.filter(s=>!GEENVRAAG.includes(s.t)).length,...q};blad=null;R=null;quiz()}
/* ---------- score, rang, badges ---------- */
// Punten voor waarnemingen worden steeds uit je lijst berekend, zodat wissen en terugzetten altijd klopt.
const RANG=[[0,'Donskuiken'],[150,'Vliegvlug'],[500,'Eerste winter'],[1200,'Trekvogel'],[2500,'Pleisteraar'],[4500,'Langeafstandsvlieger'],[7500,'Routekenner'],[12000,'Meester van de trek']];
function veldpunten(){const s={};let p=0;for(const z of D.z){const k=z.sp||'eigen:'+(z.eigen||'').toLowerCase(),e=s[k]||(s[k]=new Set());if(!e.size)p+=z.sp?100:40;else if(z.t&&!e.has(dagStr(new Date(z.t))))p+=20;e.add(z.t?dagStr(new Date(z.t)):'ooit');if(z.ft)p+=50}return p}
const missiesOoit=()=>Object.values(D.mis).reduce((a,l)=>a+l.length,0);
const punten=()=>D.pt+veldpunten()+missiesOoit()*75;
function rang(p=punten()){let i=RANG.length-1;while(RANG[i][0]>p)i--;const v=RANG[i+1];return {i,naam:RANG[i][1],p,van:RANG[i][0],tot:v?.[0],deel:v?(p-RANG[i][0])/(v[0]-RANG[i][0]):1}}
const gz=()=>VOGELS.filter(v=>gezien(v.id));
const BADGES=[
 ['Eerste veer','Noteer je eerste vogel','bontbek',1,()=>D.z.length],
 ['Tien soorten','Zie tien soorten in het echt','kievit',10,()=>soortenGezien()],
 ['Halve route','Zie 25 soorten van de route','grutto',25,()=>gz().length],
 ['Vier landen','Zie een soort van elke stop','kraanvogel',4,()=>new Set(gz().map(v=>v.r)).size],
 ['Kledenkenner','Noteer een vrouw, juveniel en kuiken','kemphaan',3,()=>new Set(D.z.map(z=>z.kl).filter(Boolean)).size],
 ['Fotograaf','Zet tien eigen foto\'s op kaarten','malachiet',10,()=>D.z.filter(z=>z.ft).length],
 ['Vroege vogel','Noteer een vogel voor zeven uur','leeuwerik',1,()=>D.z.filter(z=>z.t&&new Date(z.t).getHours()<7&&new Date(z.t).getHours()>=3).length],
 ['Grote dag','Tien soorten op één dag','flamingo',10,()=>{const d={};for(const z of D.z)if(z.t)(d[dagStr(new Date(z.t))]||=new Set()).add(naamVan(z));return Math.max(0,...Object.values(d).map(s=>s.size))}],
 ['Veldwerker','Rond tien veldmissies af','wulp',10,missiesOoit],
 ['Scherp oog','Vijftig keer zeker en goed','zeearend',50,()=>D.zk.zg],
 ['Sprinter','Vijftien goed in één sprint','renvogel',15,()=>D.rec.sprint||0],
 ['Onverslaanbaar','Win een duel zonder fout','hop',1,()=>D.rec.duel===10?1:0],
 ['Goed gehoord','Een foutloze geluidenronde','blauwborst',1,()=>D.rec.oren===10?1:0],
 ['Hele route','Leer alle vijftig soorten','rosse',50,()=>VOGELS.filter(v=>geleerd(v.id)).length]];
const badgeHtml=()=>`<ul class="badges">${BADGES.map(([n,t,id,doel,f])=>{const x=Math.min(doel,f()),ok=x>=doel;return `<li class="${ok?'aan':''}"><span>${beeld(BIJ[id],'m',1)}</span><b>${n}</b><small>${t}</small>${ok?'<em>Behaald</em>':doel>1?`<em>${x} van ${doel}</em>`:'<em>Nog open</em>'}</li>`}).join('')}</ul>`;
function badgeCheck(){const nu=BADGES.filter(b=>b[4]()>=b[3]).map(b=>b[0]),nieuw=nu.filter(n=>!D.bd.includes(n));if(!nieuw.length)return;D.bd.push(...nieuw);bewaar();toast(`Badge verdiend: ${nieuw.join(', ')}`)}

/* ---------- veldmissies: drie per week, op basis van wat er in deze maand echt wordt gemeld ---------- */
const LAND={n:'Nederland',e:'Spanje',m:'Marokko',s:'Senegal'};
function maandag(d=new Date()){const m=new Date(d.getFullYear(),d.getMonth(),d.getDate());m.setDate(m.getDate()-(m.getDay()+6)%7);return m}
function missies(){const ma=maandag(),wk=Math.round(Date.UTC(ma.getFullYear(),ma.getMonth(),ma.getDate())/DAG/7),t0=ma.getTime(),land=D.land,top=NU[land][ma.getMonth()],zs=D.z.filter(z=>z.t>=t0);
 const a=top[wk%Math.min(4,top.length)],rest=top.slice(4),b=rest.length?rest[wk%rest.length]:top.find(x=>x!==a);
 const vrij=[['Drie soorten op één dag',null,()=>{const d={};for(const z of zs)(d[dagStr(new Date(z.t))]||=new Set()).add(naamVan(z));return Object.values(d).some(s=>s.size>2)}],
  ['Noteer een vrouw of juveniel','kiekendief',()=>zs.some(z=>z.kl==='vrouw'||z.kl==='juveniel')],['Zet een eigen foto op een kaart',null,()=>zs.some(z=>z.ft)],
  ['Vind een soort die nog niet op je lijst staat',null,()=>zs.some(z=>!D.z.some(y=>y!==z&&naamVan(y)===naamVan(z)&&y.t<z.t))],['Schrijf bij een vogel op wat hij deed',null,()=>zs.some(z=>z.no.trim().length>9)]];
 const c=vrij[wk%vrij.length],zie=id=>({n:`Zie een ${laag(BIJ[id])}`,id,ok:zs.some(z=>z.sp===id)});
 return {k:dagStr(ma)+land,l:[zie(a),zie(b),{n:c[0],id:c[1],ok:c[2]()}]}}
function missieCheck(){const m=missies(),oud=D.mis[m.k]||[],nu=m.l.map((x,i)=>x.ok?i:-1).filter(i=>i>=0);if(String(oud)!==String(nu)){if(nu.length)D.mis[m.k]=nu;else delete D.mis[m.k];bewaar();if(nu.length>oud.length)toast(nu.length===3?'Alle missies van deze week gehaald. Knap.':'Veldmissie gehaald: 75 punten.')}}
const missieHtml=()=>{const m=missies();return `<section class="missies"><h2>Missies deze week</h2><p class="tel">Gekozen uit vogels die deze maand vaak worden gemeld in ${LAND[D.land]}. Elke missie is 75 punten waard.</p>${chips(Object.entries(LAND),D.land,'land')}<ul>${m.l.map(x=>`<li class="${x.ok?'ok':''}">${x.id?beeld(BIJ[x.id],'m',1):`<span class="eigen">${IC.foto}</span>`}<span><b>${x.n}</b><small>${x.ok?'Gehaald':'Nog open tot zondag'}</small></span>${x.ok?`<i class="vink al">${IC.v}</i>`:x.id&&x.n.startsWith('Zie')?`<button class="vink" data-a="vink" data-w="${x.id}" aria-label="${BIJ[x.id].nl} gezien">${IC.plus}</button>`:''}</li>`).join('')}</ul></section>`};

/* ---------- spelen ---------- */
const PAREN=[...new Map(VOGELS.map(v=>[[v.id,v.v].sort().join(),v])).values()];
const kies1=a=>a[Math.random()*a.length|0];
const SPEL={
 sprint:['Sprint','60 seconden. Hoeveel vogels herken je?','bijeneter'],
 duel:['Duel','Twee dubbelgangers naast elkaar. Tik de juiste.','klauwier'],
 oren:['Alleen oren','Echte opnames, geen beeld.','roep'],
 kleden:['Vrouw of jong','De lastige kleden, zonder hulp van het mannetje.','slobeend'],
 dichtbij:['Close-up','Je ziet alleen een stukje.','flamingo'],
 maand:['Wie is er nu?','Welke vogel heeft deze maand zijn topmaand?','kraanvogel'],
 groot:['Maatwerk','Welke vogel is langer?','grotetrap']};
SPEL.oren[2]='leeuwerik';
const vraagDuel=v=>{const w=BIJ[v.v],j=Math.random()<.5,s=j?v:w,ks=['m','m','v','j'].filter(k=>heeft(v,k)&&heeft(w,k));return {t:'duel',sp:s.id,o:schud([v.id,w.id]),k:kies1(ks)||'m',f:''}};
const vraagGroot=()=>{let a,b;do{a=kies1(VOGELS);b=kies1(VOGELS)}while(a===b||Math.max(a.cm,b.cm)/Math.min(a.cm,b.cm)<1.25||Math.max(a.cm,b.cm)/Math.min(a.cm,b.cm)>2.2);return {t:'groot',sp:(a.cm>b.cm?a:b).id,o:[a.id,b.id],f:''}};
function vraagMaand(){for(let i=0;i<200;i++){const l=kies1('nnem'.split('')),m=Math.random()*12|0,x=VOGELS.filter(v=>v.w.includes(l)&&JAAR[v.id]?.[l]),op=x.filter(v=>JAAR[v.id][l][m]===100),laagst=x.filter(v=>JAAR[v.id][l][m]<=25);if(op.length&&laagst.length>2){const v=kies1(op);return {t:'maand',sp:v.id,o:schud([v,...schud(laagst).slice(0,3)]).map(y=>y.id),l,m,f:''}}}return vraagGroot()}
function speel(w){if(w==='sprint')return sprintStart();const n=10;let st;
 if(w==='duel')st=schud(PAREN).slice(0,n).map(vraagDuel);
 else if(w==='oren')st=schud(VOGELS.filter(v=>v.snd)).slice(0,n).map(v=>maakVraag(v,'geluid'));
 else if(w==='kleden')st=schud(VOGELS.flatMap(v=>[...(heeft(v,'v')&&v.pf?[[v,'vrouw']]:[]),...(heeft(v,'j')?[[v,'jong']]:[])])).slice(0,n).map(([v,t])=>maakVraag(v,t));
 else if(w==='dichtbij')st=schud(VOGELS).slice(0,n).map(v=>maakVraag(v,'dichtbij'));
 else st=Array.from({length:n},w==='groot'?vraagGroot:vraagMaand);
 start({soort:'spel',spel:w,titel:SPEL[w][0],ids:[],st})}
function spelen(){const her=teHerhalen(),m=mysterie(),mk=D.mys?.d===dagStr();
 uit(`${balkje()}<header class="top"><h1>Spelen</h1><p>Elk goed antwoord levert punten op. Echte vogels leveren er meer op.</p></header><div class="wrap">
 <button class="groot-spel" data-a="speel" data-w="sprint">${beeld(BIJ.bijeneter)}<span><b>Sprint</b><small>${SPEL.sprint[1]}</small><em>${D.rec.sprint?`Record: ${D.rec.sprint}`:'Zet je eerste record'}</em></span></button>
 <div class="duo"><button class="tegel" data-a="mys"><span class="${mk?'':'wazig'}">${beeld(m,'m',1)}</span><b>Mysterievogel</b><small>${mk?'Morgen weer een nieuwe':'Elke dag een nieuwe'}</small></button><button class="tegel tel-t" data-a="herhaal" ${her.length?'':'disabled'}><span><em>${her.length}</em></span><b>Herhalen</b><small>${her.length?'Voordat je ze vergeet':'Alles zit er nog in'}</small></button></div>
 <div class="spellen">${Object.entries(SPEL).slice(1).map(([k,s])=>`<button data-a="speel" data-w="${k}">${beeld(BIJ[s[2]],k==='kleden'?'v':'m',1)}<span><b>${s[0]}</b><small>${s[1]}</small>${D.rec[k]!=null?`<em>Beste: ${D.rec[k]} van 10</em>`:''}</span></button>`).join('')}</div>
</div>`)}

/* sprint: tegen de klok, zonder tussenstappen */
let S=null;
function sprintStart(){stop();S={goed:0,fout:[],reeks:0,top:0,eind:performance.now()+60000,zak:schud(VOGELS)};blad={t:'sprint'};S.klok=setInterval(()=>{const r=S.eind-performance.now(),e=$('#sec');if(r<=0)return sprintKlaar();if(e)e.textContent=Math.ceil(r/1000);const b=$('#sbalk');if(b)b.style.width=r/600+'%'},200);sprintVraag()}
function sprintVraag(){if(!S)return;if(!S.zak.length)S.zak=schud(VOGELS);const v=S.zak.pop();S.v=v;S.op=0;document.body.classList.add('vast');const k=kies1(['m','m','m','v','j'].filter(k=>heeft(v,k)&&(k!=='v'||v.pf)));
 $('#laag').innerHTML=`<div class="quiz sprint" role="dialog" aria-modal="true" aria-label="Sprint"><div class="qkop"><button class="rond" data-a="sluit" aria-label="Stoppen">${IC.x}</button><div class="balk"><i id="sbalk" style="width:${(S.eind-performance.now())/600}%"></i></div><b id="sec">${Math.ceil((S.eind-performance.now())/1000)}</b></div>
 <div class="qin"><div class="stand"><b>${S.goed}</b><span>${S.reeks>2?`${S.reeks} op rij`:'goed'}</span></div><div class="toonstuk">${beeld(v,k)}</div><div class="opties">${schud([v,...afleiders(v)]).map(x=>`<button data-a="skies" data-w="${x.id}">${x.nl}</button>`).join('')}</div></div></div>`}
function sprintKies(w,b){if(!S||S.op)return;S.op=1;const ok=w===S.v.id;ok?PIEP.goed(S.reeks+1):PIEP.mis();if(ok){dagt().goed++;S.goed++;S.reeks++;S.top=Math.max(S.top,S.reeks)}else{S.reeks=0;S.fout.push(S.v.id)}b.classList.add(ok?'ok':'mis');if(!ok)$(`[data-a=skies][data-w=${S.v.id}]`)?.classList.add('ok');S.wacht=setTimeout(sprintVraag,ok?220:1100)}
function sprintStop(){if(S){clearInterval(S.klok);clearTimeout(S.wacht);S=null}}
function sprintKlaar(){const {goed,top,fout}=S,rec=goed>(D.rec.sprint||0);sprintStop();if(rec)D.rec.sprint=goed;pt(goed*5);if(goed){dagpunt();dagt().spel++}const extra=dagCheck();bewaar();PIEP.klaar();
 toonKlaar({kop:rec?'Nieuw record':'Tijd om',txt:`Je herkende ${mv(goed,'vogel','vogels')} in 60 seconden.`,volg:'',sterren:0,record:rec,pt:goed*5,extra,goed,top,fout:[...new Set(fout)],weer:'sprint'});badgeCheck()}

/* ---------- soortpagina ---------- */
const MND=['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
const tekstVan=(v,k)=>({m:v.m,v:v.f,j:v.j,k:heeft(v,'k')?v.kt:''}[k]);
function jaarHtml(v,l){const J=JAAR[v.id];if(!J)return '';const ls=Object.keys(J).filter(x=>v.w.includes(x));if(!ls.length)return '';l=ls.includes(l)?l:ls.includes('n')?'n':ls[0];const a=J[l],nu=new Date().getMonth(),top=a.indexOf(100);
 return `<h3>Wanneer</h3>${ls.length>1?chips(ls.map(x=>[x,LAND[x]]),l,'jaarl'):''}<p class="jtop" id="jtop">In ${LAND[l]} het vaakst gemeld in <b>${MND[top]}</b>${a[nu]>=60?', en nu is ook een goede tijd':a[nu]<=10?'. Nu is de kans klein':''}.</p>
 <div class="jaar" role="group" aria-label="Meldingen per maand in ${LAND[l]}">${a.map((x,i)=>`<button data-a="jaarm" data-w="${l}${i}" class="${i===nu?'nu':''}" aria-label="${MND[i]}: ${x} procent van de topmaand"><i style="height:${Math.max(2,x)}%"></i><span>${MND[i][0].toUpperCase()}</span></button>`).join('')}</div><p class="credit">Aandeel in alle vogelmeldingen per maand, topmaand is 100. GBIF, 2015 tot en met 2025.</p>`}
const WAZIG='sporenkievit-k hop-j witkruin-j paapje-v steltkluut-k tureluur-j scharrelaar-j tapuit-j steltkluut-j tapuit-v'.split(' '); // te onscherp voor een grote plaat
function soort(id,k='m'){const v=BIJ[id],w=BIJ[v.v],zs=D.z.filter(z=>z.sp===id).sort((a,b)=>b.t-a.t);if(!heeft(v,k))k='m';blad={t:'soort',id,k};stop();
 const fs=KL.filter(([c])=>heeft(v,c)),naam=c=>c==='m'&&!heeft(v,'v')&&!v.pf?'Volwassen':KL.find(x=>x[0]===c)[1],mt=MAAT[id]||['',''],pl=['v','j','k'].filter(c=>heeft(v,c)&&FOTOS[id][c].w*FOTOS[id][c].h>45e4&&!WAZIG.includes(id+'-'+c)),W=WIKI[id]||{},br=BRON[id];
 const plaat=(c,z='')=>`<div class="plaat ${z}">${beeld(v,c)}`;
 vel(`<div class="gal-om"><div class="galerij" id="gal">${fs.map(([c])=>{const f=FOTOS[id][c];return `<figure data-k="${c}"><button data-a="kijk" data-w="${id} ${c}" aria-label="Bekijk de foto groot">${beeld(v,c,0,`${v.nl}, ${naam(c).toLowerCase()}`)}</button><a href="${esc(f.p)}" target="_blank" rel="noopener">Foto: ${esc(f.a)}, ${esc(f.l)}</a></figure>`}).join('')}</div>
 <div class="gal-t"><span>${nr(v)}</span><h2 class="${Math.max(...v.nl.split(/[ -]/).map(x=>x.length))>12?'lang':''}">${v.nl}</h2><p>${v.sci}</p></div></div>
 ${fs.length>1?`<div class="kleden gal-k" role="group" aria-label="Kleed">${fs.map(([c])=>`<button data-a="gal" data-w="${c}" aria-pressed="${c===k}">${naam(c)}</button>`).join('')}</div>`:''}
 <div class="binnen"><div class="acties"><button class="kn" data-a="vink" data-w="${id}">${IC.v} Nu gezien</button>${zs.length?'':`<button class="kn licht" data-a="ooit" data-w="${id}">Al eerder gezien</button>`}</div>
 <h3>Zo herken je hem</h3><ul class="herken">${KL.filter(([c])=>tekstVan(v,c)).map(([c])=>`<li>${heeft(v,c)?`<button data-a="kijk" data-w="${id} ${c}" aria-label="Foto groot: ${naam(c)}">${beeld(v,c,1)}</button>`:''}<p><b>${naam(c)}</b>${tekstVan(v,c)}</p></li>`).join('')}</ul></div>
 ${plaat(pl[0]||'m',pl[0]?'':'nabij')}<p>${v.ft[0]}</p></div>
 <div class="binnen"><div class="maten"><div><b>${v.cm}</b><small>cm lang</small></div>${mt[0]?`<div><b>${mt[0].replace('-','–')}</b><small>cm spanwijdte</small></div>`:''}${mt[1]?`<div><b>${mt[1].replace('-','–').replace(/ (k?g)$/,'')}</b><small>${/kg$/.test(mt[1])?'kilo':'gram'}</small></div>`:''}</div><p class="tel">Zo groot ${groot(v.cm).startsWith('ongeveer')?'als '+groot(v.cm).slice(13):'dat hij '+groot(v.cm)+' is'}.</p>
 <h3>Geluid</h3><p class="roep">${v.s}</p>${hoorHtml(v)}
 <div id="jaar">${jaarHtml(v,D.land)}</div>
 <h3>Waar</h3><p>${v.h.map(h=>HAB[h]).join(', ')}. Op de route: ${[...v.w].map(x=>WAAR[x]).join(', ')}.</p><p><span class="stip rl-${v.rl}"></span>${RL[v.rl]}, wereldwijd</p></div>
 ${plaat(pl[1]||(pl[0]?'m':'m'),'laag')}<p>${v.ft[1]}</p></div>
 <div class="binnen"><p class="weet"><b>Ook bijzonder.</b> ${v.ft[2]}</p>
 <h3>Niet verwarren met</h3><button class="verwar" data-a="soort" data-w="${w.id}"><span>${beeld(v,'m')}<small>${v.nl}</small></span><span>${beeld(w,'m')}<small>${w.nl}</small></span><p>${v.vt}</p></button><button class="kn licht breed" data-a="duelmet" data-w="${id}">Test jezelf met deze twee</button>
 ${zs.length?`<h3>Jouw waarnemingen</h3><ul class="eigenz">${zs.map(z=>`<li><button data-a="waarn" data-w="${z.id}"><span>${z.t?datum(z.t):'Al eerder gezien'}${z.pl?', '+esc(z.pl):''}</span>${IC.pijl}</button></li>`).join('')}</ul>`:''}
 <h3>Bronnen</h3><ul class="bronnen">${['en','nl'].filter(l=>W[l]).map(l=>`<li><a href="https://${l}.wikipedia.org/wiki/${encodeURIComponent(W[l].replace(/ /g,'_'))}" target="_blank" rel="noopener">Wikipedia, ${l==='en'?'Engels':'Nederlands'}: ${esc(W[l])}</a></li>`).join('')}${br?`<li><a href="${esc(br[1])}" target="_blank" rel="noopener">${esc(br[0])}</a></li>`:''}</ul></div>`,v.nl,'groots');
 const g=$('#gal'),naar=(c,s)=>{const f=$(`[data-k=${c}]`,g);if(f)g.scrollTo({left:f.offsetLeft,behavior:s||'auto'})};naar(k);DOE.naar=naar;
 g.addEventListener('scroll',()=>{const i=Math.round(g.scrollLeft/g.clientWidth),c=fs[i]?.[0];if(c&&blad?.t==='soort'&&blad.k!==c){blad.k=c;$$('.gal-k button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===c))}},{passive:true})}
function kijk(w){const [id,k]=w.split(' '),v=BIJ[id],e=document.createElement('div');e.className='kijk';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-label',v.nl);
 e.innerHTML=`<div class="k-rol"><button data-a="zoom" aria-label="Inzoomen"><img src="${src(v,k)}" alt="${v.nl}"></button></div><button class="rond glas k-x" data-a="kijkdicht" aria-label="Foto sluiten">${IC.x}</button><p>Tik om in te zoomen</p>`;DOE.terug=document.activeElement;$('#laag').append(e);$('.k-x',e).focus()}
function kijkDicht(){const e=$('.kijk');if(!e)return false;e.remove();DOE.terug?.focus?.({preventScroll:true});return true}

/* ---------- punten, dagdoel en streak ---------- */
const dagNr=s=>{const [j,m,d]=s.split('-');return Math.round(Date.UTC(j,m-1,d)/DAG)};
function pt(n){D.pt+=n;dp(n)}
function dp(n){const k=dagStr();D.dp[k]=(D.dp[k]||0)+n}
// De streak loopt door zolang je elke dag iets doet. Rustdagen vangen een gemiste dag op: je krijgt er een per zeven dagen, met een maximum van twee.
function streakBij(){const k=dagStr(),s=D.str;if(s.last===k)return;const gat=s.last?dagNr(k)-dagNr(s.last):99;if(gat<1)return;if(gat-1<=s.vrij&&s.n){for(let i=1;i<gat;i++){const d=new Date();d.setDate(d.getDate()-i);D.rust[dagStr(d)]=1}s.vrij-=gat-1;s.n++}else s.n=1;s.last=k;s.best=Math.max(s.best,s.n);if(s.n%7===0)s.vrij=Math.min(2,s.vrij+1);D.nieuweDag=k}
function streak(){const s=D.str;if(!s.last)return {n:0,nu:false};const gat=dagNr(dagStr())-dagNr(s.last);return {n:gat<=0?s.n:gat-1<=s.vrij?s.n:0,nu:gat<=0}}
function streakStart(){if(D.str.last||!Object.keys(D.dag).length)return;const l=Object.keys(D.dag).filter(k=>/^\d{4}-\d\d-\d\d$/.test(k)&&D.dag[k]).sort();let n=0,b=0,v=null;for(const k of l){n=v&&dagNr(k)-dagNr(v)===1?n+1:1;b=Math.max(b,n);v=k}if(v)D.str={n,last:v,best:b,vrij:1}}
streakStart();
const vandaagPt=()=>D.dp[dagStr()]||0;
function dagt(){const d=dagStr();if(D.dt?.d!==d)D.dt={d,les:0,reeks:0,spel:0,spot:0,goed:0,k:[]};return D.dt}
function opdrachten(){const t=dagt(),n=dagNr(t.d),p=[['les','Rond een les af',1],['reeks','Zes goed op rij',6],['spel','Speel een spel uit',1],['goed','Twintig goede antwoorden',20],['spot','Noteer een vogel die je vandaag ziet',1]];
 return [['pt',`Haal ${D.doel} punten`,D.doel,vandaagPt()],...[p[n%5],p[(n+2)%5]].map(x=>[...x,t[x[0]]])].map(([k,naam,doel,x])=>({k,n:naam,doel,x:Math.min(doel,x),ok:x>=doel}))}
function dagCheck(){const t=dagt();let w=0;for(const o of opdrachten())if(o.ok&&!t.k.includes(o.k)){t.k.push(o.k);D.pt+=20;w++}if(w)bewaar();return w}

/* ---------- geluidjes en trillen ---------- */
function piep(l){if(!D.piep)return;try{AC||=new (window.AudioContext||window.webkitAudioContext)();AC.resume();let t=AC.currentTime;for(const [f,d] of l){const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d);t+=d*.6}}catch(e){}}
const PIEP={goed:r=>piep([[587+Math.min(r,8)*35,.12],[880+Math.min(r,8)*50,.18]]),mis:()=>piep([[220,.16],[175,.22]]),klaar:()=>piep([[523,.14],[659,.14],[784,.14],[1047,.34]])};

/* ---------- leerpad ---------- */
const PAD=STOPS.flatMap(s=>{const g=LESSEN.filter(l=>l.r===s.r),half=Math.ceil(g.length/2),u=[{id:s.r+'u1',r:s.r,s:'u'}];
 g.forEach((l,i)=>{for(const t of 'ldm')u.push({id:s.r+l.n+t,r:s.r,s:t,ids:l.ids,n:l.n});if(i+1===half)u.push({id:s.r+'u2',r:s.r,s:'u'})});u.push({id:s.r+'t',r:s.r,s:'t'});return u});
const SRT={u:['Uitleg','Vier korte verhalen, met steeds een vraag.','boek'],l:['Kennismaken','Vijf nieuwe vogels leren kennen en meteen oefenen.','kaartje'],d:['Van dichtbij','Vrouwtjes, jonge vogels, geluid en formaat.','loep'],m:['Meesterproef','Alles door elkaar, zonder kaarten vooraf.','ster'],t:['Eindtoets','Tien vragen over de hele stop. Met acht goed reis je door.','beker']};
const uKey=k=>k.r+'u'+k.id.slice(-1),knoopNaam=k=>k.s==='u'?UITLEG[uKey(k)].n:k.s==='t'?`Eindtoets ${STOPS.find(s=>s.r===k.r).naam}`:GROEP[k.r+k.n];
const knoopKlaar=k=>!!D.pad[k.id]||(k.s==='l'&&k.ids.every(geleerd));
const knoopBeeld=k=>k.s==='u'?UITLEG[uKey(k)].d[k.id==='nu1'?1:0]:k.s==='t'?[GEZICHT[k.r],'m']:k.s==='d'?(i=>i?[i,heeft(BIJ[i],'v')?'v':'j']:[k.ids[1],'m'])(k.ids.find(i=>heeft(BIJ[i],'v')||heeft(BIJ[i],'j'))):[k.ids[k.s==='l'?0:2],'m'];
const volgende=()=>PAD.find(k=>!knoopKlaar(k));
function speelKnoop(id){const k=PAD.find(x=>x.id===id),titel=knoopNaam(k),b={soort:'les',knoop:id,titel,ids:k.ids||[]};
 if(k.s==='u')start({...b,ids:[],soort:'uitleg',st:UITLEG[uKey(k)].d.flatMap(([sp,kl,kop,t,q,o,u],i)=>[{t:'dia',sp,kl,kop,x:t},{t:'stel',sp,q,o:schud([sp,...o]),u,f:''}])});
 else if(k.s==='t'){const l=VOGELS.filter(v=>v.r===k.r);start({...b,soort:'toets',ids:l.map(v=>v.id),st:schud(l).slice(0,10).map(v=>maakVraag(v))})}
 else start({...b,st:{l:planKennis,d:planDichtbij,m:planMeester}[k.s](k.ids)})}
const vraagParen=ids=>({t:'paren',sp:ids[0],l:schud(ids),r:schud(ids),f:''});
function vraagVolgorde(ids){for(let i=0;i<60;i++){const l=schud([...ids,...schud(VOGELS.map(v=>v.id)).slice(0,6)].filter((x,i,a)=>a.indexOf(x)===i)),p=[];for(const x of l){if(p.every(y=>Math.max(BIJ[x].cm,BIJ[y].cm)/Math.min(BIJ[x].cm,BIJ[y].cm)>=1.25))p.push(x);if(p.length===3)break}if(p.length===3)return {t:'volgorde',sp:p[0],o:p,rij:[],f:''}}return maakVraag(BIJ[ids[0]],'plaat')}
const vraagKenmerk=v=>({t:'kenmerk',sp:v.id,o:schud([v,...afleiders(v,2)]).map(x=>x.id),f:''});
function planKennis(ids){const [a,b,c,d,e]=ids,K=i=>({t:'kaart',sp:i}),V=(i,t)=>maakVraag(BIJ[i],t);return [K(a),K(b),V(a,'plaat'),V(b,'naam'),K(c),V(c,'duel'),vraagKenmerk(BIJ[a]),K(d),K(e),V(d,'naam'),V(e,'plaat'),vraagParen(ids.slice(0,4)),V(b,'dichtbij'),vraagKenmerk(BIJ[e]),V(c,'naam')]}
function planDichtbij(ids){const st=[];for(const i of ids){const v=BIJ[i];st.push({t:'kleed',sp:i});st.push(maakVraag(v,heeft(v,'v')&&v.pf?'vrouw':heeft(v,'j')?'jong':v.snd?'geluid':'duel'))}st.push(vraagVolgorde(ids));for(const i of schud(ids).slice(0,3)){const v=BIJ[i];st.push(maakVraag(v,v.snd?'geluid':heeft(v,'j')?'jong':'dichtbij'))}return st}
function planMeester(ids){const x=schud(ids),V=(i,t)=>maakVraag(BIJ[i],t),f=i=>BIJ[i].ft.some(t=>!verklapt(t,BIJ[i]))?'feit':'latijn';return [V(x[0],'flits'),V(x[1],f(x[1])),vraagKenmerk(BIJ[x[2]]),V(x[3],'dichtbij'),vraagParen(x.slice(0,4)),V(x[4],'duel'),V(x[0],'latijn'),vraagVolgorde(ids),V(x[2],f(x[2])),V(x[1],BIJ[x[1]].snd?'geluid':'flits')]}

/* leren: startscherm */
const ring=(d,h)=>`<span class="ring" style="--p:${Math.round(Math.min(1,d)*100)}%">${h}</span>`;
const balkje=()=>{const s=streak();return `<header class="boven"><button data-a="streakblad" class="${s.nu?'brandt':''}" aria-label="Streak: ${mv(s.n,'dag','dagen')}">${IC.vlam}<b>${s.n}</b></button><button data-a="doelblad" aria-label="Dagdoel: ${vandaagPt()} van ${D.doel} punten">${ring(vandaagPt()/D.doel,IC.doel)}<b>${vandaagPt()}<small>/${D.doel}</small></b></button><button data-a="tab" data-w="jij" aria-label="Totaal ${punten()} punten">${IC.ster}<b>${punten()}</b></button></header>`};
function leren(){const k=volgende(),s=streak(),her=teHerhalen(),[bi,bk]=k?knoopBeeld(k):['grutto','m'],S_=k&&STOPS.find(x=>x.r===k.r),nK=PAD.filter(knoopKlaar).length;
 uit(`${balkje()}<div class="wrap leer"><section class="verder">${beeld(BIJ[bi],bk)}<div><p>${k?`${S_.naam}, ${SRT[k.s][0].toLowerCase()}`:'Hele route geleerd'}</p><h1>${k?knoopNaam(k):'Houd het scherp'}</h1><button class="kn" data-a="${k?'speelknoop':'herhaal'}" data-w="${k?k.id:''}" ${k||her.length?'':'disabled'}>${k?(nK?'Ga verder':'Begin met leren'):'Herhalen'} ${IC.pijl}</button></div></section>
 ${!s.nu&&s.n?`<p class="wenk">${IC.vlam}<span>Doe vandaag een les of noteer een vogel. Dan staat je streak op <b>${s.n+1}</b>.</span></p>`:''}
 <section class="dagelijks"><h2>Vandaag</h2><ul>${opdrachten().map(o=>`<li class="${o.ok?'ok':''}"><span><b>${o.n}</b><i><u style="width:${o.x/o.doel*100}%"></u></i></span><em>${o.ok?IC.v:`${o.x}/${o.doel}`}</em></li>`).join('')}</ul>
 ${her.length&&k?`<button class="herh" data-a="herhaal"><b>${her.length}</b><span>${her.length===1?'Vogel':'Vogels'} om te herhalen<small>Voordat je ze vergeet</small></span>${IC.pijl}</button>`:''}</section>
 <h2 class="kop">De route van de grutto</h2>${STOPS.map((x,i)=>{const l=PAD.filter(n=>n.r===x.r),kl=l.filter(knoopKlaar).length;return `<details class="stop" ${x.r===(k?.r||'n')?'open':''}><summary class="s-foto">${beeld(BIJ[{n:'kievit',e:'hop',m:'heremiet',s:'jacana'}[x.r]])}<div><small>Stop ${i+1}, ${x.land}</small><h3>${x.naam}</h3><p>${kl} van ${l.length} lessen</p></div><i>${IC.pijl}</i></summary>
 <ol class="pad">${l.map((n,j)=>{const ok=knoopKlaar(n),nu=n===k,[a,b]=knoopBeeld(n),st=D.pad[n.id]||0;return `<li style="--x:${[0,1,2,1][j%4]}"><button data-a="knoop" data-w="${n.id}" class="${ok?'klaar':nu?'nu':'straks'}"><span class="bol">${beeld(BIJ[a],b,1)}<i>${ok?IC.v:IC[SRT[n.s][2]]}</i></span><span><b>${knoopNaam(n)}</b><small>${nu?'Nu aan de beurt':SRT[n.s][0]}</small>${ok&&st?`<em aria-label="${st} van 3 sterren">${'★'.repeat(st)}<s>${'★'.repeat(3-st)}</s></em>`:''}</span></button></li>`}).join('')}</ol></details>`}).join('')}</div>`)}
function knoopBlad(id){const k=PAD.find(x=>x.id===id),ok=knoopKlaar(k),i=PAD.indexOf(volgende()),j=PAD.indexOf(k),[a,b]=knoopBeeld(k);blad={t:'knoop'};
 vel(`<div class="toonstuk laagje">${beeld(BIJ[a],b)}</div><p class="soortles">${SRT[k.s][0]}</p><h2>${knoopNaam(k)}</h2><p>${k.s==='u'?UITLEG[uKey(k)].t+' ':''}${SRT[k.s][1]}</p>${k.ids?`<ul class="vijf">${k.ids.map(x=>`<li>${beeld(BIJ[x],'m',1)}<small>${BIJ[x].nl}</small></li>`).join('')}</ul>`:''}${!ok&&j>i&&i>=0?`<p class="tel">Je slaat ${mv(j-i,'les','lessen')} over. Dat mag, je kunt altijd terug.</p>`:''}<div class="acties"><button class="kn" data-a="speelknoop" data-w="${id}">${ok?'Nog een keer':'Start'}</button></div>`,knoopNaam(k),'klein')}
function streakBlad(){const s=streak(),nu=new Date(),j=nu.getFullYear(),m=nu.getMonth(),n=new Date(j,m+1,0).getDate(),voor=(new Date(j,m,1).getDay()+6)%7;blad={t:'streak'};
 vel(`<div class="vuur ${s.nu?'':'uit'}">${IC.vlam}<b>${s.n}</b><p>${s.n===1?'dag':'dagen'} op rij</p></div><h3>${MND[m]}</h3><ol class="kalender">${'mdwdvzz'.split('').map(x=>`<li class="k">${x}</li>`).join('')}${'<li></li>'.repeat(voor)}${Array.from({length:n},(_,i)=>{const d=dagStr(new Date(j,m,i+1));return `<li class="${D.dag[d]?'aan':D.rust[d]?'rust':''} ${d===dagStr()?'nu':''}">${i+1}</li>`}).join('')}</ol>
 <div class="cijfers vier"><div><b>${D.str.best}</b>langste streak</div><div><b>${D.str.vrij}</b>rustdagen over</div></div><p>Een les, een spel of een echte vogel: alles telt. Voor elke zeven dagen krijg je een rustdag, met een maximum van twee. Mis je een dag, dan vangt die hem op.</p>`,'Streak','klein')}
const DOELEN=[[30,'Rustig','Ongeveer een halve les'],[80,'Normaal','Ongeveer een les'],[160,'Fanatiek','Ongeveer twee lessen']];
const doelKeus=a=>`<div class="doelen">${DOELEN.map(([n,t,x])=>`<button data-a="${a}" data-w="${n}" aria-pressed="${D.doel===n}"><b>${t}</b><small>${x}</small><em>${n}</em></button>`).join('')}</div>`;
function doelBlad(){blad={t:'doel'};vel(`<div class="v-kop"><h2>Dagdoel</h2><p>Vandaag heb je ${vandaagPt()} van de ${D.doel} punten.</p></div>${doelKeus('doel')}`,'Dagdoel','klein')}

/* ---------- eerste keer ---------- */
function welkom(st=0){const ios=/iPhone|iPad/.test(navigator.userAgent)&&!navigator.standalone;if(!ios&&st===1)st=2;document.body.classList.add('vast');blad={t:'welkom'};
 const s=[['grutto','Reis mee met de grutto','Leer vijftig vogels kennen, van Friesland tot Senegal. Vink af wat je buiten ziet en maak je album compleet.',`<button class="kn" data-a="welkom" data-w="1">Begin</button>`],
 ['hop','Zet Trek op je beginscherm','Tik onderin Safari op Deel en kies Zet op beginscherm. Open Trek daarna vanaf je beginscherm. Daar werkt hij zonder bereik en blijft je voortgang bewaard.',`<button class="kn licht" data-a="welkom" data-w="2">Ik kijk eerst even rond</button>`],
 ['bijeneter','Hoeveel per dag?','Een klein doel dat je haalt is beter dan een groot doel dat je laat liggen.',doelKeus('welkomdoel')],
 ['blauwborst','Hoe goed ken je Nederlandse vogels?','Ken je er al veel, doe dan meteen de toets. Met acht van de tien goed ga je door naar Spanje.',`<button class="kn" data-a="ob" data-w="nu1">Begin bij het begin</button><button class="kn licht" data-a="ob" data-w="nt">Doe de toets</button>`]][st];
 $('#laag').innerHTML=`<div class="welkom" role="dialog" aria-modal="true" aria-label="${s[1]}">${beeld(BIJ[s[0]])}<div><h1>${s[1]}</h1><p>${s[2]}</p>${s[3]}</div></div>`}

/* ---------- vragen tonen ---------- */
const TITEL={plaat:'Tik op de',naam:'Welke vogel is dit?',flits:'Kijk goed, hij vliegt zo weg',latijn:'Wie draagt deze naam?',geluid:'Wie hoor je hier?',feit:'Over wie gaat dit?',vrouw:'Een vrouwtje. Welke soort?',jong:'Een jonge vogel. Welke soort?',dichtbij:'Van wie is dit stukje?',duel:'Welke is de',groot:'Welke vogel is langer?',kenmerk:'Waar let je op bij de',paren:'Zoek de paren',volgorde:'Zet ze van klein naar groot'};
const GEENVRAAG=['kaart','kleed','dia'];
let flitsT;
const opFoto=(v,k,kop,sub)=>`<div class="toonstuk lesfoto">${beeld(v,k)}<div><h2>${kop}</h2>${sub?`<p>${sub}</p>`:''}</div></div>`;
function quiz(){clearTimeout(flitsT);const st=Q.st[Q.i];document.body.classList.add('vast');if(!st)return quizKlaar();
 const v=BIJ[st.sp],na=Q.fase==='na',goed=Q.ok,T=st.t,les=GEENVRAAG.includes(T),kl={naam:'m',flits:'m',vrouw:'v',jong:'j',dichtbij:'m'}[T];let m='';
 if(T==='kaart')m=`${opFoto(v,'m',v.nl,v.sci)}<p class="kltxt">${v.m}</p><p class="weet">${v.ft[0]}</p>${v.snd?`<button class="hoor" data-a="hoor" data-w="${v.id}">${IC.speel} Beluister</button>`:''}`;
 else if(T==='dia')m=`${opFoto(v,st.kl,st.kop,v.nl)}<p class="kltxt groter">${st.x}</p>`;
 else if(T==='kleed'){const ks=['v','j','k'].filter(k=>tekstVan(v,k));m=`${opFoto(v,ks.find(k=>heeft(v,k))||'m',v.nl,'Van dichtbij')}<ul class="herken">${ks.map(k=>`<li>${heeft(v,k)?beeld(v,k,1):''}<p><b>${KL.find(x=>x[0]===k)[1]}</b>${tekstVan(v,k)}</p></li>`).join('')}</ul><p class="kltxt"><b>Geluid.</b> ${v.s}</p>${v.snd?`<button class="hoor" data-a="hoor" data-w="${v.id}">${IC.speel} Beluister</button>`:''}`}
 else if(T==='paren'){const af=Q.af||(Q.af=[]);m=`<h2>${TITEL.paren}</h2><p class="tel">Tik op een foto en dan op de naam.</p><div class="paren"><div>${st.l.map(i=>`<button data-a="paar" data-w="l${i}" aria-label="Foto ${st.l.indexOf(i)+1}" class="${af.includes(i)?'ok':Q.pk==='l'+i?'gek':''}" ${af.includes(i)?'disabled':''}>${beeld(BIJ[i],'m',1)}</button>`).join('')}</div><div>${st.r.map(i=>`<button data-a="paar" data-w="r${i}" class="${af.includes(i)?'ok':Q.pk==='r'+i?'gek':''}" ${af.includes(i)?'disabled':''}>${BIJ[i].nl}</button>`).join('')}</div></div>`}
 else if(T==='volgorde')m=`<h2>${TITEL.volgorde}</h2><p class="tel">Tik eerst op de kleinste.</p><div class="opties platen drie">${st.o.map(i=>{const p=st.rij.indexOf(i);return `<button data-a="rij" data-w="${i}" class="${p>=0?'gek':''}" ${na?'disabled':''}>${beeld(BIJ[i],'m',1)}<span>${BIJ[i].nl}${na?`, ${BIJ[i].cm} cm`:''}</span>${p>=0?`<i class="nr">${p+1}</i>`:''}</button>`}).join('')}</div>`;
 else{const pl=['plaat','duel','groot','stel'].includes(T),hoor=T==='geluid'&&v.snd;
  m=`<h2 class="${T==='stel'?'lang':''}">${T==='stel'?st.q:T==='maand'?`Wie heeft in ${LAND[st.l]} zijn topmaand in ${MND[st.m]}?`:TITEL[T]}${['plaat','duel','kenmerk'].includes(T)?` ${laag(v)}`:''}${['duel','kenmerk'].includes(T)?'?':''}</h2>${kl?`<div class="toonstuk ${T==='flits'&&!na?'flits':''} ${T==='dichtbij'?(na?'uitgezoomd':'dichtbij'):''}">${beeld(v,kl)}</div>`:pl||T==='maand'?'':T==='kenmerk'?`<div class="toonstuk laagje">${beeld(v)}</div>`:hoor?`<button class="groothoor" data-a="hoor" data-w="${v.id}" aria-label="Speel het geluid af">${IC.speel}<span>Tik om te luisteren</span></button>`:`<blockquote class="${T}">${T==='latijn'?v.sci:T==='geluid'?v.s:st.f}</blockquote>`}
  <div class="opties ${pl?'platen':T==='kenmerk'?'zinnen':''} ${pl&&st.o.length===2?'twee':''}">${st.o.map((id,i)=>`<button data-a="kies" data-w="${id}" ${na?'disabled':''} class="${Q.gek===id?'gek':''} ${na&&id===st.sp?'ok':na&&Q.gek===id?'mis':''}" ${pl&&!na&&!['stel','groot'].includes(T)?`aria-label="Foto ${i+1}"`:''}>${pl?beeld(BIJ[id],st.k||'m',st.o.length>2)+(na||['groot','stel'].includes(T)?`<span>${BIJ[id].nl}${na&&T==='groot'?`, ${BIJ[id].cm} cm`:''}</span>`:''):T==='kenmerk'?BIJ[id].m:BIJ[id].nl}</button>`).join('')}</div>`}
 const w=BIJ[Q.gek],uitleg=!na?'':st.u?st.u:T==='maand'?`De ${laag(v)} piekt in ${LAND[st.l]} in ${MND[JAAR[v.id][st.l].indexOf(100)]}. De andere drie hebben hun top in een andere maand.`:T==='groot'?`${BIJ[st.o[0]].nl}: ${BIJ[st.o[0]].cm} cm. ${BIJ[st.o[1]].nl}: ${BIJ[st.o[1]].cm} cm.`:T==='volgorde'?'Van klein naar groot: '+[...st.o].sort((a,b)=>BIJ[a].cm-BIJ[b].cm).map(i=>laag(BIJ[i])).join(', ')+'.':T==='paren'?(goed?'Alle vier gevonden.':'Alle vier gevonden, met een paar misgrepen.'):T==='duel'?v.vt:!goed&&w?(v.v===w.id?v.vt:w.v===v.id?w.vt:`${v.nl}: ${v.m}`):(v.ft.find(f=>f!==st.f)||v.vt);
 const nieuwScherm=Q.getoond!==Q.i,oud=nieuwScherm?0:$('.quiz .qin')?.scrollTop||0;Q.getoond=Q.i;
 const kop=goed?['Raak','Goed gezien','Klopt','Scherp'][Q.i%4]:['volgorde','paren'].includes(T)?'Bijna':`Het was de ${laag(v)}`;
 $('#laag').innerHTML=`<div class="quiz ${nieuwScherm?'in':''}" role="dialog" aria-modal="true" aria-label="${esc(Q.titel)}"><div class="qkop"><button class="rond" data-a="stopquiz" aria-label="Stoppen">${IC.x}</button><div class="balk" role="progressbar" aria-valuemin="0" aria-valuemax="${Q.st.length}" aria-valuenow="${Q.i}"><i style="width:${Math.max(3,(Q.i+(na?1:0))/Q.st.length*100)}%"></i></div>${Q.reeks>1?`<span class="reeks">${IC.vlam}${Q.reeks}</span>`:`<span>${Q.i+1}/${Q.st.length}</span>`}</div>
 <div class="qin">${st.her?'<p class="nogeens">Nog een keer</p>':''}${m}</div>
 <div class="qvoet ${na?(goed?'ok':'mis'):''}">${les?`<button class="kn" data-a="verder">${T==='dia'?'Naar de vraag':'Verder'}</button>`:na?`<div><b>${kop}${goed&&Q.reeks>=3?`, ${Q.reeks} op rij`:''}</b><p>${uitleg}</p></div><button class="kn" data-a="verder">Verder</button>`:T==='paren'?'':T==='volgorde'?`<button class="kn" data-a="rijklaar" ${st.rij.length===st.o.length?'':'disabled'}>Controleer</button>`:`<button class="kn" data-a="zeker" ${Q.gek?'':'disabled'}><span>Zeker weten<small>10 punten</small></span></button><button class="kn licht" data-a="gok" ${Q.gek?'':'disabled'}><span>Ik gok<small>6 punten</small></span></button>`}</div></div>`;
 $('.quiz .qin').scrollTop=oud;
 if(T==='flits'&&!na){if(Q.gek||Q.geflitst===Q.i)$('.flits').classList.add('weg');else{const im=$('.flits img'),ga=()=>{flitsT=setTimeout(()=>{Q&&(Q.geflitst=Q.i);$('.flits')?.classList.add('weg')},1700)};im.complete?ga():im.onload=ga}}
 if(!Q.gek||na)$('.quiz .qvoet .kn:not([disabled])')?.focus({preventScroll:true})}
function antwoord(zeker,uitslag){const st=Q.st[Q.i],goed=uitslag??Q.gek===st.sp,bijz=['groot','maand','paren','volgorde'].includes(st.t);Q.fase='na';Q.ok=goed;if(uitslag==null)D.zk[(zeker?'z':'g')+(goed?'g':'f')]++;
 if(!st.her){if(goed)Q.goed++;else if(!bijz)Q.fout.push(st.sp)}
 if(goed){Q.reeks++;Q.top=Math.max(Q.top,Q.reeks);const t=dagt();t.goed++;t.reeks=Math.max(t.reeks,Q.reeks);const p=st.her?2:zeker?10:6;Q.pt+=p;pt(p);PIEP.goed(Q.reeks)}else{Q.reeks=0;PIEP.mis()}
 if(Q.soort!=='toets'){if(!bijz)leerpunt(st.sp,goed);if(!goed&&!st.her&&Q.soort!=='spel')Q.st.push(bijz?{...(st.t==='volgorde'?{...st,rij:[]}:st),her:1}:st.t==='stel'?{...st,her:1}:{...maakVraag(BIJ[st.sp],st.t==='kenmerk'?'naam':undefined),her:1})}
 dagpunt();bewaar();quiz()}
function paar(w){const st=Q.st[Q.i];if(!Q.pk||Q.pk[0]===w[0]){Q.pk=w;return quiz()}const a=Q.pk.slice(1),b=w.slice(1);Q.pk=null;if(a===b){Q.af.push(a);PIEP.goed(Q.af.length);if(Q.af.length===st.l.length)return antwoord(true,!Q.misp||Q.misp<2);quiz()}else{Q.misp=(Q.misp||0)+1;PIEP.mis();quiz();for(const x of ['l'+a,'r'+a,'l'+b,'r'+b])if(x===w||x[0]!==w[0]&&x.slice(1)===a)$(`[data-w=${x}]`)?.classList.add('schud')}}

/* ---------- resultaat ---------- */
function quizKlaar(){stop();const pc=Q.n?Q.goed/Q.n:1,sterren=pc===1?3:pc>=.8?2:1;let kop,txt,volg='',gehaald=true;const t=dagt();
 if(Q.soort==='spel'){t.spel++;const b=Q.los?99:D.rec[Q.spel],r=b==null||Q.goed>b;if(r)D.rec[Q.spel]=Q.goed;kop=Q.goed===Q.n?'Foutloos':r&&b!=null?'Nieuw record':'Klaar';txt=`${Q.goed} van de ${Q.n} goed.`}
 else if(Q.soort==='toets'){gehaald=Q.goed>=Math.ceil(Q.n*.8);if(gehaald){Q.ids.forEach(id=>{const l=D.l[id]||={n:0,d:0};if(l.n<3){l.n=3;l.d=Date.now()+(4+Math.random()*8)*DAG}});const r=PAD.find(k=>k.id===Q.knoop).r;PAD.filter(k=>k.r===r).forEach(k=>D.pad[k.id]||=1)}Q.fout.forEach(id=>{D.l[id]={n:Math.max(gehaald?2:0,Math.min(niv(id),2)),d:Date.now()}});kop=gehaald?'Je reist door':'Nog even oefenen';txt=gehaald?'Je kent deze stop. Sla je lessen over, dan kun je ze later altijd nog doen.':`Je had er ${Math.ceil(Q.n*.8)} van de ${Q.n} nodig. De lessen helpen je op weg.`}
 else if(Q.soort==='herhaal'){kop='Weer opgefrist';txt='Deze vogels komen later terug, precies als je ze bijna vergeet.'}
 else{if(Q.soort==='les')Q.ids.forEach(id=>{const l=D.l[id]||={n:0,d:0};if(l.n<2){l.n=2;l.d=Date.now()+DAG}});kop=pc===1?'Foutloos':pc<.5?'Goed geoefend':'Les gehaald';const s=PAD.find(k=>k.id===Q.knoop)?.s;txt=s==='l'?'Deze vijf staan nu in zwart-wit in je album. Zie je ze buiten, dan krijgen ze kleur.':s==='u'?'Weer iets om op te letten als je buiten bent.':s==='d'?'Nu herken je ook de vrouwtjes en jonge vogels.':'Deze groep zit erin.'}
 if(Q.knoop&&gehaald){D.pad[Q.knoop]=Math.max(D.pad[Q.knoop]||0,sterren);t.les++}
 if(Q.knoop)volg=volgende()?.id||'';
 const extra=dagCheck();bewaar();PIEP.klaar();toonKlaar({kop,txt,volg,sterren:gehaald?sterren:0,pt:Q.pt,extra,pc,top:Q.top,fout:[...new Set(Q.fout)],weer:Q.spel&&!Q.los?Q.spel:'',tijd:Math.round((Date.now()-Q.t0)/1000)});Q=null;badgeCheck()}
let R=null;
function toonKlaar(r){R=r;const tijd=`${Math.floor(r.tijd/60)}:${String(r.tijd%60).padStart(2,'0')}`;blad={t:'klaar'};
 $('#laag').innerHTML=`<div class="quiz einde" role="dialog" aria-modal="true" aria-label="${r.kop}">${r.sterren>1||r.record?`<div class="veren" aria-hidden="true">${'<i></i>'.repeat(14)}</div>`:''}<div class="qin"><div class="sterren" aria-label="${r.sterren} van 3 sterren">${r.sterren?[1,2,3].map(i=>`<i class="${i<=r.sterren?'aan':''}">${IC.ster}</i>`).join(''):''}</div><h2>${r.kop}</h2><p>${r.txt}</p>
 <div class="cijfers"><div><b>+${r.pt}</b>punten</div><div><b>${r.pc==null?r.goed:Math.round(r.pc*100)+'%'}</b>${r.pc==null?'herkend':'goed'}</div><div><b>${r.tijd!=null&&r.pc!=null?tijd:r.top}</b>${r.pc!=null?'tijd':'op rij'}</div></div>
 ${r.extra?`<p class="bonus">${IC.v} ${mv(r.extra,'dagopdracht','dagopdrachten')} gehaald, ${r.extra*20} punten extra</p>`:''}
 ${r.fout.length?`<h3>Nog even op letten</h3><div class="oefen">${r.fout.slice(0,8).map(i=>`<button data-a="soort" data-w="${i}">${beeld(BIJ[i],'m',1)}<small>${BIJ[i].nl}</small></button>`).join('')}</div>`:''}</div><div class="qvoet"><button class="kn" data-a="klaarverder">Verder</button></div></div>`;$('.qvoet .kn').focus({preventScroll:true})}
function klaarVerder(){const r=R;if(!r)return dicht();
 if(D.nieuweDag===dagStr()){delete D.nieuweDag;bewaar();const s=streak();$('#laag').innerHTML=`<div class="quiz einde streakscherm" role="dialog" aria-modal="true" aria-label="Streak"><div class="qin"><div class="vuur">${IC.vlam}<b>${s.n}</b><p>${s.n===1?'dag. Je streak is begonnen.':'dagen op rij'}</p></div><ol class="weekrij">${week().map(x=>`<li class="${x.aan?'aan':''} ${x.nu?'nu':''}"><i>${x.aan?IC.v:''}</i>${x.l}</li>`).join('')}</ol><p>${s.n%7===0?'Een week vol. Je krijgt er een rustdag bij.':'Morgen weer een les of een vogel, en hij groeit verder.'}</p></div><div class="qvoet"><button class="kn" data-a="klaarverder">Verder</button></div></div>`;$('.qvoet .kn').focus({preventScroll:true});return}
 if(!r.volg&&!r.weer)return dicht();
 const k=r.volg&&PAD.find(x=>x.id===r.volg),[a,b]=k?knoopBeeld(k):[SPEL[r.weer][2],'m'];
 $('#laag').innerHTML=`<div class="welkom volg" role="dialog" aria-modal="true" aria-label="Volgende">${beeld(BIJ[a],b)}<div><p>${k?SRT[k.s][0]:'Nog een ronde?'}</p><h1>${k?knoopNaam(k):SPEL[r.weer][0]}</h1><p>${k?(k.s==='u'?UITLEG[uKey(k)].t:SRT[k.s][1]):SPEL[r.weer][1]}</p><button class="kn" data-a="${k?'speelknoop':'speel'}" data-w="${k?k.id:r.weer}">${k?'Volgende les':'Nog een keer'}</button><button class="kn licht" data-a="sluit">Genoeg voor nu</button></div></div>`}

/* ---------- jij ---------- */
function jij(){const k=D.zk,zt=k.zg+k.zf,gt=k.gg+k.gf,pc=(a,b)=>b?Math.round(a/b*100):0,g=rang(),s=streak(),bh=BADGES.filter(b=>b[4]()>=b[3]).length;
 uit(`<header class="top jijkop"><h1>Jij</h1><button class="kn licht" data-a="naarinst">Instellingen</button></header><div class="wrap"><div class="rang"><span><b>${g.naam}</b><small>${g.tot?`Nog ${g.tot-g.p} punten tot ${RANG[g.i+1][1].toLowerCase()}`:'Hoogste rang bereikt'}</small></span><em>${g.p}</em><i><u style="width:${g.deel*100}%"></u></i></div>
 <div class="cijfers vier"><button data-a="streakblad"><b>${s.n}</b>dagen op rij</button><div><b>${VOGELS.filter(v=>geleerd(v.id)).length}</b>geleerd</div><div><b>${gz().length}</b>gezien</div><div><b>${VOGELS.filter(v=>eigenWaarn(v.id)).length}</b>eigen foto</div></div>
 <h2 class="kop">Badges</h2><p class="tel">${bh} van ${BADGES.length} behaald</p>${badgeHtml()}
 <h2 class="kop">Ken je jezelf?</h2>${zt+gt?`<div class="bal"><span>Zeker weten</span><i><b style="width:${pc(k.zg,zt)}%"></b></i><em>${zt?pc(k.zg,zt)+'% goed':'nog niets'}</em></div><div class="bal"><span>Gegokt</span><i><b style="width:${pc(k.gg,gt)}%"></b></i><em>${gt?pc(k.gg,gt)+'% goed':'nog niets'}</em></div><p class="tel">${zt>9&&pc(k.zg,zt)<80?'Je bent vaak zekerder dan terecht. Kijk nog een keer extra.':gt>9&&pc(k.gg,gt)>75?'Je gokt beter dan je denkt. Vertrouw jezelf wat meer.':'Hoe meer je oefent, hoe meer dit zegt.'}</p>`:'<p class="tel">Bij elke vraag geef je aan of je het zeker weet. Hier zie je straks of dat klopt.</p>'}
 <h2 class="kop" id="inst">Instellingen</h2><h3>Dagdoel</h3>${doelKeus('doel')}<button class="schakel" role="switch" aria-checked="${!!D.piep}" data-a="piep"><span>Geluidjes bij antwoorden</span><i></i></button>
 <h3>Offline</h3><p id="offl">${offTekst()}</p>
 <h3>Back-up</h3><p>Alles staat alleen op dit toestel. Bewaar af en toe een kopie, bijvoorbeeld in Bestanden.</p><div class="acties"><button class="kn" data-a="export">Back-up maken</button><label class="kn licht" for="imp">Back-up terugzetten<input id="imp" type="file" accept=".json,application/json"></label></div>
 <h3>Versie</h3><p id="versie">Je hebt Trek ${TREK.v}. Nieuwe versies komen vanzelf binnen als je de app met internet opent.</p>
 <h3>Puntentelling</h3><p class="tel">Nieuwe soort in het echt 100, eigen foto 50, dezelfde soort op een andere dag 20, veldmissie 75, dagopdracht 20. Een goed antwoord 6 tot 10.</p>
 <h3>Bronnen</h3><p class="tel">Foto's en opnames zijn van natuurfotografen op Wikimedia Commons en iNaturalist, met een vrije licentie. De tekstbronnen staan onder elke soort. Maandgrafieken: GBIF. De maker staat bij elke foto. Foto's zijn bijgesneden, ook die van de ${laag(BIJ.grutto)} in het app-icoon (${esc(FOTOS.grutto.m.a)}, ${esc(FOTOS.grutto.m.l)}). Rode Lijst: IUCN via GBIF. Lettertypen: Bebas Neue en Manrope (OFL). Trek ${esc(TREK.v)}.</p></div>`)}

/* ---------- bediening ---------- */
const DOE={
 tab(w){tab=w;blad=null;if(location.hash!=='#'+w)history.replaceState(null,'','#'+w);toon(true)},
 sluit:dicht,streakblad:streakBlad,doelblad:doelBlad,knoop:knoopBlad,speelknoop:speelKnoop,klaarverder:klaarVerder,paar,
 doel(w){D.doel=+w;bewaar();if(blad?.t==='doel')doelBlad();else toon()},piep(){D.piep=!D.piep;bewaar();toon();if(D.piep)PIEP.goed(1)},
 welkom(w){welkom(+w)},welkomdoel(w){D.doel=+w;bewaar();welkom(3)},ob(w){D.ob=1;bewaar();speelKnoop(w)},
 rij(w){const r=Q.st[Q.i].rij,i=r.indexOf(w);i<0?r.push(w):r.splice(i);quiz()},rijklaar(){const r=Q.st[Q.i].rij;antwoord(true,r.every((x,i)=>!i||BIJ[x].cm>BIJ[r[i-1]].cm))},
 doorgaan(){quiz()},naarinst(){$('#inst').scrollIntoView({behavior:'smooth'})},ververs(){location.reload()},speel,skies(w){sprintKies(w,$(`[data-a=skies][data-w=${w}]`))},kijk,kijkdicht:kijkDicht,zoom(){const r=$('.k-rol'),a=r.classList.toggle('in');if(a){r.scrollLeft=(r.scrollWidth-r.clientWidth)/2;r.scrollTop=(r.scrollHeight-r.clientHeight)/2}},
 gal(w){DOE.naar(w,'smooth')},land(w){D.land=w;bewaar();toon()},jaarl(w){$('#jaar').innerHTML=jaarHtml(BIJ[blad.id],w);$(`[data-a=jaarl][data-w=${w}]`)?.focus({preventScroll:true})},
 jaarm(w){const l=w[0],i=+w.slice(1);$$('.jaar button').forEach(b=>b.classList.toggle('op',b.dataset.w===w));$('#jtop').innerHTML=`<b>${MND[i][0].toUpperCase()+MND[i].slice(1)}</b> in ${LAND[l]}: ${JAAR[blad.id][l][i]}% van de topmaand.`},
 duelmet(w){start({soort:'spel',spel:'duel',los:1,titel:'Duel',ids:[],st:Array.from({length:6},()=>vraagDuel(BIJ[w]))})},
 herhaal(){const l=schud(teHerhalen()).slice(0,12);if(l.length)start({soort:'herhaal',titel:'Herhalen',ids:[],st:l.map(v=>maakVraag(v))})},
 kies(w){if(Q.fase==='kies'){Q.gek=w;quiz()}},zeker(){antwoord(true)},gok(){antwoord(false)},
 hoor(w){geluid(w,$(`[data-a=hoor][data-w=${w}]`))},
 verder(){stop();Q.i++;Q.gek=null;Q.pk=null;Q.af=null;Q.misp=0;Q.fase='kies';quiz();$('.qin')?.scrollTo(0,0)},
 stopquiz(){if(!Q||Q.i<2)return dicht();clearTimeout(flitsT);$('.qvoet').className='qvoet';$('.qvoet').innerHTML='<div><b>Toch stoppen?</b><p>Je punten houd je, maar deze ronde begint dan opnieuw.</p></div><button class="kn" data-a="doorgaan">Ga door</button><button class="kn licht" data-a="sluit">Stoppen</button>'},
 mys(){blad=null;mysSpel()},meerhint(){blad.n++;mysSpel()},
 raad(w){const v=mysterie(),ok=w===v.id;if(ok||blad.n>=4){if(ok)pt([0,50,40,30,20][blad.n]||20);D.mys={d:dagStr(),sp:v.id,ok,n:blad.n};dagpunt();bewaar();mysSpel();toast(ok?'Goed geraden!':`Helaas, het was de ${v.nl.toLowerCase()}.`)}else{blad.n++;mysSpel();toast(`Niet de ${BIJ[w].nl.toLowerCase()}. Hier is een extra aanwijzing.`)}},
 gebied(w){gebied=w;$$('[data-a=gebied]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===w));lijst()},
 vink(w){const [z,nieuw]=noteer({sp:w});waarn(z.id,{nieuw})},
 vinkeigen(w){const best=D.z.find(z=>z.eigen?.toLowerCase()===w.toLowerCase());const [z,nieuw]=noteer({eigen:best?best.eigen:w[0].toUpperCase()+w.slice(1)});zoek='';waarn(z.id,{nieuw})},
 ooit(w){noteer({sp:w,t:0});soort(w,blad?.k);toast(`${BIJ[w].nl} staat op je lijst.`)},
 soort(w){soort(w)},waarn(w){waarn(w)},
 kleed(w){blad.k=w;const v=BIJ[blad.t==='soort'?blad.id:blad.sp];if(blad.t==='waarn'){const z=D.z.find(x=>x.id===blad.id);z.kl=KLN[w];bewaar()}$('#kl').innerHTML=kleedKeus(v,w);$(`#kl [data-w=${w}]`).focus({preventScroll:true})},
 gps(w){gps(w)},gpsweg(w){const z=D.z.find(x=>x.id===w);delete z.lat;delete z.lon;D.gps=false;bewaar();$('#gpsvak').innerHTML=gpsHtml(z)},
 wisz(w){const i=D.z.findIndex(z=>z.id===w),z=D.z[i];D.z.splice(i,1);DOE.laatst=z;bewaar();dicht();toast(`${naamVan(z)} verwijderd.`,['Zet terug','terugz','1'])},
 terugz(){if(DOE.laatst){D.z.push(DOE.laatst);DOE.laatst=null;bewaar();$('#toast').innerHTML='';toon()}},
 gidsf(w){gidsF=w;toon()},export:exporteer,
 antw(w){const q=VR.find(x=>x.k===(vraagNu||VR.find(y=>!klaarMet(y.k)).k));if(q.max){const a=ant[q.k]||[];vraagNu=q.k;ant[q.k]=a.includes(w)?a.filter(x=>x!==w):[...a,w].slice(-q.max);if(!ant[q.k].length)delete ant[q.k];toon()}else{ant[q.k]=q.k==='maat'?+w:w;vraagNu=null;toon(true)}},
 volgende(){vraagNu=null;toon(true)},weetniet(){ant[vraagNu||VR.find(y=>!klaarMet(y.k)).k]=null;vraagNu=null;toon(true)},
 herzie(w){vraagNu=w;toon(true)},opnieuw(){ant={};vraagNu=null;toon(true)}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled){if(b.dataset.a!=='terugz')$('#toast').innerHTML='';DOE[b.dataset.a](b.dataset.w)}});
document.addEventListener('error',e=>{if(e.target.tagName==='IMG'){e.target.classList.add('stuk')}},true);
document.addEventListener('input',e=>{const t=e.target;if(t.id==='zoek'){zoek=t.value;lijst();$$('.missies,.vandaag').forEach(e=>e.hidden=!!zoek)}
 else if(t.dataset.veld&&blad?.t==='waarn'){const z=D.z.find(x=>x.id===blad.id);if(!z)return;if(t.dataset.veld==='t'){const n=new Date(t.value).getTime();if(n)z.t=n}else z[t.dataset.veld]=t.value;if(t.dataset.veld==='pl')D.plek=t.value;bewaar()}});
document.addEventListener('change',e=>{const f=e.target.files?.[0];if(!f)return;if(e.target.id==='w-foto')fotoErin(blad.id,f);if(e.target.id==='imp')importeer(f)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#laag').innerHTML)dicht();
 if(e.key==='Tab'&&$('#laag').firstChild){const f=$$('#laag button:not([disabled]),#laag a,#laag input,#laag textarea').filter(x=>x.offsetParent);if(!f.length)return;const i=f.indexOf(document.activeElement);if(e.shiftKey?i<=0:i===f.length-1||i<0){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}}});
if(!NU[D.land])D.land='n';
const uitHash=()=>{const h=location.hash.slice(1);if(['leren','jij','spelen','spotten','gids','welke'].includes(h)&&h!==tab){tab=h;toon(true)}};
addEventListener('hashchange',uitHash);
if(D.z.length||Object.keys(D.l).length)D.ob=1;
toon();uitHash();if(!D.ob)welkom();
// melding als er een nieuwe versie op de site staat, ook als de app open bleef
let keek=Date.now();async function versie(){if(!navigator.onLine)return;try{const t=await (await fetch(TREK.sw,{cache:'no-store'})).text(),v=t.match(/const V="([\d.]+)"/)?.[1];if(v&&v!==TREK.v)toast('Er is een nieuwe versie van Trek.',['Ververs','ververs','1'])}catch(e){}}
setTimeout(versie,6000);document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(!Q&&!S&&!blad)toon();if(Date.now()-keek>6e5){keek=Date.now();versie()}});
setTimeout(haalAlles,2500);
if(opslagStuk)toast('Je browser bewaart niets. Zet privémodus uit om je vogels te bewaren.');
if('serviceWorker' in navigator)navigator.serviceWorker.register(TREK.sw,{scope:TREK.scope}).catch(()=>{});
}
