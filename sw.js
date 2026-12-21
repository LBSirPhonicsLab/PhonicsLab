// English Phonics Lab v6 — Network-First Service Worker (Zero Stale Cache!)
// Always fetches the latest HTML, CSS, JS, and JSON from Firebase Hosting.
// Falls back to cache ONLY when the user is offline.
const CACHE_NAME = 'phonics-lab-v6-network-first-v1';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Never intercept heavy documents or downloads
  if (url.pathname.match(/\.(pdf|doc|docx)$/i) || url.pathname.includes('phonics-notes.html')) {
    return;
  }

  // ALWAYS network-first with no-store for HTML, CSS, JS, JSON so updates appear immediately!
  const isCodeOrData =
    req.mode === 'navigate' ||
    req.headers.get('accept')?.includes('text/html') ||
    url.pathname.match(/\.(html|css|js|json)$/i) ||
    url.pathname.startsWith('/api/');

  if (isCodeOrData) {
    event.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((m) => m || caches.match('/index.html')))
    );
    return;
  }

  // Images/icons: fast stale-while-revalidate
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
