/*
 * ETS2 / ATS Second Monitor Navigation: service worker
 * Copyright (c) 2026 Meksiaz
 * Released under the MIT License (see LICENSE).
 */
const CACHE = "nav-v3-admin";
const FILES = ["./", "index.html", "app.html", "app.js", "admin.js", "config.js", "style.css", "install.js", "manifest.json", "icon-192.png", "icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(FILES))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(
        names.filter((name) => name !== CACHE).map((name) => caches.delete(name))
      )
    )
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;

  // Admin authentication endpoints must always be network-only.
  if (url.pathname.startsWith("/api/admin/")) {
    event.respondWith(fetch(event.request));
    return;
  }

  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
