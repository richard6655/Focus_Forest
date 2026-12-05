// Offline: everything the app needs is kept on the phone. The page itself is asked from the network first
// (so a new version arrives on the next launch); the rest is versioned and served from the cache.
const V = '1796499805', CACHE = 'ff-' + V, FILES = ["./", "index.html", "app.js?v=1796499805", "ffcore.wasm?v=1796499805", "ffzh.woff2", "icon-180.png", "icon-512.png", "manifest.json"];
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
// Notifications (Web Push, sent by firebase/functions): invites, friend requests, "your tree is about to wither".
// iOS needs every push to show a notification. A tap brings the app to the front (it then shows Accept / Decline).
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Focus Forest', { body: d.body || '', tag: d.tag || 'ff', icon: 'icon-180.png', badge: 'icon-180.png', data: { url: d.url || './' } }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow(e.notification.data?.url || './');
  })());
});
