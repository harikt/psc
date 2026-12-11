// Retired: the website no longer works offline. Removes the old offline caches and this worker.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys()) if (k.startsWith("psc-")) await caches.delete(k);
      await self.registration.unregister();
    })(),
  );
});
