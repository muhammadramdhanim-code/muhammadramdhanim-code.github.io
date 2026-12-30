// Gerakin: simpan supaya jalan tanpa internet
const VERSI='gerakin-c2e910f51d',ISI=['gerakin.html','gerakin-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSI).then(c=>c.addAll(ISI.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
// kalau ini pembaruan (ada versi lama), layar yang sedang terbuka langsung dimuat ulang
self.addEventListener('activate',e=>e.waitUntil((async()=>{const lama=(await caches.keys()).filter(x=>x.startsWith('gerakin-')&&x!==VERSI);await Promise.all(lama.map(x=>caches.delete(x)));await self.clients.claim();if(lama.length)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{})})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;const u=e.request.mode==='navigate'?'gerakin.html':e.request;e.respondWith(caches.open(VERSI).then(c=>c.match(u,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
