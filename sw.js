/* Bangladesh Top 1 — cache system (Boss approved 2026-12-26)
   Static design/images cached so repeat visits open fast.
   data.js (matches/news/social/live) is NEVER cached — always fresh. */
const CACHE = "bt1-static-v2";
const PRECACHE = ["common.css?v=gfx1", "common.js?v=gfx1", "assets.js"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(PRECACHE))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // external (YouTube, fonts CDN, voice room) untouched

  const path = url.pathname;
  // NEVER cache live data / admin / analytics — always network, always fresh
  if (/(^|\/)(data\.js|app-version\.json|boss-analytics\.js|admin\.html|analytics\.html)$/.test(path)) {
    e.respondWith(fetch(req));
    return;
  }

  // Pages: network-first (fresh content), cache only as offline fallback
  if (req.mode === "navigate" || path.endsWith(".html") || path.endsWith("/")) {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Static design/images/scripts: cache-first, refresh in background (stale-while-revalidate)
  if (/\.(css|js|png|jpe?g|webp|gif|svg|ico|woff2?|ttf)$/i.test(path)) {
    e.respondWith(
      caches.match(req).then((cached) => {
        const network = fetch(req)
          .then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
            }
            return res;
          })
          .catch(() => cached);
        return cached || network;
      })
    );
    return;
  }
  // anything else: normal network
});
