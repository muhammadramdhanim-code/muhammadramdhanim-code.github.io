// Raja Potong: simpan supaya jalan tanpa internet
const VERSI='rajapotong-7a0507780c',LUAR='rajapotong-luar',ISI=['raja-potong.html','raja-potong-180.png'],RUMAH=['cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com','storage.googleapis.com'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSI).then(c=>c.addAll(ISI.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rajapotong-')&&x!==VERSI&&x!==LUAR).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
if(u.origin===location.origin){const q=e.request.mode==='navigate'?'raja-potong.html':e.request;e.respondWith(caches.open(VERSI).then(c=>c.match(q,{ignoreSearch:true})).then(r=>r||fetch(e.request)));return}
// huruf dan mesin tambahan: sekali unduh, sesudah itu dari HP
if(RUMAH.includes(u.hostname))e.respondWith(caches.open(LUAR).then(async c=>{const r=await c.match(e.request.url);if(r)return r;const n=await fetch(e.request);if(n.ok&&n.type!=='opaque')c.put(e.request.url,n.clone()).catch(()=>{});return n}))});
