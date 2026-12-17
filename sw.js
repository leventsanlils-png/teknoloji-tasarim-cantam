/* T.T ÇANTAM çevrimdışı önbelleği: önce ağ, ağ yoksa önbellek */
const CACHE = 'ttc-202612171555';
const CORE = ['./', './index.html', './app.js?v=202612171555', './data.js?v=202612171555', './firebase-config.js?v=202612171555', './logo.webp', './favicon.png', './manifest.webmanifest', './icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ttc-') && k != CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method != 'GET' || u.origin != location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r).then(m => m || (r.mode == 'navigate' ? caches.match('./index.html') : Response.error()))));
});
