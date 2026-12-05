// Converti Tutto: funziona anche senza connessione dopo la prima visita
const CACHE = "converti-tutto-v1";
const FILE = ["./", "index.html", "manifest.webmanifest", "icona.svg", "icona-192.png", "icona-512.png",
  "vendor/mediabunny.min.mjs", "vendor/mp3-encoder.min.mjs", "vendor/fflate.mjs",
  "vendor/font/barlow-latin-400-normal.woff2", "vendor/font/barlow-latin-600-normal.woff2",
  "vendor/font/barlow-semi-condensed-latin-500-normal.woff2", "vendor/font/barlow-semi-condensed-latin-700-normal.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // prima la rete, poi la copia salvata (le librerie grandi si salvano la prima volta che servono)
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
});
