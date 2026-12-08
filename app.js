/*!
 * ETS2 / ATS Second Monitor Navigation
 * Copyright (c) 2026 Meksiaz
 * All rights reserved (see LICENSE).
 */
const CFG = window.NAV_CONFIG;
const store = {
  get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch {} }
};
let server = store.get("server", CFG.server).replace(/\/$/, "");
let follow = store.get("follow", "1") === "1";

const map = L.map("map", { crs: L.CRS.Simple, minZoom: -4, maxZoom: 4, zoomControl: false, attributionControl: !!CFG.tileAttribution });
map.setView([0, 0], 1);

if (CFG.tileUrl) {
  L.tileLayer(CFG.tileUrl, { attribution: CFG.tileAttribution, noWrap: true }).addTo(map);
}

const truckIcon = L.divIcon({
  className: "truck-icon",
  html: '<svg viewBox="0 0 24 24" width="28" height="28"><path d="M12 2 L20 21 L12 17 L4 21 Z" fill="#f2c230" stroke="#1c2530" stroke-width="1.5"/></svg>',
  iconSize: [28, 28], iconAnchor: [14, 14]
});
const marker = L.marker([0, 0], { icon: truckIcon, keyboard: false }).addTo(map);
const trail = L.polyline([], { color: "#f2c230", weight: 3, opacity: 0.8 }).addTo(map);

const $ = (id) => document.getElementById(id);
let first = true, last = null;

function toMap(x, z, game) {
  const c = game === "ATS" ? CFG.ats : CFG.ets2;
  return [-(z * c.scaleY + c.offsetY), x * c.scaleX + c.offsetX];
}

let statusKey = "connecting";
function setStatus(key) {
  statusKey = key;
  $("status").textContent = key ? I18N.t(key) : "";
  $("status").hidden = !key;
}
window.addEventListener("langchange", () => setStatus(statusKey));

// Czas z nawigacji gry przychodzi jako data, w której godziny i minuty oznaczają czas w grze.
function gameMinutes(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return null;
  return (d.getUTCDate() - 1) * 1440 + d.getUTCHours() * 60 + d.getUTCMinutes();
}

function fmtMin(total) {
  const m = Math.round(total);
  const h = Math.floor(m / 60);
  return h ? `${h} h ${String(m % 60).padStart(2, "0")} min` : `${m} min`;
}

function fmtClock(date) {
  return date.toLocaleTimeString(I18N.lang() === "pl" ? "pl-PL" : "en-GB", { hour: "2-digit", minute: "2-digit" });
}

function showTimes(d, hasRoute) {
  const gm = hasRoute ? gameMinutes(d.navigation.estimatedTime) : null;
  if (gm === null || gm <= 0) {
    $("etaGame").textContent = $("etaReal").textContent = $("arrival").textContent = "–";
    return;
  }
  const scale = d.game.timeScale > 0 ? d.game.timeScale : 1;
  const realMin = gm / scale;
  $("etaGame").textContent = fmtMin(gm);
  $("etaReal").textContent = realMin < 1 ? I18N.t("lessmin") : fmtMin(realMin);
  $("arrival").textContent = fmtClock(new Date(Date.now() + realMin * 60000));
}

async function tick() {
  try {
    const res = await fetch(`${server}/api/ets2/telemetry`, { cache: "no-store" });
    const d = await res.json();
    if (!d.game || !d.game.connected) { setStatus("nogame"); return; }
    setStatus("");
    const p = d.truck.placement;
    const pos = toMap(p.x, p.z, d.game.gameName);
    marker.setLatLng(pos);
    const svg = marker.getElement().querySelector("svg");
    if (svg) svg.style.transform = `rotate(${-p.heading * 360}deg)`;

    if (!last || Math.hypot(pos[0] - last[0], pos[1] - last[1]) > 5) {
      trail.addLatLng(pos); last = pos;
      if (trail.getLatLngs().length > CFG.trailMax) trail.getLatLngs().shift();
    }
    if (first) { map.setView(pos, 1); first = false; }
    else if (follow) map.panTo(pos, { animate: false });

    const speed = Math.max(0, Math.round(d.truck.speed));
    const limit = Math.round(d.navigation.speedLimit);
    $("speed").textContent = speed;
    $("limit").textContent = limit > 0 ? limit : "–";
    $("limitBox").classList.toggle("over", limit > 0 && speed > limit + 2);

    const km = d.navigation.estimatedDistance / 1000;
    $("dist").textContent = km > 0 ? `${km.toFixed(km < 10 ? 1 : 0)} km` : "–";
    showTimes(d, km > 0);
  } catch {
    setStatus("noserver");
  }
}
setStatus("connecting");
setInterval(tick, CFG.pollMs);
tick();

const dlg = $("settings");
$("gear").addEventListener("click", () => {
  $("serverInput").value = server; $("followInput").checked = follow; dlg.showModal();
});
$("saveBtn").addEventListener("click", () => {
  server = ($("serverInput").value.trim() || CFG.server).replace(/\/$/, "");
  follow = $("followInput").checked;
  store.set("server", server); store.set("follow", follow ? "1" : "0");
});

const adminComingSoon = $("adminComingSoon");
$("adminBtn").addEventListener("click", () => {
  if (typeof adminComingSoon.showModal === "function") adminComingSoon.showModal();
  else adminComingSoon.setAttribute("open", "");
});

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

