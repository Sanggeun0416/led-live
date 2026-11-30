// Keeps a copy of the page so it opens with no network (an exhibition hall abroad, a phone without data).
// The copy is served at once and refreshed in the background whenever the network answers: a new version
// of the page shows from the second time it is opened.
const CACHE = 'led-live-1';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./'])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // index.html and the folder address are the same page: one entry for both
  const key = url.pathname.endsWith('/index.html') ? url.pathname.slice(0, -10) : url.pathname;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(key);
    const fresh = fetch(e.request).then(r => { if (r.ok) c.put(key, r.clone()); return r; });
    if (!hit) return fresh;
    fresh.catch(() => {});                  // no network: the copy is all there is
    return hit;
  }));
});
