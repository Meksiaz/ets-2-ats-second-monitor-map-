/*!
 * ETS2 / ATS Second Monitor Navigation: service worker
 * Copyright (c) 2026 Meksiaz
 * Released under the MIT License (see LICENSE).
 */
const CACHE = "nav-v2";
const FILES = ["./", "index.html", "app.html", "app.js", "config.js", "style.css", "install.js", "manifest.json", "icon-192.png", "icon-512.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))));
self.addEventListener("activate", (e) => e.waitUntil(
  caches.keys().then((k) => Promise.all(k.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // telemetria i biblioteki: bez cache
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
