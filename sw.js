/* Selena Direction : recoit les notifications et ouvre l'appli quand on touche une notification.
   Aucune donnee n'est gardee ici. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

/* Sans internet, l'appli s'ouvre quand même (dernière version gardée) : utile pour noter une
   dépense à la voix hors connexion. Seules les pages de l'appli sont gardées, jamais les données. */
const CACHE = "selena-pages-v1";
self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== self.location.origin) return;
  if (!(r.mode === "navigate" || /\.(js|png|webmanifest)$/.test(u.pathname))) return;
  e.respondWith(fetch(r).then((rep) => { if (rep.ok) { const c = rep.clone(); caches.open(CACHE).then((k) => k.put(r.mode === "navigate" ? u.pathname : r, c)); } return rep; })
    .catch(() => caches.match(r.mode === "navigate" ? u.pathname : r).then((x) => x || caches.match("./"))));
});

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
