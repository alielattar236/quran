const SHELL_CACHE = 'qg-shell-v130';
const AUDIO_CACHE = 'qg-audio-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-180.png', 'favicon.ico', 'wordmark-gold.png', 'wordmark-wine.png', 'welcome-ar-v4.mp3'];
self.addEventListener('install', (event) => {
  /* Only the tiny shell is precached. main.js is 550 KB compressed and the fonts are another
     580 KB: downloading them a second time here stalled the first visit and made every deploy
     feel like the site had hung. The runtime handler below caches them after the app asks for
     them, so offline still works after one normal load. */
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then((cache) => Promise.allSettled(SHELL.map((url) => cache.add(url))))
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

  /* صوت القصص يُجلب عند الطلب فقط: لا يُحفظ في عامل الخدمة، فالمكتبة كلها تقارب ٢٠٠ م. */
  if (url.origin === self.location.origin && url.pathname.includes('/qisas-audio/')) return;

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
            /* Never keep a failed response: a cached 404 for an engine asset outlived its fix. */
            if (response.ok) {
              const copy = response.clone();
              caches.open(SHELL_CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => caches.match('index.html'));
      })
    );
  }
});
