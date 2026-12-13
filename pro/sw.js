/* Navette Pro — Direction : permet l'installation sur l'écran d'accueil. Aucune donnée n'est gardée ici. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
