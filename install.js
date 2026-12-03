/*!
 * ETS2 / ATS Second Monitor Navigation: install button
 * Copyright (c) 2026 Meksiaz
 * Released under the MIT License (see LICENSE).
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
  hint.textContent = "Zainstalowano. Znajdziesz aplikację w menu Start lub na ekranie głównym.";
  deferredPrompt = null;
});

btn.addEventListener("click", async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    hint.textContent = outcome === "accepted" ? "Instaluję…" : "Instalację anulowano. Możesz spróbować ponownie.";
    deferredPrompt = null;
    return;
  }
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/.test(ua)) {
    hint.textContent = "iPhone/iPad: naciśnij Udostępnij, potem Do ekranu początkowego.";
  } else if (matchMedia("(display-mode: standalone)").matches) {
    hint.textContent = "Aplikacja jest już zainstalowana.";
  } else {
    hint.textContent = "Przeglądarka nie oferuje teraz instalacji. W Chrome lub Edge użyj ikony instalacji w pasku adresu albo menu, Zainstaluj aplikację. Firefox nie instaluje stron, użyj Otwórz bez instalacji.";
  }
});
