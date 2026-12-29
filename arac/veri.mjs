/* Veri katmanı. ayar.js'de Firebase bilgisi varsa Realtime Database, yoksa yalnızca bu tarayıcıda çalışan deneme kaydı. */
import {initializeApp} from 'firebase/app';
import {getAuth,signInAnonymously,connectAuthEmulator,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendPasswordResetEmail,signOut,GoogleAuthProvider,signInWithPopup,signInWithCredential} from 'firebase/auth';
import {getDatabase,ref,get,onValue,update,connectDatabaseEmulator} from 'firebase/database';

const koy=(o,yol,v)=>{const p=yol.split('/');let q=o;for(const k of p.slice(0,-1))q=q[k]&&typeof q[k]=='object'?q[k]:(q[k]={});if(v==null)delete q[p.at(-1)];else q[p.at(-1)]=v};
const hataYok=()=>{};

function yerel(kod){
 const ad='yerel-'+kod,oku=()=>JSON.parse(localStorage.getItem(ad)||'{}');let cb=hataYok;
 addEventListener('storage',e=>{if(e.key==ad)cb(oku())});
 return{dinle(f){cb=f;queueMicrotask(()=>f(oku()))},async yaz(m,d){const o=oku();for(const[k,v]of Object.entries(m))koy(o,k,v);if(d)o._durum={...o._durum,...d};localStorage.setItem(ad,JSON.stringify(o));cb(o)},simdi:()=>Date.now(),isaret(){},bagli:f=>f(true)};
}
let bag;
function baglan(ayar){if(bag)return bag;
 const app=initializeApp(ayar),auth=getAuth(app),db=getDatabase(app);
 if(ayar.taklit){connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});connectDatabaseEmulator(db,'127.0.0.1',9000)}
 return bag={auth,db}}
/* mail ile giriş: uye/{kod}/{kisi}=uid (kim hangi avatar), kisi/{uid}={kod,kisi} (hesabın bahçesi) */
function hesap(ayar){const{auth,db}=baglan(ayar),oku=async y=>(await get(ref(db,y))).val();auth.languageCode='tr';
 return{hazir:auth.authStateReady(),mail:()=>auth.currentUser?.email||'',
  /* pencere doğrudan dokunuşla açılmalı, araya bekleme girerse Safari engeller; taklitte pencere yerine deneme hesabı */
  google:()=>{if(ayar.taklit)return signInWithCredential(auth,GoogleAuthProvider.credential(JSON.stringify({sub:ayar.taklitMail,email:ayar.taklitMail,email_verified:true})));const g=new GoogleAuthProvider();g.setCustomParameters({prompt:'select_account'});return signInWithPopup(auth,g)},
  gir:(m,s)=>signInWithEmailAndPassword(auth,m,s),ac:(m,s)=>createUserWithEmailAndPassword(auth,m,s),sifre:m=>sendPasswordResetEmail(auth,m),cik:()=>signOut(auth),
  bahcem:()=>oku('kisi/'+auth.currentUser.uid),
  uyeOl:(kod,kisi)=>update(ref(db),{[`uye/${kod}/${kisi}`]:auth.currentUser.uid,['kisi/'+auth.currentUser.uid]:{kod,kisi}}),
  davet:async kod=>({ad:await oku(`oda/${kod}/ad`),uye:await oku('uye/'+kod)||{},ben:auth.currentUser.uid})}}
function bulut(kod,ayar){
 const{auth,db}=baglan(ayar);
 let fark=0;const giris=auth.authStateReady().then(()=>auth.currentUser||signInAnonymously(auth));
 /* sunucuya ulaşmadan sayfa kapanırsa kalıcı kayıtlar kaybolmasın: bekleyenler cihazda tutulur, açılışta yeniden gönderilir */
 const KY='kuyruk-'+kod,kuyruk=()=>{try{return JSON.parse(localStorage.getItem(KY)||'{}')}catch{return{}}},sakla=q=>{try{localStorage.setItem(KY,JSON.stringify(q))}catch{}},
  kalici=m=>Object.fromEntries(Object.entries(m).filter(([k])=>/^(ekim|ceza|olay|ders|ad)(\/|$)/.test(k))),
  sil=id=>{const q=kuyruk();delete q[id];sakla(q)},tam=m=>Object.fromEntries(Object.entries(m).map(([k,x])=>[`oda/${kod}/${k}`,x??null]));
 giris.then(async()=>{for(const[id,m]of Object.entries(kuyruk()).sort()){try{await update(ref(db),tam(m))}catch{}sil(id)}}).catch(hataYok);
 onValue(ref(db,'.info/serverTimeOffset'),s=>{fark=s.val()||0});
 return{
  dinle(f,hata){
   try{const s=localStorage.getItem('son-'+kod);if(s)f(JSON.parse(s),true)}catch{}
   giris.then(()=>onValue(ref(db,'oda/'+kod),s=>{const v=s.val()||{};try{localStorage.setItem('son-'+kod,JSON.stringify(v))}catch{}f(v,false)},hata)).catch(hata)},
  async yaz(m,d){const p=kalici(m),id=Date.now()+'-'+Math.random().toString(36).slice(2,7);if(Object.keys(p).length)sakla({...kuyruk(),[id]:p});
   await giris;const u=tam(m);for(const[k,x]of Object.entries(d||{}))u[`durum/${kod}/${k}`]=x;try{await update(ref(db),u)}finally{sil(id)}},
  /* kestirmenin bıraktığı 'yasaklı uygulama açıldı' işareti (sunucu saati) */
  isaret:(kisi,f)=>giris.then(()=>onValue(ref(db,`acildi/${kod}/${kisi}`),s=>s.val()&&f(s.val()),hataYok)).catch(hataYok),
  /* Şarkılar: sarki/{kod}/{id}=bilgi, sarkiveri/{kod}/{id}/{n|k<sürüm>}=base64 parça ya da kapak.
     Ses, seans iletilerini bekletmesin diye canlı bağlantıdan değil ayrı isteklerle taşınır. */
  sarkilar:(f,h)=>giris.then(()=>onValue(ref(db,'sarki/'+kod),s=>f(s.val()||{}),h)).catch(h),
  sarkiBilgi:(id,m)=>update(ref(db),Object.fromEntries(Object.entries(m).map(([k,x])=>[`sarki/${kod}/${id}/${k}`,x]))),
  sarkiSil:id=>update(ref(db),{[`sarki/${kod}/${id}`]:null,[`sarkiveri/${kod}/${id}`]:null}),
  parca:async(id,n,veri)=>{await giris;const t=await auth.currentUser.getIdToken(),taban=ayar.taklit?'http://127.0.0.1:9000':ayar.databaseURL,q=new URLSearchParams({auth:t,...(ayar.taklit?{ns:new URL(ayar.databaseURL).hostname.split('.')[0]}:{}),...(veri==null?{}:{print:'silent'})});
   const c=await fetch(`${taban}/sarkiveri/${kod}/${id}/${n}.json?${q}`,veri==null?{}:{method:'PUT',body:JSON.stringify(veri)});if(!c.ok)throw Error(c.status==401||c.status==403?'permission':'network '+c.status);return veri==null?c.json():null},
  simdi:()=>Date.now()+fark,
  bagli:f=>onValue(ref(db,'.info/connected'),s=>f(!!s.val()))};
}
window.veriAc=(kod,ayar)=>ayar?bulut(kod,ayar):yerel(kod);
window.hesapAc=ayar=>ayar?hesap(ayar):null;
