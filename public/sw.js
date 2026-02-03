self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("ritmo-shell-v1").then((cache) => cache.addAll(["/"]))
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
