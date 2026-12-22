// The home-screen app's service worker (phone2 app shell, built by render/tools/build.mjs app).
// Offline: every file the app needs is kept on the phone at install, so the app opens and a focus runs
// without network. The page itself is asked from the network first (a short wait) so a new version
// arrives on the next launch; everything else comes from this version's cache. build.mjs fills in
// __V__ (a hash of the files) and __FILES__.
// Notifications (Web Push, sent by the old app's Firebase functions): "about to wither", and later the
// co-focus invites. iOS needs every push to show a notification; a tap brings the app to the front.
const V = "a1dd99c4eb09", CACHE = 'ff2-' + V, FILES = ["./","favicon-32.png","hut.glb","hut.json","icon-1024.png","icon-180.png","icon-192.png","icon-512-maskable.png","icon-512.png","index.html","launch/launch-1179x2556.png","launch/launch-1206x2622.png","launch/launch-1290x2796.png","launch/launch-1320x2868.png","launch/launch-2556x1179.png","launch/launch-2622x1206.png","launch/launch-2796x1290.png","launch/launch-2868x1320.png","lib/fb.js","manifest.json","room.glb","room.json"];
const NAV_WAIT_MS = 3000;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('ff2-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), NAV_WAIT_MS);
        const res = await fetch(r, { signal: ctl.signal, cache: 'no-cache' });
        clearTimeout(t);
        if (res.ok) return res;
      } catch { /* offline or slow: the kept page */ }
      return (await caches.match('./', { cacheName: CACHE })) || (await caches.match('index.html', { cacheName: CACHE })) || Response.error();
    })());
    return;
  }
  // the app's own files: this version's copy (ignoring ?query), else the network
  e.respondWith(caches.match(r, { cacheName: CACHE, ignoreSearch: true }).then((hit) => hit || fetch(r)));
});

// The app is called Laputa on the phone (Richard 2026-12-10). The deployed functions write their texts in
// the phone's language and may still say the old name: it is swapped here, so no function has to be redeployed.
const OLD_NAME = /Focus Forest|专注森林/g, NAME = 'Laputa';
const named = (s) => String(s || '').replace(OLD_NAME, NAME);
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(named(d.title) || NAME, {
    body: named(d.body), tag: d.tag || 'ff', icon: 'icon-180.png', badge: 'icon-180.png', data: { url: d.url || './?app' },
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) if ('focus' in c) return c.focus();
    return self.clients.openWindow(e.notification.data?.url || './?app');
  })());
});
