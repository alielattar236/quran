const SHELL_CACHE = 'qg-shell-v192f1';
const AUDIO_CACHE = 'qg-audio-v1';
const DOWNLOADS_CACHE = 'qg-surah-v1';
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
      .then((keys) => Promise.all(keys.filter((key) => key !== SHELL_CACHE && key !== AUDIO_CACHE && key !== DOWNLOADS_CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});


/* السورة المنزّلة تُخدَم من الكاش ومعه دعم Range، فيعمل التشغيل والتقديم بلا إنترنت. */
async function serveDownloaded(request) {
  const cache = await caches.open(DOWNLOADS_CACHE);
  const hit = await cache.match(request.url, { ignoreVary: true });
  if (!hit) return null;
  const total = Number(hit.headers.get('content-length') || 0);
  const base = { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes' };
  const range = request.headers.get('range');
  if (!range || !total || !hit.body) {
    return new Response(hit.body, { status: 200, headers: { ...base, 'Content-Length': String(total) } });
  }
  const match = /bytes=(\d*)-(\d*)/.exec(range);
  const start = match && match[1] ? Number(match[1]) : 0;
  let end = match && match[2] ? Number(match[2]) : total - 1;
  if (start >= total) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${total}` } });
  }
  end = Math.min(end, total - 1);
  const length = end - start + 1;
  const reader = hit.body.getReader();
  let skipped = 0;
  let emitted = 0;
  const stream = new ReadableStream({
    async pull(controller) {
      while (emitted < length) {
        const { done, value } = await reader.read();
        if (done) break;
        let chunk = value;
        if (skipped < start) {
          const need = start - skipped;
          if (chunk.byteLength <= need) { skipped += chunk.byteLength; continue; }
          chunk = chunk.subarray(need);
          skipped = start;
        }
        const room = length - emitted;
        if (chunk.byteLength > room) chunk = chunk.subarray(0, room);
        emitted += chunk.byteLength;
        controller.enqueue(chunk);
        return;
      }
      controller.close();
    },
    cancel() { reader.cancel().catch(() => {}); },
  });
  return new Response(stream, {
    status: 206,
    headers: { ...base, 'Content-Length': String(length), 'Content-Range': `bytes ${start}-${end}/${total}` },
  });
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (url.hostname.endsWith('mp3quran.net')) {
    event.respondWith(
      (async () => {
        /* المنزّل أولًا: يُقرأ من القرص، ويعمل أوفلاين. */
        const downloaded = await serveDownloaded(request).catch(() => null);
        if (downloaded) return downloaded;
        const cache = await caches.open(AUDIO_CACHE);
        const hit = await cache.match(request);
        if (hit) return hit;
        try {
          const response = await fetch(request);
          if (response.ok || response.status === 206) cache.put(request, response.clone());
          return response;
        } catch (error) {
          return hit || Response.error();
        }
      })()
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
