import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getDatabase} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";
import {getAuth} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
export {ref,onValue,set,get,update,remove,runTransaction} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";
export {signInAnonymously,signInWithEmailAndPassword,onAuthStateChanged,signOut} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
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
export const vida=(cfg,dn,v)=>{let s=0;for(const m in dn)s+=dn[m]?.[v.id]||0;return Math.max(0,Math.min(v.max,v.max+s))};
