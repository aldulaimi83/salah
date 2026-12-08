// Salah YouOOO service worker: works offline; pages always ask the server for the newest version first.
const CACHE = "salah-v1";
const CORE = [
  "/athan.html", "/athan.css?v=1", "/athan.js?v=1", "/praytimes.js?v=1", "/manifest.webmanifest",
  "/icons/icon-192.png", "/icons/icon-512.png", "/icons/apple-touch-icon.png",
  "/index.html", "/styles.css", "/script.js", "/illustrations.js"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: "reload" })))).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;           // location/geocoding APIs, fonts, analytics
  if (url.pathname.startsWith("/audio/")) return;            // let the browser stream athan audio (range requests)
  if (req.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname === "/" || url.pathname.endsWith(".webmanifest")) {
    e.respondWith(
      fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match("/athan.html")))
    );
    return;
  }
  e.respondWith(caches.match(req).then((hit) => {
    const net = fetch(req).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; });
    return hit || net;
  }));
});
// tapping a prayer notification opens the app
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    const w = list.find((c) => c.url.includes("/athan.html"));
    return w ? w.focus() : self.clients.openWindow("/athan.html");
  }));
});
