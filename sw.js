// Kill-switch SW: clear old GitHub Pages caches and hand off cleanly to permanent URL
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => caches.delete(k)));
    await self.registration.unregister();
    const list = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of list) {
      try { c.navigate("https://xiaohongzu.pages.dev/"); } catch (e) {}
    }
  })());
});
