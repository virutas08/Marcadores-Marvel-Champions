import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getDatabase,ref,onValue,set,get,update,remove,increment,serverTimestamp,query,orderByChild,equalTo} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";
import {getAuth,signInAnonymously,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendPasswordResetEmail,onAuthStateChanged,signOut} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
export {ref,onValue,set,get,update,remove,increment,serverTimestamp,query,orderByChild,equalTo,signInAnonymously,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendPasswordResetEmail,onAuthStateChanged,signOut};
const app=initializeApp({
  apiKey:"AIzaSyCgc7n6gdE2UQiXXDyI7odQWxzfbkubqWU",
  authDomain:"marvel-champions-evento.firebaseapp.com",
  databaseURL:"https://marvel-champions-evento-default-rtdb.europe-west1.firebasedatabase.app",
  projectId:"marvel-champions-evento",
  storageBucket:"marvel-champions-evento.firebasestorage.app",
  messagingSenderId:"10758589498",
  appId:"1:10758589498:web:a57bdd9fbece2876877903"});
export const db=getDatabase(app),auth=getAuth(app);

// Colores (aproximados) de los aspectos de Marvel Champions
export const PRESETS={
 "Marvel":{fondo:"#15171c",panel:"#23262e",panel2:"#101216",acento:"#ec1d24",texto:"#f2f2f2",rojo:"#ec1d24",tinta:"#0b0c0f"},
 "Agresión":{fondo:"#1d0a0c",panel:"#4a1217",panel2:"#2b080b",acento:"#f0453f",texto:"#ffe9e6",rojo:"#f0453f",tinta:"#120405"},
 "Justicia":{fondo:"#1d1a07",panel:"#4a3f0c",panel2:"#2b2406",acento:"#f5c82e",texto:"#fff6d1",rojo:"#d9363e",tinta:"#120f03"},
 "Liderazgo":{fondo:"#091521",panel:"#123a5c",panel2:"#0a2238",acento:"#3ea0f0",texto:"#e3f2ff",rojo:"#d9363e",tinta:"#040b12"},
 "Protección":{fondo:"#0a1a0e",panel:"#14502a",panel2:"#0b3018",acento:"#46c26a",texto:"#e4ffeb",rojo:"#d9363e",tinta:"#04110a"}};
export const DEF_TEMA=PRESETS["Marvel"];
export const aplicarTema=t=>{for(const[k,v]of Object.entries({...DEF_TEMA,...t}))document.documentElement.style.setProperty("--"+k,v)};
export const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

// PURE-START
export const ASPECTOS={"Agresión":"#e23b3b","Justicia":"#f5c82e","Liderazgo":"#3ea0f0","Protección":"#46c26a","Reserva":"#e0559b"};
export const HEROES=["Spider-Man","Capitana Marvel","She-Hulk","Iron Man","Pantera Negra","Capitán América","Ms. Marvel","Thor","Viuda Negra","Doctor Strange","Hulk","Ojo de Halcón","Spider-Woman","Ant-Man","Avispa","Quicksilver","Bruja Escarlata","Groot","Rocket Raccoon","Star-Lord","Gamora","Drax","Venom","Nébula","War Machine","Visión","Valquiria","Adam Warlock","Spectrum","Ghost-Spider","Spider-Ham","Miles Morales","Colossus","Shadowcat","Cíclope","Fénix","Lobezno","Tormenta","Gambito","Pícara","Cable","Domino","Psylocke","Ángel","Iceman","Júbilo","Rondador Nocturno","Magneto","Deadpool","Bishop","Magik","X-23"];
export const slug=n=>String(n||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
let off=0;
export const ahora=()=>Date.now()+off;
export const suma=(dn,id)=>{let s=0;for(const m in dn)s+=dn[m]?.[id]||0;return s};
export const vida=(cfg,dn,v)=>Math.max(0,Math.min(v.max,v.max+suma(dn,v.id)));
export const amenaza=(dn,p)=>Math.max(0,Math.min(p.max,(+p.ini||0)+suma(dn,p.id)));
export const fmt=ms=>{const s=Math.ceil(ms/1000);return[s/3600|0,s%3600/60|0,s%60].map(n=>String(n).padStart(2,"0")).join(":")};
export function reloj(cfg){const d=(cfg?.duracion||135)*60000;
 if(cfg?.pausado)return{est:"pausa",ms:cfg.restante??d};
 if(!cfg?.endsAt)return{est:"espera",ms:d};
 const ms=Math.max(0,cfg.endsAt-ahora());return{est:ms?"jugando":"fin",ms}}
export function estado(cfg,dn,st){const V=cfg?.villanos||[],r=reloj(cfg);
 if(V.length&&V.every(v=>vida(cfg,dn,v)<=0)){let m=null,t=-1,tm=-1;for(const k in st||{}){const u=st[k]?.ult||0;if(u>t)t=u;if(k!=="_admin"&&u>tm){tm=u;m=k}}if(t>tm)m=null;return{tipo:"victoria",mesa:m,ts:t,ms:r.ms}}
 return{tipo:r.est==="fin"?"derrota":r.est,ms:r.ms}}
export function tiempo(cfg,dn,st){const E=estado(cfg,dn,st),R=reloj(cfg),tot=(cfg?.duracion||135)*60000;
 if(E.tipo==="victoria"){let ms=R.ms;if(R.est==="jugando"&&E.ts>0)ms=Math.max(0,Math.min(tot,cfg.endsAt-E.ts));
  return{est:"fin",tipo:"victoria",ms,usado:(cfg?.endsAt||cfg?.pausado)?tot-ms:null}}
 if(E.tipo==="derrota")return{est:"fin",tipo:"derrota",ms:0,usado:tot};
 return{...R,tipo:E.tipo,usado:null}}
export const durTxt=ms=>{const s=Math.round(ms/1000),h=s/3600|0,m=s%3600/60|0,x=String(s%60).padStart(2,"0");return h?`${h} h ${String(m).padStart(2,"0")} min ${x} s`:`${m} min ${x} s`};
export function planTiempo(cfg,dn,st,p){const m=+p?.cuenta||0;if(m<=0)return null;
 const tot=(cfg?.duracion||135)*60000,T=tiempo(cfg,dn,st),el=T.est==="espera"?0:Math.max(0,tot-T.ms),c=cfg?.cp?.[p.id]||{},base=+c.base||0,
  used=c.p!=null?(+c.p-base):(el-base),ms=Math.max(0,m*60000-Math.max(0,used));
 return{ms,est:ms<=0&&T.est!=="espera"?"fin":(c.p!=null||T.est==="pausa")?"pausa":T.est==="espera"?"espera":"corre",m}}
export function ranking(st,ms){const ks=new Set([...Object.keys(st||{}),...Object.keys(ms||{})]);
 return[...ks].map(m=>({mesa:m,danio:st?.[m]?.danio||0,cura:st?.[m]?.cura||0,golpes:st?.[m]?.golpes||0,amSube:st?.[m]?.amSube||0,amBaja:st?.[m]?.amBaja||0,heroes:Object.values(ms?.[m]?.heroes||{})})).filter(r=>r.golpes||r.amSube||r.amBaja||r.heroes.length).sort((a,b)=>b.danio-a.danio||a.mesa-b.mesa)}
export const MSG_DEF={derrotado:"El villano {nombre} ha sido derrotado. ¡Vamos héroes, ya falta menos para la victoria!"};
export function vigilante(cb){let prev=null,fired=null,prevP=null,prevT=null;
 return(cfg,dn,st)=>{const V=cfg?.villanos||[],P=cfg?.planes||[];if(!V.length&&!P.length)return;
  const E=estado(cfg,dn,st),dead=V.filter(v=>vida(cfg,dn,v)<=0);
  if(prev&&E.tipo!=="victoria")dead.filter(v=>!prev.has(v.id)).forEach(v=>cb({k:"villano",v}));
  prev=new Set(dead.map(v=>v.id));
  const pe=new Map(P.map(p=>{const a=amenaza(dn,p);return[p.id,a<=0?"cero":a>=p.max?"max":null]}));
  if(prevP)P.forEach(p=>{const n=pe.get(p.id),o=prevP.get(p.id);if(n&&n!==o){const t=n==="cero"?p.msgCero:p.msgMax;if(t&&t.trim())cb({k:"plan",p,t:n,txt:t})}});
  prevP=pe;
  const pt=new Map(P.map(p=>{const x=planTiempo(cfg,dn,st,p);return[p.id,!!x&&x.est==="fin"]}));
  if(prevT)P.forEach(p=>{if(pt.get(p.id)&&!prevT.get(p.id))cb({k:"plan",p,t:"tiempo",txt:(p.msgTiempo&&p.msgTiempo.trim())||`El tiempo del plan «${p.nombre}» se ha agotado.`})});
  prevT=pt;
  const R=reloj(cfg),tot=(cfg.duracion||135)*60000,al=(cfg.alarmas||[]).filter(a=>a&&+a.min>0&&a.min*60000<tot),first=!fired;fired=fired||new Set();
  al.forEach(a=>{if(E.tipo==="victoria")return;const id=a.min+"|"+a.texto,past=(R.est==="jugando"||R.est==="pausa")&&R.ms<=a.min*60000;
   if(!past){fired.delete(id);return}
   if(!fired.has(id)){fired.add(id);if(!first)cb({k:"alarma",a,ms:R.ms})}})}}
export const VERSION="2.1.0";
export const SPLASH='<div class="splash"><img src="logo.webp?v=2.1.0" alt=""><p class="est">Conectando…</p></div>';
export const FESTIVOS={
 "Navidad":{adorno:"navidad",colores:{fondo:"#0b2418",panel:"#143c29",panel2:"#092719",acento:"#d8aa60",texto:"#f6e2b1",rojo:"#c83e43",tinta:"#241a13"}},
 "Halloween":{adorno:"halloween",colores:{fondo:"#130a1c",panel:"#2a1540",panel2:"#160b24",acento:"#ff8a1f",texto:"#f4e6ff",rojo:"#c0392b",tinta:"#0a0510"}},
 "Carnaval":{adorno:"carnaval",colores:{fondo:"#1b1033",panel:"#3a1d6e",panel2:"#231046",acento:"#ffd23f",texto:"#fff6ff",rojo:"#ff3d81",tinta:"#0e0620"}},
 "Semana Santa":{adorno:"semanasanta",colores:{fondo:"#170c22",panel:"#3b1f52",panel2:"#1f0f2c",acento:"#d4af37",texto:"#f3e9d2",rojo:"#8a2346",tinta:"#0b0510"}},
 "Fin de verano":{adorno:"verano",colores:{fondo:"#0d2730",panel:"#1d4a57",panel2:"#0c2129",acento:"#ff9a3c",texto:"#fff1de",rojo:"#e4572e",tinta:"#07161b"}}};
export const ADORNOS={
 navidad:{nombre:"Navidad",p:["❄","❅","❆","✨"],e:["🎄","🎁"],mov:"cae"},
 halloween:{nombre:"Halloween",p:["🦇","👻","🕸️","🎃"],e:["🎃","🦇"],mov:"cae"},
 carnaval:{nombre:"Carnaval",p:["🎊","🎉","🎈","⭐"],e:["🎭","🎉"],mov:"cae"},
 semanasanta:{nombre:"Semana Santa",p:["✨","🕯️","·","✨"],e:["🕯️","🕯️"],mov:"sube"},
 verano:{nombre:"Fin de verano",p:["🍂","🍁","☀️","🐚"],e:["🌅","🐚"],mov:"cae"}};
export function aplicarAdorno(k){const a=ADORNOS[k],r=document.documentElement.style;let c=document.getElementById("adorno");
 if((c?.dataset.k||"")===(k||""))return;
 if(!a){c?.remove();r.removeProperty("--ad-i");r.removeProperty("--ad-d");return}
 if(!c){c=document.createElement("div");c.id="adorno";document.body.appendChild(c)}
 c.dataset.k=k;c.className=a.mov;const n=innerWidth>900?30:16;
 c.innerHTML=Array.from({length:n},(_,i)=>`<i style="left:${(i*100/n+Math.random()*4)%100}%;font-size:${12+Math.random()*14|0}px;animation-duration:${9+Math.random()*10}s;animation-delay:-${Math.random()*14}s">${a.p[i%a.p.length]}</i>`).join("");
 r.setProperty("--ad-i",`"${a.e[0]}"`);r.setProperty("--ad-d",`"${a.e[1]||a.e[0]}"`)}
// PURE-END

onValue(ref(db,".info/serverTimeOffset"),s=>{off=s.val()||0});
export function pitido(){try{const c=new(window.AudioContext||window.webkitAudioContext)();[0,.35,.7].forEach(t=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=880;o.connect(g);g.connect(c.destination);g.gain.setValueAtTime(.2,c.currentTime+t);g.gain.setValueAtTime(0,c.currentTime+t+.2);o.start(c.currentTime+t);o.stop(c.currentTime+t+.25)})}catch(e){}}
export function aviso(html,cls="",dur=8000){let t=document.getElementById("toast");if(!t){t=document.createElement("div");t.id="toast";document.body.appendChild(t)}
 t.className="toast "+cls;t.innerHTML=html;t.style.display="block";clearTimeout(aviso.t);aviso.t=setTimeout(()=>{t.style.display="none"},dur)}

// Fotos de héroes (se cargan solo las que hacen falta)
const cache={},pend=new Set();let cbk=()=>{};
export const onImg=f=>{cbk=f};
export const heroImg=id=>{if(!id)return"";if(id in cache)return cache[id];
 if(!pend.has(id)){pend.add(id);get(ref(db,"heroesImg/"+id)).then(s=>{cache[id]=s.val()||"";cbk()}).catch(()=>{cache[id]=""})}return""};
export const precargar=async ids=>{await Promise.all(ids.map(async id=>{if(!id||id in cache)return;try{cache[id]=(await get(ref(db,"heroesImg/"+id))).val()||""}catch(e){cache[id]=""}}))};
export const chips=l=>(l||[]).map(h=>{const im=heroImg(slug(h.nombre));
 return`<span class="hh">${im?`<img src="${im}" alt="">`:`<b>${esc((h.nombre||"?")[0])}</b>`}<span>${esc(h.nombre)}${h.aspecto?` <i style="color:${ASPECTOS[h.aspecto]||"inherit"};font-style:normal">●</i>`:""}</span></span>`}).join("");
