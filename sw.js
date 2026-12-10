/* Selena Direction : recoit les notifications et ouvre l'appli quand on touche une notification.
   Aucune donnee n'est gardee ici. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { titre: "Selena", corps: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.titre || "Selena", {
    body: d.corps || "", tag: d.tag || undefined, renotify: true,
    icon: "icone-192.png", badge: "icone-192.png", data: { url: "./" },
  }));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const tous = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of tous) { if ("focus" in c) { c.postMessage({ notifs: true }); return c.focus(); } }
    return self.clients.openWindow("./#notifs");
  })());
});
