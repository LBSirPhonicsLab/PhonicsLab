const CACHE_NAME = 'phonics-lab-v6-shell-v12';
const SHELL_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/css/tokens.css',
  '/css/legacy-style.css',
  '/css/redesign-v6.css',
  '/css/modern-components.css',
  '/css/modern-labs.css',
  '/css/modern-modals.css',
  '/css/modern-pages.css',
  '/css/modern-ux.css',
  '/js/config/ui-config.js',
  '/js/core/ui-v6.js',
  '/js/core/nav-ux.js',
  '/js/core/pwa.js',
  '/js/app.js',
  '/data/phonics-assessment-data.js',
  '/data/elti-content-data.js',
  '/assets/icons/icon-192.png',
  '/assets/icons/icon-512.png',
  '/assets/phonetics_art.jpg',
  '/assets/lbsir.jpg'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(SHELL_ASSETS.map((url) => cache.add(url)))
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Skip caching huge docs/PDFs so storage stays light
  if (url.pathname.match(/\.(pdf|doc|docx)$/i) || url.pathname.includes('phonics-notes.html')) {
    return;
  }

  // Network-first for HTML & API JSON
  if (req.headers.get('accept')?.includes('text/html') || url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(req)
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

  // Cache-first for CSS, JS, images
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
