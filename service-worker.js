const CACHE_NAME = "feeding-routine-v19";
const APP_SHELL = [
  "./",
  "./index.html",
  "./app.bundle.js?v=12",
  "./manifest.webmanifest",
  "./icon-180.png?v=4",
  "./icon-192.png?v=4",
  "./icon-512.png?v=4",
  "./icon-maskable-512.png?v=1",
  "./zoo-feeding-artwork.png"
];
const APP_SHELL_URLS = new Set(APP_SHELL.map(path => new URL(path, self.registration.scope).href));

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key.startsWith("feeding-routine-") && key !== CACHE_NAME)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(async () => {
        const cachedPage = await caches.match("./index.html");
        if (!cachedPage) throw new Error("The offline app page is not cached");
        return cachedPage;
      })
    );
    return;
  }

  if (!APP_SHELL_URLS.has(request.url)) return;
  event.respondWith(
    fetch(request).then(response => {
      if (!response.ok) return response;
      return caches.open(CACHE_NAME)
        .then(cache => cache.put(request, response.clone()))
        .catch(error => console.error("Could not cache an app asset:", error))
        .then(() => response);
    }).catch(async () => {
      const cachedAsset = await caches.match(request);
      if (!cachedAsset) throw new Error(`The offline app asset is not cached: ${request.url}`);
      return cachedAsset;
    })
  );
});
