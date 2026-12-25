/**
 * =============================================================================
 * MONARCH OS & CRIMSON ARCADE — OFFLINE SERVICE WORKER (sw.js)
 * =============================================================================
 * Network-first with cache fallback so visitors always get your latest GitHub
 * Pages deploy when online, while still being able to open the portfolio and
 * play the Crimson Arcade offline.
 */
const CACHE_NAME = "monarch-pwa-v2";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./os.html",
  "./ai-lab.html",
  "./systems-lab.html",
  "./studio.html",
  "./games.html",
  "./concierge.js",
  "./manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  // Skip external GitHub API calls so live telemetry stays fresh
  if (req.url.includes("api.github.com")) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match("./index.html")))
  );
});
