// Abundance: simpan tampilan supaya app terbuka tanpa internet. Audio disimpan app di IndexedDB.
const VERSI = "abundance-ui-fb3d4f5f6ffc";
const ISI = ["abundance.html", "abundance.webmanifest", "abundance-180.png", "abundance-192.png", "abundance-512.png"];
const lokal = f => new URL(f, self.location.href).href, DAFTAR = new Set(ISI.map(lokal)), HALAMAN = lokal("abundance.html");
self.addEventListener("install", e => e.waitUntil(caches.open(VERSI).then(c => c.addAll(ISI.map(f => new Request(lokal(f), { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("abundance-ui-") && x !== VERSI).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url); u.search = u.hash = "";
  if (e.request.method !== "GET" || (e.request.mode !== "navigate" && !DAFTAR.has(u.href))) return;
  const kunci = e.request.mode === "navigate" ? HALAMAN : u.href;
  e.respondWith(caches.open(VERSI).then(c => c.match(kunci)).then(r => r || fetch(e.request)));
});
