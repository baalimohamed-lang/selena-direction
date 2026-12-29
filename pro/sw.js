/* Uzel Caisse, appli du gérant : installation sur l'écran d'accueil, notifications, et ouverture sans Internet.
   Seules les pages de l'appli sont gardées ici, jamais les chiffres. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
const CACHE = "uzel-pages-v1";
self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== self.location.origin) return;
  if (!(r.mode === "navigate" || /\.(js|png|webmanifest)$/.test(u.pathname))) return;
  const cle = r.mode === "navigate" ? u.pathname : u.pathname + (/\.js$/.test(u.pathname) ? "" : u.search);
  e.respondWith(fetch(r).then((rep) => { if (rep.ok) { const c = rep.clone(); caches.open(CACHE).then((k) => k.put(cle, c)); } return rep; })
    .catch(() => caches.match(cle).then((x) => x || caches.match(self.registration.scope.replace(self.location.origin, "")))));
});
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { titre: "Uzel Caisse", corps: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.titre || "Uzel Caisse", { body: d.corps || "", tag: d.tag || undefined, renotify: !!d.tag, icon: "icone-192.png", badge: "icone-192.png" }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const tous = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of tous) { if ("focus" in c) return c.focus(); }
    return self.clients.openWindow("./");
  })());
});
