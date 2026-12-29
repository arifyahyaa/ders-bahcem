/* Şarkı dosyası yardımcıları: etiket okuma (ID3 / m4a), kapak küçültme, cihazda saklama, base64 */
const PARCA=6e5;
/* cihazdaki kopya: 'm' = {kimlik: Blob}; 's' = eski sürümde yalnız bu cihaza eklenenler */
const depo=(ad,f)=>new Promise((ok,no)=>{const q=indexedDB.open('sarkilar',2);q.onupgradeneeded=()=>{const d=q.result;for(const[k,o]of[['s',{autoIncrement:true}],['m',{}]])if(!d.objectStoreNames.contains(k))d.createObjectStore(k,o)};q.onerror=()=>no(q.error);
 q.onsuccess=()=>{const d=q.result,t=d.transaction(ad,'readwrite'),i=f(t.objectStore(ad));t.oncomplete=()=>{ok(i?.result);d.close()};t.onerror=t.onabort=()=>{no(t.error);d.close()}}});
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
const b64coz=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
/* dosyanın içindeki ad, sanatçı ve kapak. Bozuk etiket şarkıyı engellemez. */
function etiketOku(u){const e={ad:'',alt:'',resim:null},lat=(a,b)=>String.fromCharCode(...u.subarray(a,b)),n32=(d,i)=>d[i]*16777216+(d[i+1]<<16)+(d[i+2]<<8)+d[i+3],n28=(d,i)=>(d[i]&127)<<21|(d[i+1]&127)<<14|(d[i+2]&127)<<7|d[i+3]&127;
 const coz=(k,d)=>{const t=new TextDecoder(k==3?'utf-8':k==2?'utf-16be':k==1?(d[0]==0xfe&&d[1]==0xff?'utf-16be':'utf-16le'):'windows-1254').decode(d);return t.replace(/^\ufeff/,'').split('\0').find(Boolean)?.trim()||''};
 const temiz=d=>{const o=[];for(let i=0;i<d.length;i++){o.push(d[i]);if(d[i]==255&&d[i+1]===0)i++}return Uint8Array.from(o)};
 try{
  if(lat(0,3)=='ID3'){const v=u[3],bay=u[5];let d=u.subarray(10,10+n28(u,6)),i=0;if(bay&128&&v<4)d=temiz(d);if(bay&64&&v>2)i=v==4?n28(d,0):n32(d,0)+4;const bas=v==2?6:10,kl=v==2?3:4;
   while(i+bas<d.length&&d[i]){const ad=String.fromCharCode(...d.subarray(i,i+kl)),boy=v==2?(d[i+3]<<16)+(d[i+4]<<8)+d[i+5]:v==4?n28(d,i+4):n32(d,i+4);let f=d.subarray(i+bas,i+bas+boy);if(v==4){const b=d[i+9];if(b&1)f=f.subarray(4);if(b&2)f=temiz(f)}i+=bas+boy;if(!boy)continue;
    if(/^TT2$|^TIT2$/.test(ad))e.ad=coz(f[0],f.subarray(1));else if(/^TP1$|^TPE1$/.test(ad))e.alt=coz(f[0],f.subarray(1));
    else if(/^PIC$|^APIC$/.test(ad)&&!e.resim){let j=1,tur='image/jpeg';if(v==2)j=4;else{const s=f.indexOf(0,1);tur=String.fromCharCode(...f.subarray(1,s));j=s+1}j++;if(f[0]==1||f[0]==2){while(j+1<f.length&&(f[j]||f[j+1]))j+=2;j+=2}else j=f.indexOf(0,j)+1;e.resim=new Blob([f.subarray(j)],{type:/\//.test(tur)?tur:'image/jpeg'})}}}
  else if(lat(4,8)=='ftyp'){const gez=(a,b)=>{while(a+8<=b){const n=n32(u,a),t=lat(a+4,a+8);if(n<8)return;const s=Math.min(b,a+n);if(/^(moov|udta|ilst)$/.test(t))gez(a+8,s);else if(t=='meta')gez(a+12,s);else if(t=='©nam'||t=='©ART'||t=='covr'){const d=u.subarray(a+24,s);if(t=='covr')e.resim=new Blob([d]);else e[t=='©nam'?'ad':'alt']=new TextDecoder().decode(d).trim()}a=s}};gez(0,u.length)}
 }catch{}
 return e}
/* kare kırpılmış 320 piksel kapak; açılamayan resimde null */
async function kapakYap(b){try{const u=URL.createObjectURL(b),i=new Image;i.src=u;await i.decode();const n=Math.min(i.naturalWidth,i.naturalHeight),c=document.createElement('canvas');c.width=c.height=320;c.getContext('2d').drawImage(i,(i.naturalWidth-n)/2,(i.naturalHeight-n)/2,n,n,0,0,320,320);URL.revokeObjectURL(u);return await new Promise(o=>c.toBlob(o,'image/jpeg',.82))}catch{return null}}
