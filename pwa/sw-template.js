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

// الإشعارات: الرسالة بتيجي من GitHub Actions بعد كل نشر فيه محتوى جديد.
// نفس الـ service worker ده هو اللي بيستقبلها، فمافيش أي مكتبة إضافية في الصفحة.
self.addEventListener('push', (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch (e) {
    payload = { body: event.data ? event.data.text() : '' };
  }
  const scope = self.registration.scope;
  const icon = new URL('icons/icon-192.png', scope).href;
  event.waitUntil(
    self.registration.showNotification(payload.title || 'VetMed', {
      body: payload.body || '',
      icon: icon,
      badge: icon,
      tag: payload.tag || 'vetmed-new-content',
      renotify: true,
      dir: 'rtl',
      lang: 'ar',
      data: { url: payload.url || scope },
    }),
  );
});

// الضغط على الإشعار بيفتح الموقع على القسم اللي فيه الجديد، أو بيرجع لنافذة مفتوحة.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || self.registration.scope;
  event.waitUntil(
    (async () => {
      const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const client of windows) {
        if (client.url.indexOf(self.registration.scope) === 0) {
          await client.focus();
          try {
            await client.navigate(target);
          } catch (e) {
            /* لو المتصفح رفض التنقل، النافذة بتتفتح زي ما هي */
          }
          return;
        }
      }
      await self.clients.openWindow(target);
    })(),
  );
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
