const CACHE = "uc-pointage-v2";
const SHELL = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-256.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

// Supabase : toujours réseau (jamais de cache de données). Le reste (app shell) : cache d'abord.
self.addEventListener("fetch", event => {
  const url = event.request.url;
  if (url.includes("supabase.co")) return; // laisser passer, pas de cache
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
