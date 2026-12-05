// Offline: everything the app needs is kept on the phone. The page itself is asked from the network first
// (so a new version arrives on the next launch); the rest is versioned and served from the cache.
const V = '1796459269', CACHE = 'ff-' + V, FILES = ["./", "index.html", "app.js?v=1796459269", "ffcore.wasm?v=1796459269", "icon-180.png", "icon-512.png", "manifest.json"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ff-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 4000);
        const res = await fetch(r, { signal: ctl.signal, cache: 'no-cache' }); clearTimeout(t);
        if (res.ok) { const c = await caches.open(CACHE); c.put('./', res.clone()); return res; }
      } catch {}
      return (await caches.match('./')) || (await caches.match('index.html')) || Response.error();
    })());
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
    return res;
  })));
});
