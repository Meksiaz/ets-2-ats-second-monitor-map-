/*!
 * ETS2 / ATS Second Monitor Navigation: install button
 * Copyright (c) 2026 Meksiaz
 * All rights reserved (see LICENSE).
 */
let deferredPrompt = null;
const btn = document.getElementById("installBtn");
const hint = document.getElementById("installHint");

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
});

window.addEventListener("appinstalled", () => {
  hint.textContent = I18N.t("installed");
  deferredPrompt = null;
});

btn.addEventListener("click", async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    hint.textContent = outcome === "accepted" ? I18N.t("installing") : I18N.t("cancelled");
    deferredPrompt = null;
    return;
  }
  if (/iPhone|iPad|iPod/.test(navigator.userAgent)) {
    hint.textContent = I18N.t("ios");
  } else if (matchMedia("(display-mode: standalone)").matches) {
    hint.textContent = I18N.t("already");
  } else {
    hint.textContent = I18N.t("noprompt");
  }
});
