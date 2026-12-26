/**
 * =============================================================================
 * MONARCH OS & CRIMSON ARCADE — OFFLINE SERVICE WORKER (sw.js)
 * =============================================================================
 * Network-first with cache fallback so visitors always get your latest GitHub
 * Pages deploy when online, while still being able to open the portfolio, labs,
 * 3D Sanctuary, and Crimson Arcade offline.
 */
const CACHE_NAME = "monarch-pwa-v3";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./os.html",
  "./world.html",
  "./ai-lab.html",
  "./systems-lab.html",
  "./net-lab.html",
  "./ide.html",
  "./shader-lab.html",
  "./studio.html",
  "./games.html",
  "./style.css",
  "./script.js",
  "./concierge.js",
  "./manifest.json",
  "./avinaba_maity_cv.pdf"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_URLS.map((url) =>
            cache.add(new Request(url, { cache: "reload" }))
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // Skip external APIs (GitHub Pulse, CDN scripts) so live telemetry stays fresh
  if (url.origin !== self.location.origin || url.href.includes("api.github.com")) {
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then((cached) => {
          if (cached) return cached;
          if (req.mode === "navigate") return caches.match("./index.html");
          return new Response("", { status: 503, statusText: "Offline" });
        })
      )
  );
});
