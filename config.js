/*!
 * ETS2 / ATS Second Monitor Navigation: configuration
 * Copyright (c) 2026 Meksiaz
 * Released under the MIT License (see LICENSE).
 */
// Ustawienia domyślne. Adres serwera i grę można zmienić też w aplikacji (ikona ustawień).
window.NAV_CONFIG = {
  server: "http://localhost:25555",
  pollMs: 200,
  trailMax: 3000,

  // Opcjonalna mapa kafelkowa. Zostaw tileUrl puste, aby widzieć tylko znacznik i ślad trasy.
  // Kafelki wymagają kalibracji: wzór mapy = (pozycja_w_grze * scale) + offset.
  // Wartości zależą od źródła kafelków i gry, więc sprawdź je w dokumentacji tego źródła.
  tileUrl: "",              // np. "https://twoj-host/tiles/{z}/{x}/{y}.png"
  tileAttribution: "",
  ets2: { scaleX: 1, scaleY: 1, offsetX: 0, offsetY: 0 },
  ats:  { scaleX: 1, scaleY: 1, offsetX: 0, offsetY: 0 }
};
