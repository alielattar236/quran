const SHELL_CACHE = 'qg-shell-v52';
const AUDIO_CACHE = 'qg-audio-v1';
const SHELL = ['./', 'index.html', 'main.js?v=47', 'main.css?v=52', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-180.png', 'favicon.ico', 'wordmark-gold.png', 'wordmark-wine.png', 'welcome-ar-v4.mp3'];
const ASSETS = ['assets/2L3TNOC4.woff2','assets/6HBTCF3E.woff2','assets/7UAGB34N.woff2','assets/DCUCO6EG.woff2','assets/E34RMFMI.woff2','assets/EDUFJISK.woff2','assets/ESVYJHOG.woff2','assets/GWBPHQBQ.woff2','assets/KZYIEKM3.woff2','assets/PWNICP73.woff2','assets/RK4X2PXO.woff2','assets/Z55ER44I.woff2','assets/ZITNQAWX.woff2'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL.concat(ASSETS)))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== SHELL_CACHE && key !== AUDIO_CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (url.hostname.endsWith('mp3quran.net')) {
    event.respondWith(
      caches.open(AUDIO_CACHE).then(async (cache) => {
        const hit = await cache.match(request);
        if (hit) return hit;
        try {
          const response = await fetch(request);
          if (response.ok || response.status === 206) cache.put(request, response.clone());
          return response;
        } catch (error) {
          return hit || Response.error();
        }
      })
    );
    return;
  }

  if (url.origin === self.location.origin && request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(SHELL_CACHE).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match('index.html'))
    );
    return;
  }

  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then((hit) => {
        if (hit) return hit;
        return fetch(request)
          .then((response) => {
            const copy = response.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put(request, copy));
            return response;
          })
          .catch(() => caches.match('index.html'));
      })
    );
  }
});
