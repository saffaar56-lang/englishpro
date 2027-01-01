const CACHE_NAME = 'englishpro-v14';
const URLS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './flag-logo.png',
  './covers.js',
  './translations.js',
  './android-chrome-192x192.png',
  './android-chrome-512x512.png',
  './data/a1.json',
  './data/a2.json',
  './data/b1.json',
  './data/b2.json',
  './data/c1.json',
  './data/c2.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(URLS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).catch(() => cached))
  );
});
