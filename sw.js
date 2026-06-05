/* mochi service worker — minimal offline support.
   The app is self-contained in index.html, so the SW just needs to
   serve it from cache when offline. */
const CACHE = "mochi-v1";
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.add("./index.html").catch(() => null)));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => { caches.open(CACHE).then((c) => c.put(e.request, res.clone())).catch(() => {}); return res; })
      .catch(() => caches.match(e.request).then((hit) => hit || caches.match("./index.html")))
  );
});
