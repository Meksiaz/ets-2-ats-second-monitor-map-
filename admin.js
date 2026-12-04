/*
 * Global administrator sign-in and client-side diagnostics.
 * Authentication is verified by Cloudflare Pages Functions; credentials
 * and the session signing key are never stored in frontend files.
 */
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const loginDialog = $("adminLoginDialog");
  const panel = $("adminPanel");
  const loginForm = $("adminLoginForm");
  const loginHint = $("adminLoginHint");
  const adminLog = [];
  let telemetryResult = "Nie sprawdzono";

  function addLog(level, message, details = "") {
    const line = `[${new Date().toLocaleTimeString("pl-PL")}] ${level}: ${message}${details ? ` — ${details}` : ""}`;
    adminLog.unshift(line);
    if (adminLog.length > 100) adminLog.length = 100;
    const output = $("adminLog");
    if (output) output.textContent = adminLog.join("\n");
  }

  async function api(path, options = {}) {
    const response = await fetch(path, {
      ...options,
      credentials: "same-origin",
      cache: "no-store",
      headers: {
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...(options.headers || {})
      }
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(data.error || `Żądanie nie powiodło się (${response.status})`);
      error.status = response.status;
      throw error;
    }
    return data;
  }

  function showLogin() {
    loginHint.textContent = "Użyj danych skonfigurowanych w Cloudflare Pages.";
    $("adminPassword").value = "";
    if (typeof loginDialog.showModal === "function") loginDialog.showModal();
    else loginDialog.setAttribute("open", "");
  }

  function hideLogin() {
    if (typeof loginDialog.close === "function") loginDialog.close();
    else loginDialog.removeAttribute("open");
  }

  function showPanel() {
    panel.hidden = false;
    refreshDiagnostics();
    addLog("INFO", "Panel administratora otwarty");
  }

  function hidePanel() { panel.hidden = true; }

  async function beginAdminLogin() {
    try {
      const session = await api("/api/admin/session");
      if (session.authenticated) showPanel();
      else showLogin();
    } catch (error) {
      loginHint.textContent = "Nie można połączyć z logowaniem Cloudflare. Otwórz aplikację z wdrożonej strony HTTPS.";
      showLogin();
      addLog("ERROR", "Sprawdzenie sesji nie powiodło się", error.message);
    }
  }

  async function submitLogin(event) {
    event.preventDefault();
    const submit = $("adminLoginSubmit");
    submit.disabled = true;
    loginHint.textContent = "Logowanie…";

    try {
      await api("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({
          username: $("adminLogin").value.trim(),
          password: $("adminPassword").value
        })
      });
      hideLogin();
      loginForm.reset();
      showPanel();
      addLog("INFO", "Logowanie administratora udane");
    } catch (error) {
      loginHint.textContent = error.status === 401
        ? "Nieprawidłowy login lub hasło."
        : (error.message || "Logowanie nie powiodło się.");
      addLog("WARN", "Logowanie nieudane", error.message);
    } finally {
      submit.disabled = false;
    }
  }

  async function logout() {
    try {
      await api("/api/admin/logout", { method: "POST" });
    } catch (error) {
      addLog("WARN", "Wylogowanie serwera nie powiodło się", error.message);
    }
    hidePanel();
    addLog("INFO", "Wylogowano administratora");
  }

  function currentDiagnostics() {
    const telemetry = window.NavApp?.getDiagnostics?.() || null;
    const tileImages = Array.from(document.querySelectorAll(".leaflet-tile"));
    const failedTiles = tileImages.filter((image) => image.complete && image.naturalWidth === 0).length;
    const loadedTiles = tileImages.filter((image) => image.complete && image.naturalWidth > 0).length;

    return {
      capturedAt: new Date().toISOString(),
      page: location.href,
      protocol: location.protocol,
      userAgent: navigator.userAgent,
      telemetryStatus: telemetryResult,
      telemetry,
      map: {
        zoom: window.NavApp?.map?.getZoom?.() ?? null,
        center: window.NavApp?.map?.getCenter?.() ?? null,
        tileUrlConfigured: !!window.NAV_CONFIG?.tileUrl,
        tileImages: tileImages.length,
        loadedTiles,
        failedTiles
      },
      display: {
        speed: $("speed")?.textContent || "—",
        distance: $("dist")?.textContent || "—"
      },
      log: [...adminLog]
    };
  }

  function refreshDiagnostics() {
    const report = currentDiagnostics();
    const p = report.telemetry?.position;
    $("adminPosition").textContent = p
      ? `${p.game || "Gra"}: x=${Number(p.x).toFixed(2)}, z=${Number(p.z).toFixed(2)}`
      : "Brak danych telemetrycznych";
    $("adminZoom").textContent = report.map.zoom ?? "—";
    $("adminTileStatus").textContent = report.map.tileUrlConfigured
      ? `${report.map.loadedTiles} wczytanych, ${report.map.failedTiles} błędów`
      : "Mapa kafelkowa nie jest skonfigurowana";
    $("adminTelemetryStatus").textContent = telemetryResult;
  }

  async function checkTelemetry() {
    const configuredServer = (localStorage.getItem("server") || window.NAV_CONFIG?.server || "").replace(/\/$/, "");
    $("adminTelemetryStatus").textContent = "Sprawdzanie…";
    try {
      const response = await fetch(`${configuredServer}/api/ets2/telemetry`, { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      telemetryResult = data.game?.connected ? "Serwer i gra połączone" : "Serwer działa, gra niepodłączona";
      addLog("INFO", "Test telemetrii", telemetryResult);
    } catch (error) {
      telemetryResult = `Błąd połączenia: ${error.message}`;
      addLog("ERROR", "Test telemetrii nie powiódł się", error.message);
    }
    refreshDiagnostics();
  }

  function checkTiles() {
    const images = Array.from(document.querySelectorAll(".leaflet-tile"));
    const failed = images.filter((image) => image.complete && image.naturalWidth === 0);
    const loaded = images.filter((image) => image.complete && image.naturalWidth > 0);
    const configured = !!window.NAV_CONFIG?.tileUrl;

    if (!configured) {
      addLog("INFO", "Test kafelków", "Brak tileUrl w config.js");
    } else {
      addLog("INFO", "Test kafelków", `${loaded.length} wczytanych, ${failed.length} błędów, ${images.length} widocznych kafelków`);
      failed.slice(0, 5).forEach((image) => addLog("ERROR", "Nie wczytano kafelka", image.currentSrc || image.src));
    }
    refreshDiagnostics();
  }

  function downloadDiagnostics() {
    const blob = new Blob([JSON.stringify(currentDiagnostics(), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ets2-ats-diagnostics.json";
    link.click();
    URL.revokeObjectURL(url);
    addLog("INFO", "Pobrano raport diagnostyczny");
  }

  $("openAdminBtn")?.addEventListener("click", beginAdminLogin);
  $("closeAdminLogin")?.addEventListener("click", hideLogin);
  $("closeAdminPanel")?.addEventListener("click", hidePanel);
  loginForm?.addEventListener("submit", submitLogin);
  $("logoutAdminBtn")?.addEventListener("click", logout);
  $("checkTelemetryBtn")?.addEventListener("click", checkTelemetry);
  $("checkTilesBtn")?.addEventListener("click", checkTiles);
  $("refreshDiagnosticsBtn")?.addEventListener("click", refreshDiagnostics);
  $("downloadDiagnosticsBtn")?.addEventListener("click", downloadDiagnostics);
  $("clearAdminLogBtn")?.addEventListener("click", () => {
    adminLog.length = 0;
    $("adminLog").textContent = "";
  });

  window.addEventListener("error", (event) => addLog("ERROR", event.message || "Błąd JavaScript", event.filename ? `${event.filename}:${event.lineno}` : ""));
  window.addEventListener("unhandledrejection", (event) => addLog("ERROR", "Nieobsłużona obietnica", event.reason?.message || String(event.reason)));

  const oldWarn = console.warn.bind(console);
  const oldError = console.error.bind(console);
  console.warn = (...args) => { oldWarn(...args); addLog("WARN", args.map(String).join(" ")); };
  console.error = (...args) => { oldError(...args); addLog("ERROR", args.map(String).join(" ")); };

  window.addEventListener("beforeunload", () => {
    console.warn = oldWarn;
    console.error = oldError;
  });
})();
