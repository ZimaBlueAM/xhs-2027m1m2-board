// Kill-switch SW v2: clear old GitHub caches, unregister, and reload same URL so index.html migrates localStorage -> xiaohongzu.pages.dev
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => caches.delete(k)));
    await self.registration.unregister();
    const list = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of list) {
      try { c.navigate(c.url); } catch (e) {}
    }
  })());
});
