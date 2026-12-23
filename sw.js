// sw.js — Çevrimdışı (Offline) Android/PWA Önbelleği
const CACHE_NAME = 'pixel-climb-v3.3';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './css/style.css?v=3.3',
  './css/responsive.css?v=3.3',
  './js/config.js?v=3.3',
  './js/cosmetics.js?v=3.3',
  './js/storage.js?v=3.3',
  './js/audio.js?v=3.3',
  './js/icons.js?v=3.3',
  './js/particles.js?v=3.3',
  './js/shop.js?v=3.3',
  './js/collectibles.js?v=3.3',
  './js/platforms.js?v=3.3',
  './js/enemies.js?v=3.3',
  './js/player.js?v=3.3',
  './js/world.js?v=3.3',
  './js/game.js?v=3.3',
  './js/main.js?v=3.3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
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
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
