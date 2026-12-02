const CACHE = "nav-v1";
const FILES = ["./", "index.html", "app.html", "app.js", "config.js", "style.css", "install.js", "manifest.json"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))));
self.addEventListener("activate", (e) => e.waitUntil(
  caches.keys().then((k) => Promise.all(k.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // telemetria i biblioteki: bez cache
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
