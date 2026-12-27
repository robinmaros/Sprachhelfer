// Macht die App offline nutzbar: sofort aus dem Speicher anzeigen, im
// Hintergrund aktualisieren. Eine neue Version erscheint beim nächsten Öffnen.
const CACHE = 'sprachhelfer-v1';
const DATEIEN = [
  './', 'styles.css', 'manifest.webmanifest',
  'js/app.js', 'js/katalog.js', 'js/suche.js', 'js/symbole.js',
  'js/sprachen/index.js', 'js/sprachen/ar.js', 'js/sprachen/tr.js', 'js/sprachen/ru.js',
  'js/sprachen/uk.js', 'js/sprachen/fa.js', 'js/sprachen/sq.js', 'js/sprachen/sr.js',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
].map(d => new URL(d, self.registration.scope).href);
const START = DATEIEN[0];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(namen => Promise.all(namen.filter(n => n.startsWith('sprachhelfer-') && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const schluessel = e.request.mode === 'navigate' ? START : e.request.url;
  if (!DATEIEN.includes(schluessel)) return;
  const antwort = caches.open(CACHE).then(async cache => {
    const netz = fetch(schluessel, { cache: 'no-cache' }).then(async r => {
      if (r.ok) await cache.put(schluessel, r.clone());
      return r;
    });
    const gespeichert = await cache.match(schluessel);
    if (!gespeichert) return netz;
    e.waitUntil(netz.catch(() => {}));
    return gespeichert;
  });
  e.respondWith(antwort);
});
