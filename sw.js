/* Mode offline. Naikkan VERSI setiap kali isi aplikasi diubah. */
const VERSI = 'detektif-scam-v2.9';
const FILE = ['./', 'index.html', 'css/style.css', 'js/art.js', 'js/data.js', 'js/app.js', 'assets/ikon.svg', 'manifest.webmanifest'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSI).then((c) => c.addAll(FILE.map((f) => new Request(f, { cache: 'reload' }))))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== VERSI).map((x) => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((res) => {
    if (res.ok && (e.request.url.startsWith(self.location.origin) || e.request.url.includes('fonts.g'))) { const c = res.clone(); caches.open(VERSI).then((x) => x.put(e.request, c)); }
    return res;
  }).catch(() => caches.match(e.request)));
});
