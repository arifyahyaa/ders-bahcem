/* Dosyalar cihazdan açılır, internet beklenmez. Her yeni sürümde AD değişmeli: yeni dosyalar topluca iner, eskiler silinir. */
const AD='bahce-23',YAZI='yazi-1',DOSYA=['./','ayar.js','veri.js','sarki.js','zar.js','app.js','simge.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(AD).then(c=>c.addAll(DOSYA.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=AD&&x!=YAZI).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),yazi=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(e.request.method!='GET'||u.origin!=location.origin&&!yazi)return;
 if(yazi)return e.respondWith(caches.open(YAZI).then(async c=>await c.match(e.request)||fetch(e.request).then(r=>{if(r.ok||r.type=='opaque')e.waitUntil(c.put(e.request,r.clone()));return r})));
 e.respondWith(caches.open(AD).then(async c=>await c.match(e.request.mode=='navigate'?'./':e.request,{ignoreSearch:true})||fetch(e.request)))});
