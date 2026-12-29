/* Uygulama: ekranlar ve ortak verinin ekrana dökülmesi. k alanı: iki | o | sen (o: uzun saçlı avatar, sen: kısa saçlı avatar) */
{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,gun=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const bugun=new Date();bugun.setHours(0,0,0,0);const Y=bugun.getFullYear(),B=iso(bugun),ileri=n=>iso(new Date(Y,bugun.getMonth(),bugun.getDate()+n));
const KIM={sen:'',o:''};let ben='sen',es='o',kod='',V=null,D={},yuklendi=false,bagli=true,gelen=null;
const yeniId=(n=20)=>{const a='abcdefghijkmnpqrstuvwxyz23456789';return[...crypto.getRandomValues(new Uint8Array(n))].map(x=>a[x%32]).join('')};
/* Türkçe iyelik eki: Ayşe’nin, Can’ın */
const nin=ad=>{const v=[...ad.toLocaleLowerCase('tr')].filter(c=>'aıoueiöü'.includes(c)).pop()||'i',e={a:'ı',ı:'ı',o:'u',u:'u',e:'i',i:'i',ö:'ü',ü:'ü'}[v];return `${ad}’${'aıoueiöü'.includes(ad.at(-1)?.toLocaleLowerCase('tr'))?'n':''}${e}n`};
const sureK=d=>d<600?saat(d):Math.round(d/60)+' saat';
const saat=d=>d<60?d+' dk':Math.floor(d/60)+' sa'+(d%60&&d<6000?' '+d%60+' dk':'');
const topla=ek=>{const g={};ek.flat().forEach(e=>{const x=g[e.t]||(g[e.t]={sen:0,o:0});if(!e.sol&&!e.geri)for(const k of['sen','o'])if(e.k==k||e.k=='iki')x[k]+=e.dk});return g};
const sev=d=>d<=0?0:d<60?1:d<180?2:d<300?3:4;
let S={v:3,ekran:'ana',ekim:Array.from({length:12},()=>[]),yakin:false,ozel:false,hava:'acik',kisi:'iki',gorunum:'ay',sure:25,birlikte:true,seans:null,cezalar:[],ders:'o',tak:[Y,bugun.getMonth()],secili:null,
 dersler:{o:[],sen:[]},olay:[]};
let uyari=0,bahce=[];
/* bir solma = bir ceza pomodorosu; ceza saate sayılır, bahçeye çiçek getirmez */
const UYARI=5,CEZA=25;
/* S.cezalar: {kim, m, i}; m ve i solan çiçeğin yeri. İkisi birlikte yaparsa o çiçek yeniden açar (geri) */
let kart='',seri=0;
const ceza=k=>S.cezalar.filter(c=>c.kim==k).length,cezaVar=()=>ceza(ben)?ben:ceza(es)?es:'';
/* birlikte çalışılan günlerin serisi. Haftada (Pzt-Paz) 2 boş gün hakkı var, boş günler art arda gelemez.
   Boş gün seriyi bozmaz ama artırmaz; bugün henüz bitmediği için boş sayılmaz */
const BOS=2,pzt=n=>{const d=gun(ileri(n));return n-(d.getDay()+6)%7};let hak=BOS;
const seriBul=()=>{const g=new Set(Object.values(D.ekim||{}).filter(e=>e.k=='iki'&&!e.sol).map(e=>e.t)),bos={};let n=0,d=g.has(B)?0:-1,son=d;
 for(;;d--){if(g.has(ileri(d))){n++;son=d;continue}const h=pzt(d);bos[h]=(bos[h]||0)+1;if(bos[h]>BOS||!g.has(ileri(d-1)))break}
 let u=0;for(let q=pzt(0);q<0;q++)if(q>son&&!g.has(ileri(q)))u++;hak=!g.has(B)&&!g.has(ileri(-1))?0:Math.max(0,BOS-u);return n};
const DERSLER=false,MUZIK=false;
let gunler={},kum=[],ekle=false,bilgi='',sor=false,seansNot='',kopuk=false,sifirTum=false,toplu=false,hepsiO=false,acikO='',kesKim='',sonuc='';
const ek=n=>{const m={0:"'ı",1:"'i",2:"'si",3:"'ü",4:"'ü",5:"'i",6:"'sı",7:"'si",8:"'i",9:"'u"};return n&&n%10==0?({10:"'u",20:"'si",30:"'u",40:"'ı",50:"'si"}[n%100]||"'ı"):m[n%10]};
const durum=d=>{const t=d.k.length,b=d.k.filter(x=>x[1]).length;return t?(b==t?`${t} notun hepsi bitti`:b?`${t} notun ${b}${ek(b)} bitti`:`${t} not var, daha başlanmadı`):'Henüz not eklenmedi'};
const hesapla=()=>{gunler=topla(S.ekim);bahce=S.ekim.map(l=>l.filter(e=>!e.cz));seri=seriBul();kelebekVar=seri>=7;let a=0;kum=S.ekim.map((l,m)=>{a+=l.reduce((n,e)=>n+(e.sol||e.geri?0:e.dk*(e.k=='iki'?2:1)),0)/60;return m>bugun.getMonth()?0:a})};
const top=(k,f)=>Object.entries(gunler).reduce((a,[t,g])=>a+(f(t)?g[k]:0),0);
const hafta=ileri(-((bugun.getDay()+6)%7));
const seg=(ad,l,v)=>`<div class="sec">${l.map(([k,t])=>`<button data-a="${ad}" data-v="${k}" aria-pressed="${k==v}">${t}</button>`).join('')}</div>`;

function takvim(y,m,hucre){const ilk=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate();return `<div class="gun">${['Pt','Sa','Ça','Pe','Cu','Ct','Pz'].map(a=>`<div class="ad">${a}</div>`).join('')}${'<div class="bos"></div>'.repeat(ilk)}${Array.from({length:n},(_,i)=>hucre(iso(new Date(y,m,i+1)),i+1)).join('')}</div>`}

/* müzik: kitaplık, sıra ve çalar */
const IK=Object.fromEntries(Object.entries({sol:'9,3,2,10 7,5,2,6 5,7,2,2',sag:'5,3,2,10 7,5,2,6 9,7,2,2',cal:'4,2,3,12 7,4,2,8 9,5,2,6 11,7,2,2',dur:'4,3,3,10 9,3,3,10',ileri:'2,3,2,10 4,4,2,8 6,6,2,4 8,7,1,2 11,3,2,10',geri:'3,3,2,10 7,7,1,2 8,6,2,4 10,4,2,8 12,3,2,10',sira:'2,3,12,2 2,7,12,2 2,11,8,2',karis:'2,4,3,2 5,6,2,2 7,8,2,2 9,10,4,2 2,10,3,2 5,8,2,2 7,6,2,2 9,4,4,2 12,2,1,6 12,8,1,6',tut:'5,3,2,2 9,3,2,2 5,7,2,2 9,7,2,2 5,11,2,2 9,11,2,2',arti:'7,2,2,12 2,7,12,2',disli:'7,0,2,3 7,13,2,3 0,7,3,2 13,7,3,2 2,2,3,3 11,2,3,3 2,11,3,3 11,11,3,3 4,3,8,3 4,10,8,3 3,4,3,8 10,4,3,8',sil:'3,3,2,2 5,5,2,2 7,7,2,2 9,9,2,2 11,11,2,2 11,3,2,2 9,5,2,2 5,9,2,2 3,11,2,2'}).map(([k,v])=>[k,`<svg viewBox="0 0 16 16" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true">${v.split(' ').map(q=>{const[a,b,c,d]=q.split(',');return `<rect x="${a}" y="${b}" width="${c}" height="${d}" fill="currentColor"/>`}).join('')}</svg>`]));
let sarki=[],sira=[],yerS=-1,siraAcik=false,duzen=false,sesNot='',kapakIcin='';
/* sarki: {id,ad,alt,boy,parca,tur,kv,url,kapak,yok}. Silinen şarkı 'yok' olur ki sıradaki yerler kaymasın. */
const SINIR=500e6,liste=()=>sarki.map((q,i)=>[q,i]).filter(([q])=>!q.yok),mb=n=>(n/1e6).toFixed(n<1e7?1:0).replace('.',',')+' MB';
const NOTA='<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="M6 3h7v2H6zM6 5h1v7H6zM12 5h1v5h-1zM3 11h3v3H3zM9 9h3v3H9z"/></svg>';
const kapakHTML=(q,c)=>q?.kapak?`<img class="${c}" src="${q.kapak}" alt="">`:`<span class="${c} bosk">${NOTA}</span>`;
const sesDurum=t=>{sesNot=t;document.querySelectorAll('.sesnot').forEach(e=>e.textContent=t)};
const sesHata=e=>/permission/i.test(String(e?.code||e?.message))?'Şarkılara izin yok. Firebase kurallarını yenilemek gerekiyor.':'Olmadı, internetini kontrol edip yeniden dene.';
/* bilgiler gelince: kapaklar bir kez iner, sonra cihazdan okunur */
function sarkilarGeldi(m){for(const[id,x]of Object.entries(m).sort((a,b)=>(a[1].t||0)-(b[1].t||0))){let q=sarki.find(q=>q.id==id);if(!q)sarki.push(q={id});const eski=q.kv;Object.assign(q,{kv:0,alt:''},x,{yok:false});if(q.kv&&q.kv!=eski)kapakAl(q)}
 for(const q of sarki)if(!m[q.id]&&!q.yerel)q.yok=true;if(!elde()&&(S.ekran=='muzik'||S.seans||S.mola))ciz()}
async function kapakAl(q){const k=q.id+'k'+q.kv;try{let b=await depo('m',o=>o.get(k)).catch(()=>null);if(!b&&V.parca){b=new Blob([b64coz(await V.parca(q.id,'k'+q.kv))],{type:'image/jpeg'});depo('m',o=>o.put(b,k)).catch(()=>{})}if(b){q.kapak=URL.createObjectURL(b);if(!elde())ciz()}}catch{}}
/* ses: önce cihazdaki kopya, yoksa parçaları indir ve sakla */
function sesAl(q,goster){return q.url?Promise.resolve(q.url):q.is||=(async()=>{let b=await depo('m',o=>o.get(q.id)).catch(()=>null);if(!b){const l=[];let n=0;for(let i=0;i<q.parca;i+=3)await Promise.all([0,1,2].filter(k=>i+k<q.parca).map(async k=>{l[i+k]=b64coz(await V.parca(q.id,i+k));if(q.goster)sesDurum(`İniyor, %${Math.round(++n/q.parca*100)}`)}));b=new Blob(l,{type:q.tur||'audio/mpeg'});depo('m',o=>o.put(b,q.id)).catch(()=>{})}return q.url=URL.createObjectURL(b)})().finally(()=>q.is=null)}
async function sarkiEkle(f){let u;try{u=new Uint8Array(await f.arrayBuffer())}catch{return 'okunamadı'}
 if(u.length>15e6)return '15 MB’den büyük';if(V.parca&&liste().reduce((t,[q])=>t+(q.boy||0),0)+u.length>SINIR)return 'yer kalmadı';
 const e=etiketOku(u),k=e.resim&&await kapakYap(e.resim),id=yeniId(12),n=Math.ceil(u.length/PARCA),q={ad:(e.ad||f.name.replace(/\.[^.]+$/,'')).slice(0,120),alt:e.alt.slice(0,120),boy:u.length,parca:n,tur:/m4a|mp4/.test(f.type+f.name)?'audio/mp4':/wav/.test(f.type+f.name)?'audio/wav':'audio/mpeg',kv:k?1:0,t:V.simdi(),kim:ben};
 await depo('m',o=>o.put(new Blob([u],{type:q.tur}),id)).catch(()=>{});if(k)await depo('m',o=>o.put(k,id+'k1')).catch(()=>{});
 if(!V.parca){sarki.push({...q,id,yerel:1,url:URL.createObjectURL(f),kapak:k?URL.createObjectURL(k):''});ciz();return ''}
 try{for(let i=0;i<n;i++){sesDurum(`Yükleniyor: ${q.ad}, %${Math.round(i/n*100)}`);await V.parca(id,i,b64(u.subarray(i*PARCA,(i+1)*PARCA)))}if(k)await V.parca(id,'k1',b64(new Uint8Array(await k.arrayBuffer())));await V.sarkiBilgi(id,q);return ''}
 catch(x){V.sarkiSil(id).catch(()=>{});depo('m',o=>o.delete(id)).catch(()=>{});return sesHata(x)}}
let ekleniyor=false;
async function sarkilarEkle(l){if(ekleniyor)return;ekleniyor=true;const kotu=[];let n=0;for(const f of l){const h=await sarkiEkle(f);if(h)kotu.push(`${f.name}: ${h}`);else n++}ekleniyor=false;sesDurum([n?`${n} şarkı eklendi.`:'',...kotu].filter(Boolean).join(' '));ciz();return!kotu.length}
/* eski sürümde yalnız bu cihaza eklenen şarkıları ortak yere taşı */
async function eskiSarkilar(){try{const a=await depo('s',o=>o.getAllKeys()),l=await depo('s',o=>o.getAll());for(let i=0;i<l.length;i++){const f=new File([l[i].b],l[i].b.name||l[i].ad+'.mp3',{type:l[i].b.type});if(!await sarkiEkle(f))await depo('s',o=>o.delete(a[i]))}if(l.length){sesDurum('');ciz()}}catch{}}
const an=()=>sarki[sira[yerS]],karistir=(l,h_)=>{l=l.slice();for(let i=l.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l};
/* iPhone sesi yalnız dokunuşla başlatır: indirme sürerken sessiz bir an çalınır ki sonra kendiliğinden başlayabilsin */
const SESSIZ='data:audio/wav;base64,UklGRjQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YRAAAACAgICAgICAgICAgICAgICA';
let calSira=0;
function cal(p){yerS=p;const q=an(),a=$('ses'),no=++calSira;if(!q)return;const basla=()=>{a.loop=false;a.src=q.url;a.play().catch(()=>{});const s=sarki[sira[(p+1)%sira.length]];if(s&&s!=q&&!s.yok)sesAl(s).catch(()=>{})};
 sarki.forEach(x=>x.goster=x==q);if(q.url)return basla();a.loop=true;a.src=SESSIZ;a.play().catch(()=>{});sesDurum('İniyor');sesAl(q).then(()=>{if(no==calSira){sesDurum('');basla()}},e=>{if(no==calSira){a.removeAttribute('src');sesDurum(sesHata(e))}})}
const baslat=ilk=>{const l=karistir(liste().map(([,i])=>i).filter(i=>i!==ilk));sira=ilk==null?l:[ilk,...l];if(sira.length)cal(0)};
const sureM=t=>isFinite(t)?Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):'0:00';
function sureYaz(){const a=$('ses'),c=$('cizgi');if(!c)return;c.max=isFinite(a.duration)?a.duration:1;c.value=a.currentTime;$('gecen').textContent=sureM(a.currentTime);$('toplam').textContent=sureM(a.duration)}
let silP=-1,srk=null,bekle=false;
const muzik=(hepsi=true)=>{if(!MUZIK)return '';const q=an(),oy=q&&!$('ses').paused;return `<div class="calar"><div class="sat" style="justify-content:flex-start">${kapakHTML(q,'kapak')}<div><h3>${q?esc(q.ad):'Şarkılarımız'}</h3><p>${q?esc(q.alt):liste().length?liste().length+' şarkı, karışık çalar':'Müzik sayfasından şarkı ekle'}</p><p class="sesnot" role="status">${esc(sesNot)}</p></div></div>
 <input type="range" id="cizgi" aria-label="Şarkıda ilerle" min="0" max="1" step="0.1" value="0" ${q?'':'disabled'}><div class="sat zmn"><span id="gecen">0:00</span><span id="toplam">0:00</span></div>
 <div class="dgm"><button data-a="karistir" aria-label="Yeniden karıştır">${IK.karis}</button><button data-a="geri" aria-label="Önceki şarkı" ${q?'':'disabled'}>${IK.geri}</button><button class="oyn" data-a="oynat" aria-label="${oy?'Durdur':'Çal'}">${oy?IK.dur:IK.cal}</button><button data-a="ilerle" aria-label="Sonraki şarkı" ${q?'':'disabled'}>${IK.ileri}</button><button data-a="sira" aria-label="Sıra" aria-pressed="${siraAcik}">${IK.sira}</button></div>
 ${siraAcik?`<div class="siradaki"><h3>Çalma sırası</h3>${sira.length>1?'<p style="font-size:14px">Yerini değiştirmek için basılı tutup sürükle.</p>':''}${sira.map((i,p)=>`<div class="ss${p==yerS?' simdi':''}" data-p="${p}"><button class="adi" data-a="atla" data-v="${p}">${p==yerS?IK.cal:IK.tut}<span>${esc(sarki[i].ad)}</span></button><button class="${silP==p?'emin':''}" data-a="cikar" data-v="${p}" aria-label="${silP==p?'Sıradan çıkarmayı onayla':'Sıradan çıkar'}">${silP==p?'Çıkar':IK.sil}</button></div>`).join('')||'<p>Sıra boş. Çala basınca şarkılar karışık sıralanır.</p>'}</div>`:''}</div>
 ${hepsi?`<div class="sat" style="margin:20px 0 6px"><h3>Bütün şarkılar</h3><div style="display:flex;gap:8px">${liste().length?`<button class="k" data-a="duzen" aria-pressed="${duzen}">${duzen?'Bitti':'Düzenle'}</button>`:''}<button class="k" data-a="dosya">Şarkı ekle</button></div></div>
 ${liste().map(([q2,i])=>`<div class="ssat"><button class="sarki" data-a="sec" data-v="${i}" ${q&&sira[yerS]==i?'aria-current="true"':''}>${kapakHTML(q2,'kck')}<span><b>${esc(q2.ad)}</b>${q2.alt?`<br><small>${esc(q2.alt)}</small>`:''}</span></button>${duzen?`<button class="k" data-a="fotoSec" data-v="${q2.id}">Fotoğraf</button><button class="k" data-a="sarkiSil" data-v="${q2.id}">${silK=='s'+q2.id?'Emin misin?':'Sil'}</button>`:''}</div>`).join('')}<input id="mp3" type="file" accept="audio/*,.mp3,.m4a,.wav" multiple hidden><input id="foto" type="file" accept="image/*" hidden>`:''}`};
const dk=g=>S.kisi=='iki'?(g.sen+g.o)/2:g[S.kisi],toplamSaat=()=>kum[bugun.getMonth()];
let hata='',yaz_=null;
/* WhatsApp: numara yalnızca bu cihazda durur, veritabanına gitmez. Numara yoksa WhatsApp kişi sorar. */
const wpNo=()=>localStorage.getItem('wp')||'';
const noDuzelt=t=>{let n=t.replace(/\D/g,'');if(n.startsWith('00'))n=n.slice(2);if(/^05\d{9}$/.test(n))n='9'+n;if(/^5\d{9}$/.test(n))n='90'+n;return/^[1-9]\d{9,14}$/.test(n)?n:''};
const wpLink=d=>{const t=encodeURIComponent(d.ceza?`Çiçek soldu 🥀 ${d.sure} dakikalık cezayı birlikte yapalım mı? Bahçemizi aç, Katıl’a bas, çiçek yeniden açsın 🌷`:`${d.sure} dakika birlikte çalışalım mı? 🌷 Bahçemizi aç, Katıl’a bas.`),n=wpNo();return/iPhone|Android/.test(navigator.userAgent)?`whatsapp://send?${n?`phone=${n}&`:''}text=${t}`:`https://wa.me/${n}?text=${t}`};
const kopyaKutu=(id,ad,t)=>`<p style="margin-top:12px"><b>${ad}</b></p><div class="kod" id="${id}">${esc(t)}</div><button class="k" data-a="kopya" data-v="${id}">${bilgi==id?'Kopyalandı':'Kopyala'}</button>`;
/* bahçe henüz ekranda değilken: neyi beklediğimizi söyle */
let gec=false;setTimeout(()=>{gec=true;if(V&&!D.ad)ciz()},8000);
const araniyor=()=>`<p>${hata||(yuklendi?'Bu bağlantıda bir bahçe bulunamadı. Bahçeyi kurduğun cihazda uygulamayı açıp yenile, sonra burayı yeniden dene.':gec?'Veritabanına bağlanılamıyor. İnterneti kontrol et; sürüyorsa VPN ya da reklam engelleyiciyi kapatıp dene.':'Bahçe aranıyor.')}</p>${hata||yuklendi||gec?'<button class="ana" data-a="yenile" style="margin-top:14px">Yeniden dene</button><button data-a="cik" style="margin-top:12px;width:100%">'+(silK=='cik'?'Emin misin?':'Başka bağlantı gir ya da yeni bahçe kur')+'</button>':''}`;
/* bahçeye kayıtlı hazır kestirme; yalnızca iCloud adresi kabul edilir */
const KES_=/^https:\/\/www\.icloud\.com\/shortcuts\/[0-9a-f]{32}\/?$/,kesLink=k=>KES_.test(D.kes?.[k]||'')?D.kes[k]:'';
const EKR={
giris(){const y=hesapKip=='ac',g=hesapKip=='google',not=hesapNot?`<div class="kart" role="alert"><p>${esc(hesapNot)}</p></div>`:'',geri='<button data-a="hesapGeri" style="width:100%;margin-top:12px">Geri</button>';
 if(g)return `<h1>Giriş yap</h1><p style="margin-bottom:14px">Bahçene her cihazdan Google hesabınla gir.</p>${not}<button class="ana" data-a="google">Google ile giriş yap</button>${navigator.standalone?'<p style="margin-top:8px">Google penceresi burada takılırsa pencereyi kapatıp mail ve şifreyle gir.</p>':''}<button data-a="hesapKip" data-v="gir" style="width:100%;margin-top:12px">Mail ve şifreyle gir</button>${geri}`;
 return `<h1>${y?'Hesap aç':'Giriş yap'}</h1>${y?'<p style="margin-bottom:14px">Mailin ve yeni bir şifreyle hesap aç. Mail şifreni yazma.</p>':''}
 ${not}<form class="kart" data-f="hesap"><label for="hm">Mail</label><input id="hm" type="email" required autocomplete="username" autocapitalize="none"><label for="hs">${y?'Yeni şifre (en az 8 karakter)':'Şifre'}</label><input id="hs" type="password" required minlength="${y?8:6}" autocomplete="${y?'new-password':'current-password'}"><button class="ana">${y?'Hesap aç':'Giriş yap'}</button></form>
 <button data-a="hesapKip" data-v="${y?'gir':'ac'}" style="width:100%">${y?'Hesabım var, giriş yap':'Hesabım yok, hesap aç'}</button>${y?'':'<button data-a="sifre" style="width:100%;margin-top:12px">Şifremi unuttum</button>'}<button data-a="hesapKip" data-v="google" style="width:100%;margin-top:12px">Google ile gir</button>${geri}`},
kur(){return `<h1>Bahçenizi kurun</h1>${HES?HES.mail()?`<p style="margin-bottom:14px">${esc(HES.mail())} ile girdin.</p>`:'<button class="ana" data-a="hesapAc" style="margin-bottom:14px">Google ile giriş yap</button>':''}${AYAR?'':'<p style="margin-bottom:14px"><b>Deneme sürümü:</b> ortak veritabanı henüz bağlı değil, veriler yalnızca bu tarayıcıda kalır.</p>'}${hata?`<div class="kart" role="alert"><h3>${hata}</h3></div>`:''}<form class="kart" data-f="kur"><label for="ado">Uzun saçlı avatarın adı</label><input id="ado" required maxlength="20" autocomplete="off"><label for="ads">Kısa saçlı avatarın adı</label><input id="ads" required maxlength="20" autocomplete="off"><label for="kb">Sen hangisisin?</label><select id="kb"><option value="sen">Kısa saçlı</option><option value="o">Uzun saçlı</option></select><button class="ana">Yeni bahçe aç</button></form>
 <form class="kart" data-f="link"><label for="lnk">Bahçe zaten açıldıysa davet bağlantısını yapıştır</label><input id="lnk" required autocomplete="off"><button>Katıl</button></form>`},
katil(){const dolu=k=>davetli?.uye[k]&&davetli.uye[k]!=davetli.ben;return `<h1>Sen kimsin?</h1>${D.ad?`<div class="sec">${['o','sen'].map(k=>`<button class="ana" data-a="benim" data-v="${k}"${dolu(k)?' disabled':''}>${esc(D.ad[k])}</button>`).join('')}</div>${dolu('o')||dolu('sen')?'<p style="margin-top:12px">Soluk olan ad başka bir hesaba bağlı.</p>':''}${hata?`<p role="alert" style="margin-top:12px">${hata}</p>`:''}`:araniyor()}`},
yukle(){return `<div id="seans"><h1>Bahçe açılıyor</h1>${araniyor()}</div>`},
/* Kestirmeler ekranının sade çizimleriyle adım adım kurulum */
kestirme(){const kb=kesKim||ben;const k=location.origin+location.pathname,url=AYAR?`${AYAR.databaseURL}/durum/${kod}/${kb}.json`:'(veritabanı bağlı değil)',blok=(renk,t,ek='')=>`<div class="blk ${ek}"><i style="background:${renk}"></i><span>${t}</span></div>`,al=blok('#34a853','<b>URL</b> içeriğini al'),adim=(n,b,ic)=>`<div class="kart"><h3>${n}. ${b}</h3>${ic}</div>`,yazi=blok('#f5b700','Metin<br><b>URL’nin İçeriği</b>'),sor=blok('#8e8e93','Eğer <b>Metin</b> <b>içeriyor</b> <b>evet</b>'),haberUrl=AYAR?`${AYAR.databaseURL}/acildi/${kod}/${kb}.json`:'(veritabanı bağlı değil)',haber=blok('#34a853','<b>ikinci adres</b> içeriğini al<br>PUT, JSON: .sv = timestamp','ic'),adr=blok('#2f7cf6','URL<br><b>üçüncü adres</b>','ic'),ac=adr+blok('#2f7cf6','Aç: <b>URL</b>','ic'),son=blok('#8e8e93','Aksi Hâlde')+blok('#8e8e93','Son Eğer');
 return `<h1>Uyarıyı kur</h1><p style="margin-bottom:14px">Bu sayfayı uyarıyı kuracağın iPhone ya da iPad’de aç.  Düğme adları sende biraz farklı yazabilir.</p><p style="margin-bottom:6px"><b>Kestirme kimin telefonu için?</b></p>${seg('kesSec',[['o',esc(KIM.o)],['sen',esc(KIM.sen)]],kb)}<div style="height:14px"></div>
 <div class="kart"><h3>Hazır kestirme</h3>${kesLink(kb)?`<p>${esc(KIM[kb])} için hazırlanan kestirmeyi yükle, sonra <b>7. adımdaki</b> gibi dene.</p><a class="dugme" href="${esc(kesLink(kb))}" target="_blank" rel="noreferrer">Kestirmeyi yükle</a>`:`<p>${esc(KIM[kb])} için kayıtlı bağlantı yok. Aşağıdan ekleyebilir ya da adımlarla kendin kurabilirsin.</p>`}
 <form data-f="kes" style="margin-top:14px"><input type="hidden" id="kesk" value="${kb}"><label>${esc(KIM[kb])} için iCloud bağlantısı<input id="kesl" inputmode="url" placeholder="https://www.icloud.com/shortcuts/..."></label><button class="k" style="margin-top:10px">Bağlantıyı kaydet</button><p id="kess" role="status" style="margin-top:8px"></p></form></div>
 ${adim(1,'Otomasyonu başlat',`<p>Kestirmeler &gt; <b>Otomasyon</b> &gt; <b>+</b> &gt; <b>Uygulama</b>. Yasaklı uygulamaları seç, <b>Açıldığında</b> ve <b>Hemen Çalıştır</b> işaretli olsun. <b>Sonraki</b>, sonra <b>Yeni Boş Otomasyon</b>.</p>`)}
 ${adim(2,'Önce uygulamaya sorsun',`<p>Arama kutusuna <b>içeriğini al</b> yaz, <b>URL içeriğini al</b> işlemine dokun. İçindeki soluk <b>URL</b> yazısına birinci adresi yapıştır.</p><div class="ekr">${al}</div>${kopyaKutu('b2','Birinci adres',url)}`)}
 ${adim(3,'Cevabı yazıya çevir',`<p>Aramaya <b>metin</b> yaz, adı yalnızca <b>Metin</b> olan işlemi ekle. Boş kutusuna dokun, klavyenin üstünde çıkan değişkenlerden <b>URL’nin İçeriği</b>’ni seç. Elle yazma, renkli bir etiket olarak görünmeli.</p><div class="ekr">${al+yazi}</div>`)}
 ${adim(4,'Cevaba baksın',`<p>Aramaya <b>eğer</b> yaz, <b>Eğer</b> işlemini ekle. İlk kutuda <b>Metin</b> yazmalı. <b>Koşul</b>’a dokunup <b>içeriyor</b> seç, yanına küçük harfle <b>evet</b> yaz.</p><div class="ekr">${al+yazi+sor+son}</div>`)}
 ${adim(5,'Uygulamaya haber versin',`<p>Bir <b>URL içeriğini al</b> işlemi daha ekle, <b>Eğer</b> ile <b>Aksi Hâlde</b> arasına sürükle. Adres kutusunda <b>sarı simgeli</b> bir etiket çıkarsa klavyedeki silme tuşuyla sil, kutu boşalınca ikinci adresi yapıştır. Sonra <b>oka</b> dokun: <b>Yöntem</b> PUT, <b>İstek Gövdesi</b> JSON olsun. Yeni alan ekle, türü <b>Metin</b> olsun: anahtar <b>.sv</b>, değer <b>timestamp</b>.</p><div class="ekr">${al+yazi+sor+haber+son}</div>${kopyaKutu('b3','İkinci adres',haberUrl)}${kopyaKutu('b4','Anahtar','.sv')}${kopyaKutu('b5','Değer','timestamp')}`)}
 ${adim(6,'Uygulamamızı açsın',`<p>Önce Safari’de <b>Paylaş &gt; Ana Ekrana Ekle</b> ile uygulamayı ekle ve bir kez girip giriş yap. Sonra adı yalnızca <b>URL</b> olan işlemi haberin altına sürükle, üçüncü adresi yapıştır. Onun altına <b>URL’leri Aç</b> koy: <b>Aç:</b> yanında <b>URL</b> yazmalı, <b>Metin</b> değil.</p><div class="ekr">${al+yazi+sor+haber+ac+son}</div>${kopyaKutu('b6','Üçüncü adres',`webapp://${location.host+location.pathname}`)}`)}
 ${adim(7,'Dene',`<p>Sağ üstteki onayla kaydet. Burada bir seans başlat, sonra yasaklı uygulamayı aç: uyarı gelmeli. Seans yokken uygulama normal açılmalı. İlk seferde izin sorarsa <b>Her Zaman İzin Ver</b> de.</p><p style="margin-top:8px"><b>Birlikte</b> seansta sayaç, öbürü katılınca başlar. Tek başına denemek için <b>Tek başıma</b> seç.</p><button class="ana" data-a="sina" style="margin-top:10px">Cevabı sına</button><p id="sinac" role="status" style="margin-top:8px"></p>`)}
 <button data-a="git" data-v="ayar" style="width:100%">Ayarlara dön</button>`},
ayar(){const k=location.origin+location.pathname;return `<h1>Ayarlar</h1>${HES?`<div class="kart"><h3>Hesap</h3>${HES.mail()?`<p>${esc(HES.mail())} ile girdin. Başka cihazda da aynı hesapla gir.</p>`:'<p>Google hesabına bağlarsan her cihazdan onunla girersin.</p><button class="ana" data-a="hesapAc" style="margin-top:10px">Google hesabıma bağla</button>'}</div>`:''}<div class="kart"><h3>${esc(KIM[es])} için davet</h3><p>Bu bağlantıyı yalnızca ${esc(KIM[es])} açsın. Kendi Google hesabıyla girip adını seçince aynı bahçede olursunuz, sonra bağlantı başkasına kapanır.</p><button class="ana" data-a="davetGonder" style="margin-top:10px">Daveti gönder</button>${kopyaKutu('b1','Davet bağlantısı',`${k}#katil-${kod}`)}</div><form class="kart" data-f="wp"><h3>WhatsApp</h3><p>${esc(nin(KIM[es]))} numarasını yazarsan çalışma daveti doğrudan sohbetinizi açar. Numara yalnızca bu cihazda kalır.</p><label for="wpn" style="margin-top:10px">Telefon numarası</label><input id="wpn" type="tel" inputmode="tel" autocomplete="off" placeholder="05xx xxx xx xx" value="${wpNo()?'+'+wpNo():''}"><p id="wps" role="status"></p><button class="k">Kaydet</button></form>
 <div class="kart"><h3>iPhone ve iPad’de uygulama uyarısı</h3><p>Yasaklı bir uygulama açılınca uyarımız gelsin diye cihaz başına bir kez kurulur.</p><button class="ana" data-a="git" data-v="kestirme" style="margin-top:10px">Resimli kurulumu aç</button></div>
 <div class="kart"><h3>Yedek</h3><p>Bütün bahçenizin bir kopyasını dosya olarak indir. Ayda bir almanız yeter.</p><button class="k" data-a="yedek" style="margin-top:8px">Yedek indir</button></div><div class="kart"><h3>Sıfırla</h3><p>Önce yedek almanı öneririz, geri alınamaz.</p><button class="k" data-a="benSil" style="margin-top:8px">${silK!='ben'?'Hesabımı sıfırla':sifirTum?'Emin misin? Bahçedeki her şey silinir':'Emin misin? Tek başına çiçeklerin, cezaların ve takvimin silinir'}</button></div><p><small>${AYAR?(bagli?'Bağlı.':'Bağlantı yok, bağlanınca eşitlenecek.'):'Deneme kipi: veriler yalnızca bu tarayıcıda.'} Hava durumu: Open-Meteo.com</small></p><button data-a="cik" style="width:100%;margin-top:12px">${silK=='cik'?'Emin misin? Bahçe silinmez, yeniden girebilirsin':'Bu cihazdan çık'}</button>`},
ana(){const m=cur,cz=cezaVar(),l=bahce[m],sol=l.filter(e=>e.sol).length,on=`${Y}-${String(m+1).padStart(2,'0')}`,ay=k=>sureK(top(k,t=>t.startsWith(on)));
 return `<div class="sat ayb"><button class="k ok" data-a="zaray" data-v="-1" aria-label="Önceki ay">${IK.sol}</button><div><h3>${AY[m]} ${Y}</h3><p>${l.length?`${esc(KIM.o)} ${ay('o')}, ${esc(KIM.sen)} ${ay('sen')}<br>${l.length-sol} ${CICEK[m][0].toLocaleLowerCase('tr')} açtı, ${sol} soldu${m==bugun.getMonth()&&seri>1?`<br><b>${seri} günlük seri, ${hak?`${hak} boş gün hakkı`:'boş gün hakkı yok'}</b>`:''}`:`Bu ayın çiçeği: ${CICEK[m][0]}<br>Bahçesi henüz boş`}${m==bugun.getMonth()&&surer(D.seans?.[es])?`<br>${esc(KIM[es])} şu an çalışıyor`:''}</p></div><button class="k ok" data-a="zaray" data-v="1" aria-label="Sonraki ay">${IK.sag}</button></div>
 ${gelen?`<div class="kart" role="status"><h3>${esc(KIM[es])} seni ${gelen.ceza?'cezasına':'çalışmaya'} çağırıyor</h3><p style="margin:4px 0 10px">${gelen.sure} dakika, birlikte</p><div class="sec"><button class="k" data-a="davetRed">Şimdi değil</button><button class="k basla" data-a="davetKabul">Katıl</button></div></div>`:''}
 ${m!=bugun.getMonth()?`<div class="sec">${l.length&&m<bugun.getMonth()?'<button class="k basla" data-a="kart">Ay kartını gör</button>':''}<button class="k" data-a="bugune">Bugüne dön</button></div>`:cz==ben?`<div class="kart" style="margin:0" role="status"><h3>${sonuc} ${ceza(ben)} ceza pomodoron var</h3><p style="margin:4px 0 10px">Uygulamaların kilitli, ${CEZA} dakika çalışınca açılır. ${esc(KIM[es])} katılırsa solan çiçek yeniden açar.</p><div class="sec"><button class="k" data-a="cezaTek">Tek başıma</button><button class="k basla" data-a="cezaCagir">Birlikte yapalım</button></div></div>`:`${sonuc&&!cz?`<div class="kart" role="status"><h3>${sonuc}</h3></div>`:''}
 ${cz?`<div class="kart" role="status"><h3>${sonuc} ${esc(nin(KIM[es]))} cezası var</h3><p style="margin:4px 0 10px">Uygulamaları kilitli. Cezasına katılırsan solan çiçek yeniden açar.</p><button class="k basla" data-a="cezaKatil" style="width:100%">Cezaya katıl</button></div>`:''}
 <div class="sec">${[25,50,90].map(d=>`<button class="k" data-a="sure" data-v="${d}" aria-pressed="${!S.ozel&&d==S.sure}">${d} dk</button>`).join('')}<button class="k" data-a="ozel" aria-pressed="${S.ozel}">${S.ozel?`<span id="sureY">${S.sure} dk</span>`:'Özel'}</button></div>
 ${S.ozel?`<input type="range" id="ozel" aria-label="Süre" min="5" max="180" step="5" value="${S.sure}">`:''}
 <div class="sec" style="margin-top:8px">${cz?'':`<button class="k" data-a="birlikte" data-v="1" aria-pressed="${S.birlikte}">Birlikte</button><button class="k" data-a="birlikte" data-v="0" aria-pressed="${!S.birlikte}">Tek başıma</button>`}<button class="k basla" data-a="basla">${cz?'Tek başıma başla':'Başla'}</button></div>`}`},
kart(){return `<div id="seans"><img src="${kart}" alt="${AY[cur]} ${Y} ay kartı" style="width:100%;max-width:400px;display:block;margin:auto"><p style="margin:10px 0">Saklamak için resme basılı tut.</p><button data-a="kartKapat">Bahçeye dön</button></div>`},
tablo(){const[ty,tm]=[Y,S.tabloAy??bugun.getMonth()],yil=t=>t.startsWith(Y),a=top('sen',yil),b=top('o',yil),mx=Math.max(a,b,1);
 const hucre=(t,n)=>{const g=gunler[t],c=t==B?' bugun':t>B?' ileri':'',d=g?dk(g):0,v=sev(d);return `<button class="hc${c}" data-a="gunbilgi" data-v="${n} ${AY[tm]}: ${d?saat(Math.round(d)):'çalışma yok'}" aria-label="${n} ${AY[tm]}: ${d?saat(Math.round(d)):'çalışma yok'}">${v?`<canvas data-g="${v}"></canvas>`:''}</button>`};
 return `<div class="sat tb"><h1>${Y} yılında çalışmamız</h1><button class="disli" data-a="git" data-v="ayar" aria-label="Ayarlar">${IK.disli}</button></div><div class="kart k1">
 ${[['o',b],['sen',a]].map(([k,v])=>`<div class="cub"><span>${KIM[k]}</span><i><b style="width:${v/mx*100}%;background:var(--${k})"></b></i><span>${Math.round(v/60)} sa</span></div>`).join('')}
 <table style="width:100%;margin-top:10px;font-weight:700"><tr><td></td><td align="right">Bugün</td><td align="right">Bu hafta</td></tr>${['o','sen'].map(k=>`<tr><td>${KIM[k]}</td><td align="right">${saat(top(k,t=>t==B))}</td><td align="right">${saat(top(k,t=>t>=hafta&&t<=B))}</td></tr>`).join('')}</table></div>
 <div class="kart k2">${seg('kisi',[['iki','İkimiz'],['o',esc(KIM.o)],['sen',esc(KIM.sen)]],S.kisi)}
 <div class="ayn">${S.gorunum=='ay'?`<button class="k ok" data-a="tay" data-v="-1" aria-label="Önceki ay" ${tm==0?'disabled':''}>${IK.sol}</button>${bilgi.includes(': ')?`<p class="gb" role="status"><b>${bilgi.replace(': ','</b><br>')}</p>`:`<h3>${AY[tm]}</h3>`}<button class="k ok" data-a="tay" data-v="1" aria-label="Sonraki ay" ${tm==11?'disabled':''}>${IK.sag}</button>`:'<h3 class="yl0">Bütün yıl</h3>'}<div class="ayyil">${[['ay','Ay'],['yil','Yıl']].map(([k,t])=>`<button data-a="gorunum" data-v="${k}" aria-pressed="${S.gorunum==k}">${t}</button>`).join('')}</div></div>
 ${S.gorunum=='ay'?takvim(ty,tm,hucre):`<canvas id="yil" role="img" aria-label="Yıl tablosu"></canvas><p style="margin-top:8px"><small>Her satır bir ay, her kare bir gün. Renk koyulaştıkça süre artar.</small></p>`}</div>`},
davet(){return `<div id="seans"><h1>${esc(KIM[es])} bekleniyor</h1><p style="margin-bottom:20px">${esc(KIM[es])} uygulamayı açınca davetini görecek. ${S.davet.ceza?'Birlikte bitirirseniz solan çiçek yeniden açar.':'Katılınca süre ikinizde birden başlar.'} Davet 20 dakika açık kalır.</p><a class="dugme wp" href="${esc(wpLink(S.davet))}" target="_blank" rel="noopener">WhatsApp’tan haber ver</a><div class="sec" style="margin-top:12px"><button class="k" data-a="yalniz">Tek başıma başla</button><button class="k" data-a="davetIptal">Daveti geri al</button></div></div>`},
mola(){return `<div id="seans"><h1>Mola</h1><canvas id="dans" role="img" aria-label="Dans eden avatarlar"></canvas>${sonuc?`<h3 role="status">${sonuc}</h3>`:''}<div class="sure px" id="kalan"></div><p style="margin-bottom:20px">${ceza(ben)?'Cezan bitmediği için uygulamaların hâlâ kilitli.':'Uygulamalar mola boyunca açık.'}</p><button data-a="molaBit">Molayı bitir</button><div style="text-align:left;margin-top:20px">${muzik(false)}</div></div>`},
seans(){const s=S.seans;if(uyari){const u=uyari.kim,b=u=='sen'?'o':'sen';return `<div id="seans" role="alert"><h1>${s.ceza?'Uygulamalar kilitli!':s.birlikte?'Çiçeğiniz soluyor!':'Çiçeğin soluyor!'}</h1><canvas id="kizgin" data-k="${b}" role="img" aria-label="${esc(KIM[b])} kızıyor"></canvas>${s.ceza?'<p style="margin:12px 0 20px">Ceza pomodorosu bitene kadar açılmaz.</p>':'<div class="sure px" id="uy" style="font-size:130px"></div>'}${u==ben?`<button class="ana" data-a="don">Çalışmaya dön</button>${s.ceza?'':'<button data-a="birak" style="margin-top:12px">Vazgeç, solsun</button>'}`:`<p>${esc(KIM[u])} yasaklı bir uygulama açtı.</p>`}</div>`}
 return `<div id="seans"><h1>${s.ceza?'Ceza pomodorosu':s.birlikte?'Birlikte çalışıyorsunuz':'Çalışıyorsun'}</h1><canvas id="oda" role="img" aria-label="Masada çalışan avatarlar ve büyüyen çiçek"></canvas>${s.birlikte?`<p id="kalpY" role="status">${esc(kalpYazi())}</p>`:''}${sansli()}<div class="sure px" id="kalan"></div><p>${s.ceza?(s.birlikte?'Bitince ceza silinir, solan çiçek yeniden açar.':'Bitince ceza silinir.'):CICEK[bugun.getMonth()][0]+' büyüyor.'}</p>
 ${sor?`<div class="kart" style="margin-top:20px"><h3>${s.ceza?'Ceza silinmeyecek':s.birlikte?'İkinizin çiçeği de solacak':'Çiçeğin solacak'}</h3><p style="margin:6px 0 12px">${s.ceza?'Yarım bırakırsan bu pomodoroyu baştan yapman gerekir.':`Çiçek bahçede solmuş kalır, sana da ${CEZA} dakikalık bir ceza pomodorosu yazılır.`}</p><div class="sec"><button data-a="devam">Devam et</button><button data-a="birak">${s.ceza?'Vazgeç':'Vazgeç, solsun'}</button></div></div>`:`<button data-a="sor" style="margin-top:20px">Vazgeç</button>`}${seansNot?`<p role="alert" style="margin-top:12px">${seansNot}</p>`:''}
 <div style="text-align:left;margin-top:20px">${muzik(false)}</div></div>`},
takvim(){const[y,m]=S.tak,l=yaklasan(),sec=S.secili,g=sec?S.olay.filter(o=>o.t==sec):null;
 return `<div class="tust"><button class="k ok" data-a="ay" data-v="-1" aria-label="Önceki ay">${IK.sol}</button><h1>${AY[m]} ${y}</h1><button class="k ok" data-a="ay" data-v="1" aria-label="Sonraki ay">${IK.sag}</button><button class="k ok arti" data-a="ekle" aria-label="Yeni ekle">${IK.arti}</button></div>
 <div class="kart tgun">${takvim(y,m,(t,n)=>`<button data-a="gunsec" data-v="${t}" aria-pressed="${t==sec}" class="${S.olay.some(o=>o.t==t)?'var':''}${t==B?' bugun':''}">${n}</button>`)}</div>
 <div class="kart yl">${g?`<div class="sat"><h3>${tarihYaz(sec)}</h3><button class="k ok kpt" data-a="gunsec" data-v="${sec}" aria-label="Yaklaşanlara dön">${IK.sil}</button></div>${g.map(o=>satir(o,true)).join('')||'<div><p>Bu gün boş.</p></div>'}<button class="k tum" data-a="ekle">Bu güne ekle</button>`
 :l.length?`${satir(l[0],true)}${l[1]?satir(l[1]):''}${l.length>2?`<button class="k tum" data-a="olayHepsi">Tümünü gör (${l.length})</button>`:''}`:'<div><p>Yaklaşan bir şey yok.</p></div>'}</div>`},
dersler(){const benim=S.ders==ben;return `<h1>Dersler ve notlar</h1>${seg('ders',[['o',esc(KIM.o)],['sen',esc(KIM.sen)]],S.ders)}<p style="margin:10px 0 14px">${benim?'Bitirdiğin notlara dokun.':esc(nin(KIM[es]))+' listesine yalnızca bakabilirsin.'}</p>
 ${S.dersler[S.ders].map((d,i)=>`<div class="kart"><div class="sat"><h3>${esc(d.ad)}</h3>${benim?`<button class="k" data-a="dersSil" data-v="${i}">${silK=='d'+i?'Emin misin?':'Sil'}</button>`:''}</div><p>${durum(d)}</p><div class="blok">${d.k.map(x=>`<i class="${x[1]?'d':''}"></i>`).join('')}</div>${d.k.map((x,j)=>benim?`<div style="display:flex;align-items:center"><button class="not ${x[1]?'ok':''}" data-a="isaret" data-v="${i},${j}" aria-pressed="${!!x[1]}" style="background:none;color:inherit"><i></i><span>${esc(x[0])}</span></button><button class="k" data-a="konuSil" data-v="${i},${j}" aria-label="${esc(x[0])} notunu sil" style="border:0;background:none;padding:0 6px">${silK=='k'+i+','+j?'Sil?':IK.sil}</button></div>`:`<div class="not ${x[1]?'ok':''}"><i></i><span>${esc(x[0])}</span></div>`).join('')}
 ${benim?`<form class="ek" data-f="konu" data-i="${i}"><input id="k${i}" aria-label="Yeni not ya da konu" placeholder="Not ya da konu ekle" required maxlength="80"><button>Ekle</button></form><label for="n${i}" style="display:block;margin:12px 0 4px">Neler yaptım, ne kaldı?</label><textarea id="n${i}" data-n="${i}">${esc(d.not)}</textarea>`:d.not?`<p style="margin-top:8px"><b>Notu:</b> ${esc(d.not)}</p>`:''}</div>`).join('')}
 ${benim?`<form class="ek" data-f="ders"><input id="yders" aria-label="Yeni ders" placeholder="Yeni ders" required maxlength="40"><button>Ders ekle</button></form>`:''}`},
muzik(){return `<h1>Müziğimiz</h1>${muzik()}<p class="ipucu" style="margin-top:12px">${V?.parca?`Eklediğin şarkıları ikiniz de çalabilirsiniz. ${mb(liste().reduce((t,[q])=>t+(q.boy||0),0))} / 500 MB`:'Şarkılar yalnızca bu cihazda.'}</p>`}};

let silK='';const dersYaz=()=>yaz({['ders/'+ben]:S.dersler[ben].map(d=>({ad:d.ad,not:d.not,k:d.k}))});
/* Dersler ve Müzik şimdilik kapalı; kayıtlar silinmedi. MUZIK yeniden açılırsa sarki ve sarkiveri kuralları da geri konmalı (git geçmişi: 84d4e8c) */
const NAV=[['ana','Bahçe'],['tablo','Tablo'],['takvim','Takvim'],...(DERSLER?[['dersler','Dersler']]:[]),...(MUZIK?[['muzik','Müzik']]:[])];
/* takvim satırları: buyuk = adı tam, bilgisiyle; değilse tek satır. Dokununca pencerede açılır, Sil orada */
const kisiAd=k=>esc(k=='iki'?'İkimiz':KIM[k]),tarihYaz=t=>`${gun(t).getDate()} ${AY[gun(t).getMonth()]}`,yaklasan=()=>S.olay.filter(o=>o.t>=B).sort((a,b)=>a.t<b.t?-1:a.t>b.t?1:0);
const satir=(o,buyuk,ek='')=>{const n=Math.round((gun(o.t)-bugun)/864e5);return `<div><button class="ys" data-a="olayAc" data-v="${o.id}"${ek?' aria-expanded="true"':''}><span>${buyuk?`<b class="buy">${esc(o.ad)}</b><small>${o.tur}, ${kisiAd(o.kim)}, ${tarihYaz(o.t)}</small>${o.tur=='Sınav'&&n>=0?`<small>${n>14?`Kahveler ${n-14} gün sonra başlıyor`:n?'Kahveler masada':'Bugün sınav günü'}</small>`:''}`:`<b class="tek1">${esc(o.ad)}</b><small>${kisiAd(o.kim)}, ${tarihYaz(o.t)}</small>`}</span><span class="kal px">${n>0?n+'<small>gün</small>':n?'Geçti':'Bugün'}</span></button>${ek}</div>`};
/* takvimin alttan açılan penceresi: bütün liste ya da ekleme formu */
const pencere=()=>{if(!ekle&&!hepsiO)return '';const l=yaklasan(),a=S.olay.find(o=>o.id==acikO);if(a&&!l.includes(a))l.unshift(a);if(!ekle&&!l.length){hepsiO=false;return ''}
 return `<div class="perde" data-a="kapat"></div><div class="alttan" role="dialog" aria-modal="true" aria-label="${ekle?'Yeni ekle':'Yaklaşanlar'}"><div class="sat"><h2>${ekle?'Yeni ekle':'Yaklaşanlar'}</h2><button class="k ok" data-a="kapat" aria-label="Kapat">${IK.sil}</button></div>${ekle?seg('topluAc',[['0','Tek tek'],['1','Liste yapıştır']],toplu?'1':'0')+(toplu?`<form data-f="toplu"><label for="tl">Her satıra bir tarih ve ad</label><textarea id="tl" required rows="6" placeholder="12.01.2027 Nöroloji&#10;20 Ocak Anatomi"></textarea><label for="otur">Tür</label><select id="otur"><option>Sınav</option><option>Ödev / sunum</option><option>Özel gün</option><option>Çalışma planı</option></select><label for="okim">Kimin?</label><select id="okim"><option value="o">${esc(nin(KIM.o))}</option><option value="sen">${esc(nin(KIM.sen))}</option><option value="iki">İkimizin</option></select><p id="tls" role="alert"></p><button class="ana">Hepsini ekle</button></form>`:`<form data-f="olay"><label for="oad">Ne var?</label><input id="oad" required maxlength="60"><label for="ot">Tarih</label><input id="ot" type="date" required value="${S.secili||B}"><label for="otur">Tür</label><select id="otur"><option>Sınav</option><option>Ödev / sunum</option><option>Özel gün</option><option>Çalışma planı</option></select><label for="okim">Kimin?</label><select id="okim"><option value="iki">İkimizin</option><option value="o">${esc(nin(KIM.o))}</option><option value="sen">${esc(nin(KIM.sen))}</option></select>${DERSLER?`<label for="oders">Bağlı ders (isteğe bağlı)</label><select id="oders"><option value="">Yok</option>${[...S.dersler.o,...S.dersler.sen].map(d=>`<option>${esc(d.ad)}</option>`).join('')}</select>`:''}<button class="ana">Takvime ekle</button></form>`):l.map(o=>o.id==acikO?satir(o,true,`<button class="k" data-a="olaySil" data-v="${o.id}" style="margin-top:8px">${silK==o.id?'Emin misin?':'Sil'}</button>`):satir(o)).join('')}</div>`};
let katiliyor=false,HES=null,girisAc=false,hesapKip='google',hesapNot='',davetli=null;
function ciz(){if(srk){bekle=true;return}const e=girisAc?'giris':!V?'kur':katiliyor?'katil':!D.ad?'yukle':S.seans?'seans':S.davet?'davet':S.mola?'mola':kart?'kart':S.ekran,mes=girisAc||!V||katiliyor||!D.ad||S.seans||S.davet||S.mola||kart;document.querySelector('main').classList.toggle('ev',e=='ana');$('zar').style.touchAction=!S.yakin?'none':'auto';$('sahne').hidden=$('gokyuzu').hidden=e!='ana';$('alt').hidden=!!mes;$('ekran').className='e-'+e;document.querySelector('main').classList.toggle('tek',!!mes);document.querySelector('main').classList.toggle('dar',!/tablo|takvim|dersler|muzik|ayar|kestirme/.test(e));$('ekran').innerHTML=EKR[e]();const pn=$('pencere'),ky=pn.querySelector('.alttan')?.scrollTop||0;pn.innerHTML=e=='takvim'?pencere():'';const al=pn.querySelector('.alttan');if(al)al.scrollTop=ky;document.documentElement.classList.toggle('kilit',!!al);
 document.querySelector('#alt nav').innerHTML=NAV.map(([k,t])=>`<button data-a="git" data-v="${k}" ${k==S.ekran?'aria-current="page"':''}>${t}</button>`).join('');
 document.querySelectorAll('[data-g]').forEach(c=>resim(gunCicek(+c.dataset.g),c));$('ipucu').hidden=true;$('yakin').hidden=e!='ana';$('yakin').textContent=S.yakin?'Zar':'Yaklaş';sureYaz();if($('yil'))yilCiz();if(mes)tik();}
function yilCiz(){const c=$('yil');c.width=31*8;c.height=12*8;const x=c.getContext('2d');for(let m=0;m<12;m++)for(let d=1;d<=new Date(Y,m+1,0).getDate();d++){const g=gunler[iso(new Date(Y,m,d))],v=g?sev(dk(g))/4:0;x.globalAlpha=1;x.fillStyle='#e9dcc6';x.fillRect(d*8-8,m*8,7,7);if(v){x.globalAlpha=.15+v*.85;x.fillStyle=MAIN[m];x.fillRect(d*8-8,m*8,7,7)}}}

const sayac=sn=>{const k=$('kalan');if(k)k.textContent=String(Math.floor(sn/60)).padStart(2,'0')+':'+String(sn%60).padStart(2,'0')};
/* ---- ortak veri ----
 oda: ad{o,sen} · ekim{id:{t,dk,k,sol,cz,geri,b}} · ceza{id:{kim,e}} · olay{id} · ders{o:[],sen:[]} · mola{o,sen:{bas,sure}} · dr{o,sen}
      seans{iki|o|sen: {id,durum:'davet'|'suruyor',kuran,t,bas,sure,ceza,ck,uyari:{t,kim}}}
 Seans bitişi iki cihazda da aynı kimlikle yazılır; ikisi birden yazsa da tek kayıt olur. */
let onceki=null,uyariBekle=false,uyariAn=0,ertele=false;
/* Firebase hatasını anlaşılır söyle */
const neden=e=>{const c=String(e?.code||e?.message||e);return /operation-not-allowed|admin-restricted|configuration-not-found/.test(c)?'Firebase’de Anonymous girişi kapalı görünüyor.':/permission/i.test(c)?'Firebase kuralları izin vermiyor. Rules adımını kontrol et.':/network/.test(c)?'İnternet bağlantısı kurulamadı.':'Bahçeye ulaşılamadı ('+c.slice(0,60)+').'};
const yaz=(m,d)=>V.yaz(m,d).catch(e=>{if(!D.ad)hata=neden(e);sonuc=seansNot='Kaydedilemedi. İnternetini kontrol edip yeniden dene.';if(HES&&/permission/i.test(String(e?.code||e?.message)))erisimYok(e);else ciz();return false});
const surer=x=>x?.durum=='suruyor',DAVET_OMRU=12e5;
function oku(eski){const now=V.simdi();Object.assign(KIM,D.ad||{});
 const ekim=Object.entries(D.ekim||{}).map(([id,e])=>({id,...e})).filter(e=>e.t?.startsWith(Y+'-')).sort((a,b)=>(a.b||0)-(b.b||0)),onceT=toplamSaat()||0,onceSeri=seri;
 S.ekim=Array.from({length:12},()=>[]);ekim.forEach(e=>S.ekim[+e.t.slice(5,7)-1].push(e));
 S.cezalar=Object.entries(D.ceza||{}).map(([id,c])=>({id,...c}));
 S.olay=Object.entries(D.olay||{}).map(([id,o])=>({id,...o}));
 S.dersler=Object.fromEntries(['o','sen'].map(k=>[k,Object.values(D.ders?.[k]||{}).map(d=>({ad:d.ad||'',not:d.not||'',k:Object.values(d.k||{})}))]));
 hesapla();
 const iki=D.seans?.iki,tek=D.seans?.[ben],taze=iki?.durum=='davet'&&now-iki.t<DAVET_OMRU,yol=surer(iki)?'iki':surer(tek)?ben:null,a=yol&&D.seans[yol];
 S.seans=a?{...a,yol,birlikte:yol=='iki'}:null;uyari=a?.uyari||0;if(!a){sor=false;seansNot=''}
 S.davet=!a&&taze&&iki.kuran==ben?iki:null;gelen=!a&&taze&&iki.kuran==es?iki:null;
 const m=D.mola?.[ben];S.mola=!a&&!S.davet&&m&&now<m.bas+m.sure*6e4?m:null;
 /* az önce biten seansın iletisi */
 if(onceki&&onceki.id!=S.seans?.id){const e=D.ekim?.[onceki.id],p=onceki;S.ekran='ana';kart='';cur=from=bugun.getMonth();
  if(e?.sol)sonuc='Çiçek soldu.';else if(!e)sonuc='Ceza yarım kaldı.';
  else{const n=ceza(p.ck);sonuc=p.ceza?`${n?`Bir ceza silindi, ${n} kaldı.`:'Ceza silindi.'}${p.birlikte?' Solan çiçeğiniz yeniden açtı!':''}`:`${CICEK[cur][0]} açtı!`;const y=ESYA.find(q=>q[1]>onceT&&q[1]<=toplamSaat());if(y)sonuc+=` Bahçeye yeni eklendi: ${y[0]}.`;if(onceSeri<7&&seri>=7)sonuc+=' 7 günlük seri oldu, bahçenize bir kelebek geldi!'}tema()}
 onceki=S.seans;
 /* uyarı, veritabanını beklemeden cihazdaki son kopyayla hemen görünür */
 if(eski&&uyariBekle&&S.seans&&now<S.seans.bas+S.seans.sure*6e4&&!uyari)uyari=S.seans.uyari={t:now,kim:ben};
 if(!eski){
  /* Kestirmeler'in sorduğu durum: seansta ya da cezalı olana 'evet' */
  const dr=Object.fromEntries(['o','sen'].map(k=>[k,surer(iki)||surer(D.seans?.[k])||ceza(k)?'evet':'hayir']));if(D.ad&&(D.dr?.o!=dr.o||D.dr?.sen!=dr.sen))yaz({dr},dr);
  if(uyariBekle){uyariBekle=false;history.replaceState(null,'',`#oda-${kod}-${ben}`);if(S.seans){if(!S.seans.uyari){uyari=S.seans.uyari={t:now-Math.min(Date.now()-uyariAn,2000),kim:ben};yaz({[`seans/${S.seans.yol}/uyari`]:uyari})}}else sonuc=ceza(ben)?'Uygulamalar kilitli!':S.mola?'':'Şu an seans yok, uygulamana dönebilirsin.'}}
 yuklendi=yuklendi||!eski}
const elde=()=>ekle||document.activeElement?.matches?.('input:not([type=range]),textarea,select');
function geldi(d,eski){D=d;
 if(!eski&&!d.ad&&AYAR&&!yaz_){/* deneme sürümünde bu cihazda kurulmuş bahçeyi ortak veritabanına taşı */let y=null;try{y=JSON.parse(localStorage.getItem('yerel-'+kod))}catch{}
  if(y?.ad){delete y._durum;delete y.dr;yaz(y)}}
 if(!eski)kopuk=false;if(d.ad)hata='';const v=S.seans?.id+!!uyari+!!S.davet+!!S.mola;oku(eski);if(v==S.seans?.id+!!uyari+!!S.davet+!!S.mola&&elde())ertele=true;else if(!girisAc||!eski)ciz();if(!eski)isaretBak()}
document.addEventListener('focusout',()=>setTimeout(()=>{if(ertele&&!elde()){ertele=false;ciz()}},50));
/* basarili: süre doldu · değilse kim bozduysa ona ceza */
function bitir(basarili,kim=ben){const s=S.seans;if(!s||s.kapandi||!yuklendi)return;s.kapandi=true;const son=s.bas+s.sure*6e4,u={[`seans/${s.yol}`]:null},kayit={t:iso(new Date(basarili?son:V.simdi())),dk:s.sure,k:s.yol,b:s.bas};
 if(basarili){u['ekim/'+s.id]={...kayit,sol:0,...(s.ceza?{cz:1}:{})};for(const k of s.birlikte?['o','sen']:[ben])u['mola/'+k]={bas:son,sure:s.sure>=50?10:5};
  if(s.ceza){u['ceza/'+s.ceza]=null;const e=D.ceza?.[s.ceza]?.e;if(s.birlikte&&D.ekim?.[e]){u[`ekim/${e}/sol`]=0;u[`ekim/${e}/geri`]=1}}}
 else if(!s.ceza){u['ekim/'+s.id]={...kayit,sol:1};u['ceza/'+s.id]={kim,e:s.id}}
 yaz(u).then(o=>{if(o===false)setTimeout(()=>s.kapandi=false,3000)});scrollTo(0,0)}
const cezaBul=k=>S.cezalar.find(c=>c.kim==k),cezaAlan=c=>c?{ceza:c.id,ck:c.kim}:{};
const baslat_=(yol,x)=>yaz({[`seans/${yol}`]:{id:yeniId(12),durum:'suruyor',kuran:ben,bas:V.simdi(),...x}});
const davetEt=x=>yaz({'seans/iki':{id:yeniId(12),durum:'davet',kuran:ben,t:V.simdi(),...x}});
/* Ana ekrandaki uygulama webapp:// ile açılınca nedenini bilmez; kestirme önce acildi/{kod}/{kisi} yoluna saat yazar.
   Her işaret bir kez işlenir (seans/{yol}/ac/{kisi}); uygulamaya geçiş için 1,5 saniye pay var. */
let bekleyenIsaret=0;
function isaretGeldi(t){bekleyenIsaret=Math.max(bekleyenIsaret,t);isaretBak()}
function isaretBak(){const s=S.seans,now=V.simdi(),t=bekleyenIsaret;if(!t||!s||s.kapandi)return;
 if(t<=Math.max(s.bas,s.ac?.[ben]||0)||now-t>6e4||now>=s.bas+s.sure*6e4){bekleyenIsaret=0;return}
 bekleyenIsaret=0;s.ac={...s.ac,[ben]:t};const u={[`seans/${s.yol}/ac/${ben}`]:t};if(!uyari){uyari=s.uyari={t:Math.max(t+1500,now),kim:ben};u[`seans/${s.yol}/uyari`]=uyari}yaz(u);ciz()}
/* uygulama öne gelince bağlantının yeniden kurulmasını beklemeden sor */
const isaretSor=()=>{if(AYAR&&V?.isaret&&kod&&S.seans)fetch(`${AYAR.databaseURL}/acildi/${kod}/${ben}.json`,{cache:'no-store'}).then(c=>c.ok?c.json():0).then(t=>t&&isaretGeldi(t)).catch(()=>{})};
function tik(){if(!V)return;const now=V.simdi();
 if(S.davet){if(now-S.davet.t>DAVET_OMRU){S.davet=null;sonuc=`${esc(KIM[es])} şu an gelemedi.`;yaz({'seans/iki':null});ciz()}return}
 if(S.mola){const g=S.mola.bas+S.mola.sure*6e4-now;if(g<=0){S.mola=null;sonuc='Mola bitti. Hazırsan yeni seansa başla.';ciz()}else sayac(Math.ceil(g/1e3));return}
 const s=S.seans;if(!s)return;const kalan=s.bas+s.sure*6e4-now;
 if(uyari&&!s.ceza){const u=Math.ceil(UYARI-(now-uyari.t)/1e3);if(u<=0)return bitir(false,uyari.kim);if($('uy'))$('uy').textContent=Math.min(UYARI,u);return}
 if(kalan<=0)return bitir(true);kalpBak();sayac(Math.ceil(kalan/1e3))}
/* en yakın sınava kalan gün -> bardak: 14-10:1, 9-7:2, 6-4:3, 3-2:4, 1:5; sınav günü alev */
const kahveler=()=>{const say=k=>{const g=S.olay.filter(o=>o.tur=='Sınav'&&o.t>=B&&(o.kim==k||o.kim=='iki')).map(o=>Math.round((gun(o.t)-bugun)/864e5)),n=Math.min(99,...g);return n==0?'alev':n>14?0:n>=10?1:n>=7?2:n>=4?3:n>=2?4:5};return{o:say('o'),sen:say('sen')}};
const sansli=()=>{const k=kahveler(),var_=q=>k[q]=='alev'&&(S.seans.birlikte||q==ben),o=var_('o'),a=var_('sen');return o||a?`<h3 style="margin-top:14px">Bugün sınav günü, başarılar ${o&&a?'ikinize':esc(o?KIM.o:KIM.sen)}!</h3>`:''};
/* seansta kalp: eşinin avatarına dokununca iki ekranda da uçar. Aynı kişi 5 dakikada bir yollar (seans/iki/kalp/{kisi} = saat) */
const KALP_ARA=3e5;let kalpler=[],kalpNot='',kalpNotSon=0;
const kalpKalan=()=>Math.max(0,(S.seans?.kalp?.[ben]||0)+KALP_ARA-V.simdi()),kalpYazi=()=>V.simdi()<kalpNotSon?kalpNot:'',kalpDe=(t,ms)=>{kalpNot=t;kalpNotSon=V.simdi()+ms;kalpGoster()};
const kalpUcur=kim=>{const n=performance.now();kalpler=kalpler.filter(q=>n-q.t<KALP);kalpler.push({kim,t:n})};
function kalpYolla(){const s=S.seans;if(!s?.birlikte||s.kapandi||uyari)return;const g=kalpKalan();if(g)return kalpDe(`Yeni kalp ${g>6e4?Math.ceil(g/6e4)+' dakika':Math.ceil(g/1e3)+' saniye'} sonra`,3e3);const t=V.simdi();s.kalp={...s.kalp,[ben]:t};kalpUcur(ben);yaz({[`seans/iki/kalp/${ben}`]:t})}
function kalpGoster(){const b=$('kalpY'),t=kalpYazi();if(b&&b.textContent!=t)b.textContent=t}
/* ekran kapalıyken gelen kalp, dönünce görünür; her kalp bir kez */
function kalpBak(){const s=S.seans;if(!s?.birlikte||uyari||document.hidden)return;const t=s.kalp?.[es]||0;if(t>+(localStorage.getItem('kalp')||0)){localStorage.setItem('kalp',t);if(V.simdi()-t<KALP_ARA){kalpUcur(es);kalpDe(`${KIM[es]} sana kalp yolladı`,8e3)}}kalpGoster()}
document.addEventListener('click',e=>{if(e.target.id!='oda'||!S.seans?.birlikte)return;const q=e.target.getBoundingClientRect(),x=(e.clientX-q.left)/q.width,y=(e.clientY-q.top)/q.height;if(y>.35&&(es=='o'?x<.46:x>.54))kalpYolla()});
const odaCiz=n=>{const s=S.seans;kalpler=kalpler.filter(q=>n-q.t<KALP);if(s&&$('oda'))oda($('oda'),bugun.getMonth(),Math.min(1,(V.simdi()-s.bas)/6e4/s.sure),s.birlikte,dilim(),S.hava,!$('ses').paused,n,kahveler(),ben,kalpler)};
setInterval(tik,200);

['play','pause'].forEach(e=>$('ses').addEventListener(e,()=>{if(S.seans||S.mola||S.ekran=='muzik')ciz()}));$('ses').ontimeupdate=$('ses').onloadedmetadata=sureYaz;
const ilerle=()=>{if(sira.length)cal((yerS+1)%sira.length)};$('ses').onended=ilerle;
const IS={olayAc:v=>{acikO=hepsiO&&acikO==v?'':v;hepsiO=true},olayHepsi:()=>{hepsiO=true;acikO=''},kapat:()=>{ekle=toplu=hepsiO=false;acikO=''},git:v=>{S.ekran=v;bilgi='';S.secili='';toplu=false;hepsiO=false;acikO='';ekle=false;sonuc='';scrollTo(0,0)},sure:v=>{S.sure=+v;S.ozel=false},birlikte:v=>S.birlikte=v=='1',kisi:v=>S.kisi=v,gorunum:v=>{S.gorunum=v;bilgi=''},
 basla:()=>{sonuc='';if(S.birlikte&&!cezaVar()){if(gelen)return IS.davetKabul();davetEt({sure:S.sure})}else baslat_(ben,{sure:S.sure});scrollTo(0,0)},
 yalniz:()=>{const d=S.davet;yaz({'seans/iki':null});baslat_(ben,d.ck&&d.ck!=ben?{sure:S.sure}:{sure:d.sure,...(d.ceza?{ceza:d.ceza,ck:d.ck}:{})});return 1},
 davetIptal:()=>{yaz({'seans/iki':null})},davetRed:()=>{gelen=null;yaz({'seans/iki':null})},davetKabul:()=>{yaz({'seans/iki/durum':'suruyor','seans/iki/bas':V.simdi()});scrollTo(0,0)},
 molaBit:()=>{S.mola=null;sonuc='';yaz({['mola/'+ben]:null})},don:()=>{if(uyariBekle){uyariBekle=false;history.replaceState(null,'',`#oda-${kod}-${ben}`)}yaz({[`seans/${S.seans.yol}/uyari`]:null})},
 cezaTek:()=>{sonuc='';baslat_(ben,{sure:CEZA,...cezaAlan(cezaBul(ben))})},cezaCagir:()=>{sonuc='';davetEt({sure:CEZA,...cezaAlan(cezaBul(ben))});scrollTo(0,0)},cezaKatil:()=>{sonuc='';davetEt({sure:CEZA,...cezaAlan(cezaBul(es))});scrollTo(0,0)},
 bugune:()=>{if(elle||performance.now()-t0<DUR)return;cur=from=bugun.getMonth();tema()},kartKapat:()=>{kart=''},
 olaySil:v=>{if(silK!=v)return void(silK=v);silK='';yaz({['olay/'+v]:null})},dersSil:v=>{if(silK!='d'+v)return void(silK='d'+v);silK='';S.dersler[ben].splice(+v,1);dersYaz()},konuSil:v=>{if(silK!='k'+v)return void(silK='k'+v);silK='';const[i,j]=v.split(',');S.dersler[ben][i].k.splice(+j,1);dersYaz()},
 kopya:v=>{const el=$(v);navigator.clipboard?.writeText(el.textContent).then(()=>{bilgi=v;ciz()},()=>getSelection().selectAllChildren(el));return 1},
 duzen:()=>duzen=!duzen,fotoSec:v=>{kapakIcin=v;$('foto').click();return 1},
 sarkiSil:v=>{if(silK!='s'+v)return void(silK='s'+v);silK='';const i=sarki.findIndex(q=>q.id==v),q=sarki[i];if(!q)return;q.yok=true;if(an()==q){$('ses').pause();$('ses').removeAttribute('src');yerS=-1;sira=[]}else{const s=sira[yerS];sira=sira.filter(x=>x!=i);yerS=sira.indexOf(s)}depo('m',o=>{o.delete(v);return o.delete(v+'k'+q.kv)}).catch(()=>{});V.sarkiSil?.(v).catch(e=>{q.yok=false;sesDurum(sesHata(e));ciz()})},
 yenile:()=>{location.reload();return 1},
 /* Kestirmeler'in göreceği cevabı aynı adresten okur */
 sina:()=>{const y=t=>{const e=$('sinac');if(e)e.textContent=t};if(!AYAR){y('Veritabanı bağlı değil.');return 1}y('Soruluyor.');
  fetch(`${AYAR.databaseURL}/durum/${kod}/${ben}.json`,{cache:'no-store'}).then(async c=>{const t=await c.text();y(!c.ok?'Adres cevap vermedi ('+c.status+'). Firebase kurallarını kontrol et.':t.includes('evet')?'Cevap: evet. Seansın sürüyor, yasaklı uygulamayı açınca uyarı gelmeli.':t.includes('hayir')?'Cevap: hayir. Şu an süren bir seansın yok, bu yüzden uyarı gelmez.':'Cevap boş. Bahçe sayfasını açıp bir seans başlat, sonra yeniden dene.')}).catch(()=>y('Adrese ulaşılamadı. İnterneti kontrol et.'));return 1},
 davetGonder:()=>{const u=`${location.origin+location.pathname}#katil-${kod}`;if(navigator.share)navigator.share({title:'Bahçemiz',text:'Birlikte ders çalışacağımız bahçeye gel:',url:u}).catch(()=>{});else{navigator.clipboard?.writeText(u).catch(()=>{});bilgi='b1';return}return 1},
 /* eş henüz katılmadıysa bahçenin tamamı, katıldıysa yalnızca bu kişinin verileri silinir */
 benSil:()=>{if(silK!='ben'){silK='ben';sifirTum=false;if(HES?.mail())HES.davet(kod).then(d=>{sifirTum=d.uye[ben]==d.ben&&!d.uye[es];if(silK=='ben')ciz()}).catch(()=>{});else if(!AYAR)sifirTum=true;return}
  silK='';const u={};if(sifirTum)for(const k of['ekim','ceza','olay','ders','mola','seans'])u[k]=null;
  else{for(const[id,e]of Object.entries(D.ekim||{}))if(e.k==ben)u['ekim/'+id]=null;for(const[id,c]of Object.entries(D.ceza||{}))if(c.kim==ben)u['ceza/'+id]=null;for(const[id,o]of Object.entries(D.olay||{}))if(o.kim==ben)u['olay/'+id]=null;u['ders/'+ben]=null;u['mola/'+ben]=null}
  S.ekran='ana';yaz(u).then(o=>{if(o!==false){sonuc='Sıfırlandı.';ciz()}})},
 kesSec:v=>kesKim=v,topluAc:v=>toplu=v=='1',
 yedek:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({kod,tarih:new Date().toISOString(),oda:D},null,1)],{type:'application/json'}));a.download=`bahce-yedek-${B}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);return 1},
 cik:()=>{if(silK!='cik')return void(silK='cik');localStorage.removeItem('son-'+kod);localStorage.removeItem('oda');localStorage.removeItem('wp');history.replaceState(null,'',location.pathname);(HES?.mail()?HES.cik():Promise.resolve()).catch(()=>{}).then(()=>location.reload());return 1},
 hesapAc:()=>{girisAc=true;hesapKip='google';hesapNot='';scrollTo(0,0)},hesapGeri:()=>{girisAc=false;hesapNot=''},hesapKip:v=>{hesapKip=v;hesapNot=''},google:()=>{HES.google().then(hesapSonra).catch(x=>{hesapNot=hesapHata(x);ciz()});return 1},
 sifre:()=>{const m=$('hm').value.trim();if(!m){hesapNot='Önce mailini yaz, sonra yeniden dokun.';return}HES.sifre(m).then(()=>{hesapNot='Bu maille bir hesap varsa şifre yenileme bağlantısı gönderildi. Gereksiz klasörüne de bak.';ciz()},e=>{hesapNot=hesapHata(e);ciz()});return 1},
 kart:()=>{if(elle||performance.now()-t0<DUR)return;const l=bahce[cur],a=`${Y}-${String(cur+1).padStart(2,'0')}`,t=k=>sureK(top(k,q=>q.startsWith(a))),sol=l.filter(e=>e.sol).length,ik=sureK(S.ekim[cur].reduce((n,e)=>n+(e.k=='iki'&&!e.sol&&!e.geri?e.dk:0),0));kart=ayKarti(cur,bahce,kum,[`Birlikte ${ik} çalıştık`,`${KIM.o} ${t('o')}, ${KIM.sen} ${t('sen')}`,`${l.length-sol} çiçek açtı, ${sol} çiçek soldu`,`${KIM.o} ve ${nin(KIM.sen)} bahçesi`],`${AY[cur]} ${Y}`,BG[cur]);scrollTo(0,0)},
 sor:()=>sor=true,devam:()=>sor=false,birak:()=>{if(!yuklendi||kopuk){if(HES&&!HES.mail()&&kopuk){girisAc=true;hesapKip='google';hesapNot='Seansı bitirebilmek için önce giriş yap.'}else seansNot='Bahçeye bağlanılamadı. İnternetini kontrol edip yeniden dene.';return}bitir(false,ben);return 1},ekle:()=>{ekle=true;hepsiO=false},
 ay:v=>{const d=new Date(S.tak[0],S.tak[1]+ +v,1);S.tak=[d.getFullYear(),d.getMonth()];S.secili=''},gunsec:v=>S.secili=S.secili==v?'':v,yakin:()=>{S.yakin=!S.yakin;fit();scrollTo(0,0)},ders:v=>S.ders=v,zaray:v=>{don(+v);return performance.now()-t0<50?0:1},tay:v=>{bilgi='';S.tabloAy=(S.tabloAy??bugun.getMonth())+ +v},isaret:v=>{const[i,j]=v.split(',');const k=S.dersler[ben][i].k[j];k[1]=k[1]?0:1;dersYaz()},
 dosya:()=>{$('mp3').click();return 1},oynat:()=>{const a=$('ses');an()?a.paused?a.play().catch(()=>{}):a.pause():liste().length&&baslat()},ilerle,geri:()=>{const a=$('ses');a.currentTime>4?a.currentTime=0:cal((yerS-1+sira.length)%sira.length)},
 karistir:()=>{if(!an())return baslat();const q=sira[yerS];sira=[q,...karistir(sira.filter(i=>i!=q))];yerS=0},sira:()=>siraAcik=!siraAcik,sec:v=>{const p=sira.indexOf(+v);if(p>=0)cal(p);else if(an()){sira.splice(yerS+1,0,+v);cal(yerS+1)}else baslat(+v)},atla:v=>{if(+v==yerS)IS.oynat();else cal(+v)},
 cikar:v=>{const p=+v;if(silP!=p){silP=p;return}silP=-1;sira.splice(p,1);if(p<yerS)yerS--;else if(p==yerS){if(sira.length)cal(p%sira.length);else{yerS=-1;$('ses').pause();$('ses').removeAttribute('src')}}},gunbilgi:v=>bilgi=bilgi==v?'':v,ozel:()=>S.ozel=true,benim:v=>{if(davetli){HES.uyeOl(kod,v).then(()=>bahceyeGec(kod,v),e=>{hata=hesapHata(e);ciz()});return 1}ben=v;katiliyor=false;kaydet();gir(true);return 1}};
/* sırada basılı tutup taşıma */
let yut=false,bas=null;
const birak_=(iptal)=>{clearTimeout(bas?.z);bas=null;if(!srk)return;const{p,k,i}=srk;srk=null;yut=true;setTimeout(()=>yut=false,60);if(!iptal&&k!=i&&p+k-i<sira.length){const c=sira[yerS],[q]=sira.splice(p,1);sira.splice(p+k-i,0,q);yerS=sira.indexOf(c)}bekle=false;ciz()};
document.addEventListener('pointerdown',e=>{const el=e.target.closest('.ss');if(!el||e.target.closest('[data-a=cikar]')||bas||srk)return;bas={y:e.clientY,x:e.clientX,z:setTimeout(()=>{const l=[...document.querySelectorAll('.ss')],i=l.indexOf(el);if(i<0)return;srk={el,l,i,k:i,p:+el.dataset.p,y:bas.y,h:el.offsetHeight};bas=null;el.classList.add('tasinan');navigator.vibrate?.(12)},300)}});
document.addEventListener('pointermove',e=>{if(bas&&Math.hypot(e.clientX-bas.x,e.clientY-bas.y)>8){clearTimeout(bas.z);bas=null}if(!srk)return;const d=(e.clientY-srk.y)/olcek,n=srk.l.length;srk.k=Math.max(0,Math.min(n-1,srk.i+Math.round(d/srk.h)));srk.el.style.transform=`translateY(${Math.max(-srk.i*srk.h,Math.min((n-1-srk.i)*srk.h,d))}px)`;srk.l.forEach((x,j)=>{if(x!=srk.el)x.style.transform=j>srk.i&&j<=srk.k?`translateY(${-srk.h}px)`:j<srk.i&&j>=srk.k?`translateY(${srk.h}px)`:''})});
document.addEventListener('pointerup',()=>birak_());document.addEventListener('pointercancel',()=>birak_(true));
document.addEventListener('touchmove',e=>{if(srk)e.preventDefault()},{passive:false});document.addEventListener('contextmenu',e=>{if(e.target.closest('.ss,#zar'))e.preventDefault()});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&(ekle||hepsiO)){IS.kapat();ciz();return}const b=e.target.closest?.('.adi'),y=e.key=='ArrowUp'?-1:e.key=='ArrowDown'?1:0;if(!b||!y)return;const p=+b.dataset.v,q=p+y,c=sira[yerS];if(q<0||q>=sira.length)return;e.preventDefault();[sira[p],sira[q]]=[sira[q],sira[p]];yerS=sira.indexOf(c);ciz();document.querySelector(`.adi[data-v="${q}"]`)?.focus()});
document.addEventListener('click',e=>{if(yut){yut=false;return}const b=e.target.closest('[data-a]');if(silP>=0&&b?.dataset.a!='cikar'){silP=-1;if(!b)ciz()}if(silK&&!/Sil$|cik/.test(b?.dataset.a||'')){silK='';if(!b)ciz()}if(b&&IS[b.dataset.a](b.dataset.v)!==1)ciz()});
document.addEventListener('input',e=>{if(e.target.id=='ozel'){S.sure=+e.target.value;$('sureY').textContent=S.sure+' dk'}if(e.target.id=='cizgi')$('ses').currentTime=+e.target.value;if(e.target.dataset.n)S.dersler[ben][e.target.dataset.n].not=e.target.value});
document.addEventListener('change',e=>{if(e.target.dataset.n)dersYaz();if(e.target.id=='mp3'){const l=[...e.target.files];e.target.value='';if(l.length)sarkilarEkle(l)}
 if(e.target.id=='foto'&&e.target.files[0]){const q=sarki.find(q=>q.id==kapakIcin),f=e.target.files[0];e.target.value='';if(q)kapakYap(f).then(async k=>{if(!k)return sesDurum('Bu fotoğraf açılamadı.');const kv=(q.kv||0)+1;try{await depo('m',o=>o.put(k,q.id+'k'+kv)).catch(()=>{});if(V.parca){sesDurum('Fotoğraf yükleniyor');await V.parca(q.id,'k'+kv,b64(new Uint8Array(await k.arrayBuffer())));await V.sarkiBilgi(q.id,{kv})}else{q.kapak=URL.createObjectURL(k);q.kv=kv}sesDurum('');ciz()}catch(x){sesDurum(sesHata(x))}})}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.dataset.f;
 if(f=='konu'){S.dersler[ben][e.target.dataset.i].k.push([$('k'+e.target.dataset.i).value,0]);dersYaz()}
 if(f=='ders'){S.dersler[ben].push({ad:$('yders').value,not:'',k:[]});dersYaz()}
 if(f=='toplu'){const {ok,kotu}=listeOku($('tl').value);if(kotu.length||!ok.length){$('tls').textContent='Tarihini ya da adını anlayamadım: '+(kotu.join(' · ')||'liste boş');return}const u={},tur=$('otur').value,kim=$('okim').value;ok.forEach(o=>u['olay/'+yeniId(12)]={...o,tur,kim,ders:''});ekle=toplu=false;document.activeElement?.blur();yaz(u);return}
 if(f=='olay'){const o={ad:$('oad').value,t:$('ot').value,tur:$('otur').value,kim:$('okim').value,ders:$('oders')?.value||''};ekle=false;document.activeElement?.blur();yaz({['olay/'+yeniId(12)]:o})}
 if(f=='kur'){const o=$('ado').value.trim(),q=$('ads').value.trim();ben=$('kb').value;kod=yeniId();yaz_=()=>yaz({ad:{o,sen:q}});if(HES?.mail()){HES.uyeOl(kod,ben).then(gir,e=>{hata=hesapHata(e);ciz()});return}gir();return}
 if(f=='hesap'){const m=$('hm').value.trim(),q=$('hs').value,d=e.target.querySelector('button');d.disabled=true;d.textContent='Bekle';HES[hesapKip=='ac'?'ac':'gir'](m,q).then(hesapSonra).catch(x=>{hesapNot=hesapHata(x);ciz();$('hm').value=m});return}
 if(f=='kes'){const l=$('kesl').value.trim(),k=$('kesk').value;if(!KES_.test(l)){$('kess').textContent='Bağlantı https://www.icloud.com/shortcuts/ ile başlamalı.';return}yaz({['kes/'+k]:l});return}
 if(f=='wp'){const t=$('wpn').value.trim(),n=noDuzelt(t);if(t&&!n){$('wps').textContent='Bu numara eksik görünüyor.';return}if(n)localStorage.setItem('wp',n);else localStorage.removeItem('wp');$('wpn').value=n?'+'+n:'';$('wps').textContent=n?'Kaydedildi.':'Numara silindi.';document.activeElement?.blur();return}
 if(f=='link'){const m=/#?(?:oda|katil|uyari)-([a-z0-9]{20})/.exec($('lnk').value);if(!m){hata='Bu bağlantıda bahçe kodu bulamadım.'}else{location.hash='katil-'+m[1];return}}
 ciz()});
let elleOturdu;
function don(v){if(elle||performance.now()-t0<DUR)return;from=cur;cur=(cur+v+12)%12;t0=performance.now();sonuc='';tema()}
/* çiçeğe dokununca tarihi, zarın kalanına dokununca sonraki ay */
function zaraDokun(ev){const c=$('zar'),q=c.getBoundingClientRect(),o=q.width/c.width,x=(ev.clientX-q.left)/o+(S.yakin?KES.x:0),y=(ev.clientY-q.top)/o+(S.yakin?KES.y:0),i=$('ipucu');
 if(performance.now()-t0<DUR)return;let en=null,u=11;for(const f of EKILI){const d=Math.hypot(f.x-x,f.y-y);if(d<u){u=d;en=f}}
 if(en){const e=en.e,d=gun(e.t);i.innerHTML=`<b>${d.getDate()} ${AY[d.getMonth()]} ${d.getFullYear()}</b><br>${e.geri?'Solmuştu, birlikte yeniden açtırdınız':e.sol?`${e.dk} dakikalık seans yarım kaldı`:`${saat(e.dk)}, ${e.k=='iki'?'birlikte':KIM[e.k]}`}`;i.hidden=false;const X=(en.x-(S.yakin?KES.x:0))*o,w=i.offsetWidth;i.style.left=Math.max(6,Math.min(q.width-w-6,X-w/2))+'px';i.style.top=c.offsetTop+(en.y+(S.yakin?-KES.y:0)+9)*o+'px';return}
 if(!i.hidden){i.hidden=true;return}if(y>GY+36){don(1);ciz()}}
{const c=$('zar');let b=null;const elleOtur=m=>{if(m==cur)return;cur=from=m;sonuc='';tema();ciz()};elleOturdu=elleOtur;
 c.onpointerdown=e=>{if(b||performance.now()-t0<DUR)return;b={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,x0:e.clientX,y0:e.clientY,s:false};if(!S.yakin){c.setPointerCapture(e.pointerId);if(elle&&elle.faz!='bit'){elleBasla();b.s=true}}};
 c.onpointermove=e=>{if(!b||e.pointerId!=b.id||S.yakin)return;if(!b.s){if(Math.hypot(e.clientX-b.x0,e.clientY-b.y0)<7)return;b.s=true;$('ipucu').hidden=true;elleBasla();b.x=e.clientX;b.y=e.clientY;b.t=e.timeStamp;return}
  const r=c.getBoundingClientRect().width/W*R;elleCevir((e.clientX-b.x)/r,(e.clientY-b.y)/r,e.timeStamp-b.t);b.x=e.clientX;b.y=e.clientY;b.t=e.timeStamp};
 c.onpointerup=e=>{if(!b||e.pointerId!=b.id)return;const q=b;b=null;q.s?elleBirak(e.timeStamp-q.t>90):zaraDokun(e)};
 c.onpointercancel=e=>{if(!b||e.pointerId!=b.id)return;if(b.s)elleBirak(true);b=null}}
const dilim=()=>{const h=+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hourCycle:'h23',timeZone:'Europe/Istanbul'}).format(new Date());return h<6||h>=20?'gece':h<10?'sabah':h<17?'gunduz':'aksam'};
function tema(){const r=document.documentElement,d=dilim();let c=col(BG[cur]);if(d=='sabah')c=mix(c,[255,206,190],.4);if(d=='aksam')c=mix(c,[238,146,108],.5);if(d=='gece')c=mix(c,[30,24,66],.86);if(S.hava=='yagmur'||S.hava=='kar')c=mix(c,d=='gece'?[40,42,70]:[150,160,180],.35);
 r.style.setProperty('--bg',`rgb(${c.map(Math.round)})`);r.style.setProperty('--main',MAIN[cur]);r.classList.toggle('gece',d=='gece')}
setInterval(tema,60000);
/* ekran düzeni: telefon tek sütun; tablette yazı ve düğmeler büyür (--z), yatay tablette iki sütun */
let olcek=1;
/* Safari çubuğu açılıp kapanınca düzen değişmesin: yükseklik yalnızca ekran döndüğünde ya da pencere belirgin değişince yenilenir */
let sonG=0,sonY=0;
const boy=()=>{const o=document.createElement('div');o.style.cssText='position:fixed;top:0;width:0;height:100svh;visibility:hidden';document.body.append(o);const y=o.offsetHeight||innerHeight;o.remove();return y};
const fit=()=>{const g=innerWidth,yeni=boy();if(g!=sonG||Math.abs(yeni-sonY)>160){sonG=g;sonY=yeni}const y=sonY,kok=document.documentElement,tablet=g>=700&&Math.min(screen.width,screen.height)>=600,yatay=tablet&&g>y&&g>=1000;kok.style.setProperty('--y',y+'px');olcek=!tablet?1:yatay?Math.max(1.15,Math.min(1.6,g/900,y/600)):Math.max(1.2,Math.min(1.7,g/620));
 kok.classList.toggle('tablet',tablet);kok.classList.toggle('yatay',yatay);kok.style.setProperty('--z',olcek);
 const w=S.yakin?KES.w:W,h=S.yakin?KES.h:H,r=devicePixelRatio||1,a=yatay?g*.54:Math.min(kok.clientWidth,tablet?1100:540),bos=yatay?y-84*olcek-16:y-292*olcek,enb=Math.min(a/w,Math.max(230/w,bos/h)),k=r<2?Math.max(1,Math.floor(enb*r))/r:enb;$('zar').style.width=w*k+'px';$('zar').style.height=h*k+'px';$('sahne').style.width=w*k+'px'};addEventListener('resize',fit);
function dongu(n){if(!$('sahne').hidden)if(elle)elleAdim(n,elleOturdu);gokCiz($('gokyuzu'),parseFloat($('zar').style.width)/$('zar').width,dilim(),S.hava,n);zarCiz(n,bahce,kum,dilim(),S.hava,S.yakin);odaCiz(n);if($('dans')&&S.mola)dansCiz($('dans'),n);if($('kizgin'))kizginCiz($('kizgin'),$('kizgin').dataset.k,n);if(still&&!elle)setTimeout(()=>dongu(performance.now()),250);else requestAnimationFrame(dongu)}
/* açılış: #oda-KOD-kisi, #katil-KOD, #uyari-KOD-kisi ya da bu cihazda kayıtlı oda */
const kaydet=()=>{localStorage.setItem('oda',kod+'-'+ben);history.replaceState(null,'',`#oda-${kod}-${ben}`)};
/* "12.01.2027 Nöroloji", "20 Ocak Anatomi", "2027-01-12 X": yıl yoksa bugünden sonraki ilk tarih */
function listeOku(m){const ok=[],kotu=[];for(const h of m.split('\n').map(x=>x.trim()).filter(Boolean)){let q,g,a,y;
  if(q=/(\d{4})-(\d{1,2})-(\d{1,2})/.exec(h))[,y,a,g]=q;else if(q=/(\d{1,2})[./](\d{1,2})(?:[./](\d{4}|\d{2})(?!\d))?/.exec(h))[,g,a,y]=q;
  else if((q=/(\d{1,2})\s+(\p{L}+)(?:\s+(\d{4}))?/u.exec(h))){[,g,a,y]=q;a=AY.findIndex(x=>x.toLocaleLowerCase('tr')==a.toLocaleLowerCase('tr'))+1}
  g=+g;a=+a;y=y?+y+(y<100?2000:0):0;const ad=q?h.replace(q[0],' ').replace(/\s+/g,' ').replace(/^[\s:,–-]+|[\s:,–-]+$/g,'').slice(0,60):'';
  if(q&&!y){y=bugun.getFullYear();if(new Date(y,a-1,g)<bugun)y++}const d=q&&new Date(y,a-1,g);
  if(!ad||!d||d.getMonth()!=a-1||d.getDate()!=g)kotu.push(h);else ok.push({ad,t:iso(d)})}return{ok,kotu}}
/* ---- mail hesabı ---- */
const hesapHata=e=>{const c=String(e?.code||e?.message||e);return /invalid-credential|wrong-password|user-not-found/.test(c)?'Mail ya da şifre yanlış. Hesabın yoksa önce hesap aç.':/email-already/.test(c)?'Bu maille zaten hesap var, giriş yap.':/weak-password|password-does-not/.test(c)?'Şifre çok kısa ya da zayıf.':/invalid-email/.test(c)?'Mail adresi geçerli görünmüyor.':/operation-not-allowed/.test(c)?`Firebase’de ${hesapKip=='google'?'Google':'Email/Password'} girişi kapalı görünüyor.`:/popup-closed|cancelled-popup|user-cancelled/.test(c)?'Google penceresi giriş bitmeden kapandı. Yeniden dene.':/popup-blocked|not-supported-in-this/.test(c)?'Google penceresi açılamadı. Açılır pencerelere izin ver ya da mail ve şifreyle gir.':/unauthorized-domain/.test(c)?'Firebase’de Authorized domains listesine '+location.hostname+' eklenmeli.':/too-many/.test(c)?'Çok fazla deneme oldu, biraz sonra yeniden dene.':/permission/i.test(c)?'Bu kişi başka bir hesaba bağlı ya da yeni Firebase kuralları yayımlanmadı.':/network/.test(c)?'İnternet bağlantısı kurulamadı.':'Olmadı ('+c.slice(0,60)+').'};
/* yeni bahçe ve kişiyle temiz açılış */
const bahceyeGec=(k,b)=>{localStorage.setItem('oda',k+'-'+b);history.replaceState(null,'',`#oda-${k}-${b}`);location.reload()};
/* girişten sonra: davetle geldiyse kişi seçtir, hesabın bahçesi varsa ona geç, yoksa bu cihazdaki bahçeyi hesaba bağla */
async function hesapSonra(){const k=await HES.bahcem();
 if(katiliyor&&k?.kod!=kod)return location.reload();
 if(k)return bahceyeGec(k.kod,k.kisi);
 if(kod&&!katiliyor){await HES.uyeOl(kod,ben);return bahceyeGec(kod,ben)}
 girisAc=false;hesapNot='';ciz()}
let denendi=false,eskiBak=false;
function erisimYok(e){const c=String(e?.code||e?.message||e);kopuk=true;
 if(HES&&/permission|operation-not-allowed|admin-restricted/i.test(c)){if(!HES.mail()){girisAc=true;hesapNot=katiliyor?'Davete katılmak için önce giriş yap.':'Bahçene girmek için giriş yap, bahçen hesabına bağlanacak.';hesapKip='google';return ciz()}
  if(!denendi){denendi=true;return void hesapSonra().catch(x=>{hata=hesapHata(x);ciz()})}}
 hata=neden(e);ciz()}
async function gir(ayni){es=ben=='o'?'sen':'o';S.ders=ben;if(!katiliyor)kaydet();if(ayni===true&&V){oku();ciz();return}
 if(katiliyor&&HES){V={simdi:()=>Date.now()};ciz();await HES.hazir;if(HES.mail()){try{davetli=await HES.davet(kod);yuklendi=true;D=davetli.ad?{ad:davetli.ad}:{}}catch(e){hata=hesapHata(e)}return ciz()}}
 V=veriAc(kod,AYAR);V.dinle(geldi,erisimYok);V.isaret(ben,isaretGeldi);if(MUZIK)V.sarkilar?.(m=>{sarkilarGeldi(m);if(!eskiBak){eskiBak=true;eskiSarkilar()}},()=>{});V.bagli(b=>{bagli=b;if(S.ekran=='ayar'&&!elde())ciz()});if(yaz_){yaz_();yaz_=null}}
function coz(){const m=/^#(oda|katil|uyari)-([a-z0-9]{20})(?:-(o|sen))?$/.exec(location.hash),k=localStorage.getItem('oda');if(m){const ayni=V&&m[2]==kod&&(!m[3]||m[3]==ben);if(V&&!ayni)return location.reload();kod=m[2];if(m[3])ben=m[3];katiliyor=!m[3];uyariBekle=m[1]=='uyari';uyariAn=Date.now();if(ayni){if(yuklendi)oku();ciz()}else gir()}else if(k&&!V){[kod,ben]=k.split('-');gir()}}
addEventListener('hashchange',coz);
async function havaAl(){try{const c=(await(await fetch('https://api.open-meteo.com/v1/forecast?latitude=41.01&longitude=28.98&current=weather_code')).json()).current.weather_code;S.hava=c<2?'acik':c<50?'bulutlu':c>=71&&c<=77||c==85||c==86?'kar':'yagmur';tema()}catch{}}
havaAl();setInterval(havaAl,18e5);
/* gün değişince takvim yenilensin */setInterval(()=>{if(iso(new Date())!=B&&!elde())location.reload()},3e4);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){havaAl();isaretSor()}});
HES=window.hesapAc?.(AYAR)||null;HES?.hazir.then(()=>{if(!V&&HES.mail())hesapSonra().catch(e=>{hata=hesapHata(e);ciz()});else if(!V||S.ekran=='ayar')ciz()});
hesapla();fit();tema();coz();ciz();dongu(performance.now());
if('serviceWorker'in navigator&&location.protocol=='https:'){const vardi=!!navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js');/* yeni sürüm inince, kimseyi bölmeyecekse sayfayı yenile */navigator.serviceWorker.addEventListener('controllerchange',()=>{if(vardi&&!S.seans&&!uyariBekle&&!elde()&&$('ses').paused)location.reload()})}
}
