const CACHE_NAME = "clef-offline-v1";
const APP_FILES = ["/", "/index.html", "/manifest.webmanifest", "/songs.json"];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_FILES);

    const response = await cache.match("/songs.json");
    const catalog = response ? await response.json() : { songs: [] };
    const audioFiles = (catalog.songs || []).map((song) => song.src).filter(Boolean);
    for (const file of audioFiles) {
      try {
        await cache.add(file);
      } catch {
        // Keep the app shell installable even if an individual audio file fails.
      }
    }

    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith("clef-offline-") && key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) (await caches.open(CACHE_NAME)).put("/", response.clone());
        return response;
      } catch {
        return (await caches.match(request)) || (await caches.match("/index.html")) || new Response("Clef is offline. Open it once while connected to cache the app.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      return await fetch(request);
    } catch {
      return Response.error();
    }
  })());
});
