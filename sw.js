// Immer zuerst die neuste Ausgabe holen, ohne Netz die zuletzt geladene zeigen. Daten von OneDrive laufen nicht hierüber.
const LAGER = 'haushalt';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const schluessel = u.origin + u.pathname;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(LAGER).then((c) => c.put(schluessel, k))); } return r; }).catch(async () => (await caches.match(schluessel)) || Response.error()));
});
