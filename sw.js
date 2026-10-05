/**
 * SERVICE WORKER (WEB WORKER)
 * Dra. Norelkis Maribel Jaimes Farfán - Perfil Profesional
 * Caching & Fast Loading Subsystem
 */

const CACHE_NAME = "cv-nore-v1.1";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./norelkis-cv.html",
  "./styles.css",
  "./script.js",
  "./telemetry-worker.js",
  "./medical-emblem.svg",
  "./575834.jpeg",
  "./robots.txt",
  "./sitemap.xml"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((name) => {
            if (name !== CACHE_NAME) {
              return caches.delete(name);
            }
          })
        );
      })
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  // Stale-while-revalidate strategy for GET requests
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
