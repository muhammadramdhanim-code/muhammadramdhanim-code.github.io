// Satu salinan HTML untuk URL folder dan index.html. Biarkan app lain lewat.
const ROOT = new URL('./', self.location.href);
const HOME = new URL('index.html', ROOT).href;
const ICON = new URL('ikon-180.png', ROOT).href;
const PREFIX = 'odoj:' + ROOT.pathname + ':';
const CACHE = PREFIX + 'e31e31d04579';

self.addEventListener('install', (e) =>
  e.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll([HOME, ICON].map((url) => new Request(url, { cache: 'reload' })));
      await self.skipWaiting();
    })(),
  ),
);

// Versi lama membawa doa pribadi di dalam HTML. Titipkan ke HP ini sebelum cache lamanya dihapus.
async function titipDoa(key) {
  const lama = await caches.open(key).then((c) => c.match(ROOT.href));
  const m = /"bebas":("(?:[^"\\]|\\.)*")/.exec(await lama.text());
  if (m) await (await caches.open('odoj-titipan')).put(ROOT.href + 'doa', new Response(JSON.parse(m[1])));
}

self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        const sendiri = key.startsWith(PREFIX) && /^[0-9a-f]{12}$/.test(key.slice(PREFIX.length));
        const lama =
          /^odoj-[0-9a-f]{10}$/.test(key) && (await caches.open(key).then((c) => c.match(ROOT.href)));
        try {
          if (lama) await titipDoa(key);
          if ((sendiri && key !== CACHE) || lama) await caches.delete(key);
        } catch {}
      }
      await self.clients.claim();
    })(),
  ),
);

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  url.search = url.hash = '';
  const target = url.href === ROOT.href ? HOME : url.href;
  if (target !== HOME && target !== ICON) return;
  e.respondWith(
    caches
      .open(CACHE)
      .then((c) => c.match(target))
      .then((r) => r || fetch(e.request)),
  );
});
