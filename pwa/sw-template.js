/* Service worker: بيكاشف الأصول، بيشتغل أوفلاين، وبيتحدّث مع كل نشر جديد. */
const VERSION = '__VERSION__';
const CACHE = 'vetmed-' + VERSION;
const PRECACHE = __PRECACHE__;
const SHELL = '__SHELL__';
const OFFLINE = '__OFFLINE__';

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter((k) => k.startsWith('vetmed-') && k !== CACHE).map((k) => caches.delete(k)),
    );
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // GTM, Firebase, Web3Forms

  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        const cache = await caches.open(CACHE);
        cache.put(req, fresh.clone());
        return fresh;
      } catch (e) {
        return (
          (await caches.match(req)) ||
          (await caches.match(SHELL)) ||
          (await caches.match(OFFLINE)) ||
          Response.error()
        );
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const hit = await caches.match(req);
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (
        res.ok &&
        (url.pathname.includes('/assets/') ||
          url.pathname.includes('/icons/') ||
          url.pathname.includes('/images/'))
      ) {
        const cache = await caches.open(CACHE);
        cache.put(req, res.clone());
      }
      return res;
    } catch (e) {
      return (await caches.match(OFFLINE)) || Response.error();
    }
  })());
});
