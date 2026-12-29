/* Veri katmanı. ayar.js'de Firebase bilgisi varsa Realtime Database, yoksa yalnızca bu tarayıcıda çalışan deneme kaydı. */
import {initializeApp} from 'firebase/app';
import {getAuth,signInAnonymously,connectAuthEmulator} from 'firebase/auth';
import {getDatabase,ref,onValue,update,connectDatabaseEmulator} from 'firebase/database';

const koy=(o,yol,v)=>{const p=yol.split('/');let q=o;for(const k of p.slice(0,-1))q=q[k]&&typeof q[k]=='object'?q[k]:(q[k]={});if(v==null)delete q[p.at(-1)];else q[p.at(-1)]=v};
const hataYok=()=>{};

function yerel(kod){
 const ad='yerel-'+kod,oku=()=>JSON.parse(localStorage.getItem(ad)||'{}');let cb=hataYok;
 addEventListener('storage',e=>{if(e.key==ad)cb(oku())});
 return{dinle(f){cb=f;queueMicrotask(()=>f(oku()))},async yaz(m,d){const o=oku();for(const[k,v]of Object.entries(m))koy(o,k,v);if(d)o._durum={...o._durum,...d};localStorage.setItem(ad,JSON.stringify(o));cb(o)},simdi:()=>Date.now(),bagli:f=>f(true)};
}
function bulut(kod,ayar){
 const app=initializeApp(ayar),auth=getAuth(app),db=getDatabase(app);
 if(ayar.taklit){connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});connectDatabaseEmulator(db,'127.0.0.1',9000)}
 let fark=0;const giris=signInAnonymously(auth);
 onValue(ref(db,'.info/serverTimeOffset'),s=>{fark=s.val()||0});
 return{
  dinle(f,hata){
   try{const s=localStorage.getItem('son-'+kod);if(s)f(JSON.parse(s),true)}catch{}
   giris.then(()=>onValue(ref(db,'oda/'+kod),s=>{const v=s.val()||{};try{localStorage.setItem('son-'+kod,JSON.stringify(v))}catch{}f(v,false)},hata)).catch(hata)},
  async yaz(m,d){await giris;const u={};for(const[k,v]of Object.entries(m))u[`oda/${kod}/${k}`]=v??null;for(const[k,v]of Object.entries(d||{}))u[`durum/${kod}/${k}`]=v;return update(ref(db),u)},
  simdi:()=>Date.now()+fark,
  bagli:f=>onValue(ref(db,'.info/connected'),s=>f(!!s.val()))};
}
window.veriAc=(kod,ayar)=>ayar?bulut(kod,ayar):yerel(kod);
