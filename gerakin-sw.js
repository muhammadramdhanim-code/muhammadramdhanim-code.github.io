// Gerakin: simpan supaya jalan tanpa internet
const VERSI='gerakin-a266c24208',ISI=['gerakin.html','gerakin-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSI).then(c=>c.addAll(ISI.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gerakin-')&&x!==VERSI).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;const u=e.request.mode==='navigate'?'gerakin.html':e.request;e.respondWith(caches.open(VERSI).then(c=>c.match(u,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
