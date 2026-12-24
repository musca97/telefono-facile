// Prima si prova la rete (così arrivano le correzioni), senza internet si usa la copia salvata.
const NOME = "telefono-facile-2";
const FILE = ["./", "index.html", "styles.css", "lezioni.js", "simulazioni.js", "app.js", "disegni.js", "manifest.webmanifest", "icona.svg"];
self.addEventListener("install", e => e.waitUntil(caches.open(NOME).then(c => c.addAll(FILE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(NOME).then(x => x.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
