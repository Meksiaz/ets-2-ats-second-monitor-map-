/*!
 * ETS2 / ATS Second Monitor Navigation: language support (PL / EN)
 * Copyright (c) 2026 Meksiaz
 * All rights reserved (see LICENSE).
 *
 * Polish text lives in the HTML files. English text is in the EN table below.
 * The language is chosen from the saved choice, otherwise from the browser language.
 */
(function () {
  const EN = {
  "title": "ETS2 / ATS navigation on a second screen",
  "h1": "Navigation from Euro Truck Simulator 2 and American Truck Simulator on a second monitor",
  "lead": "Truck position, speed, limit, distance and time to destination. On a tablet, a phone or the second screen of your PC.",
  "installBtn": "Install the app",
  "openApp": "Open without installing",
  "s1h": "Step 1: download the telemetry server",
  "s1p": "The app gets data from the game through a free telemetry server. You install it once, and it works for both ETS2 and ATS. You need Windows (.NET Framework 4.5 is already included in Windows 10 and 11).",
  "s1btn": "Download the telemetry server (ZIP)",
  "s1hint": "The server is made by Funbit and licensed under GPL-3. Source: <a href=\"https://github.com/Funbit/ets2-telemetry-server\" target=\"_blank\" rel=\"noopener\">github.com/Funbit/ets2-telemetry-server</a>. If the button does not download the file, get the ZIP directly from that page (green Code button, then Download ZIP).",
  "s2h": "Step 2: install the server",
  "s2l1": "<strong>Extract the ZIP.</strong> Right-click the downloaded file and choose Extract All. Do not run files from inside the ZIP, extract it first.",
  "s2l2": "<strong>Open the <code>server</code> folder</strong> and run <code>Ets2Telemetry.exe</code>.",
  "s2l3": "<strong>If Windows shows a SmartScreen warning</strong>, click More info, then Run anyway. The warning appears for any little-known program.",
  "s2l4": "<strong>Click the Install button</strong> and accept the administrator prompt. You do this only once. The installer finds your game folder and copies the plugin <code>ets2-telemetry-server.dll</code> into it.",
  "s2l5": "<strong>Windows Firewall.</strong> The installer adds a rule for port 25555, open only to your local network, so it is not visible from the internet.",
  "s2l6": "<strong>Select your network interface</strong> (Wi-Fi or Ethernet, depending on how your PC connects to the network) and click OK.",
  "s2hint": "You can check the files on <a href=\"https://www.virustotal.com/\" target=\"_blank\" rel=\"noopener\">VirusTotal</a>.",
  "s3h": "Step 3: check that it works",
  "s3l1": "<strong>Leave the server running</strong> and start Euro Truck Simulator 2 or American Truck Simulator.",
  "s3l2": "<strong>Status in the server window:</strong> it should show <em>Connected to the simulator</em>. If you see <em>Simulator is running</em>, the plugin was not installed correctly (repeat step 2). If you see <em>Simulator is not running</em> while the game is open, your game version may be incompatible.",
  "s3l3": "<strong>Test in the browser:</strong> open <code>http://localhost:25555/api/ets2/telemetry</code>. If you see text containing <code>\"connected\": true</code>, data from the game is arriving.",
  "s4h": "Step 4: install the navigation app",
  "s4p": "Installing is optional. It lets the navigation open in its own window, without the browser bar, with an icon on your desktop or home screen. You can always click Open without installing instead.",
  "s4pch": "Windows PC (Chrome or Edge)",
  "s4pc1": "Click the yellow <strong>Install the app</strong> button at the top of this page.",
  "s4pc2": "Confirm with the <strong>Install</strong> button in the browser window.",
  "s4pc3": "The app opens in a separate window. You can find the icon in the Start menu and pin it to the taskbar.",
  "s4pc4": "If the button does nothing, look for the install icon in the address bar, or open the browser menu: Save and share (Chrome) or Apps (Edge), Install this site as an app.",
  "s4ffh": "Firefox and Opera GX",
  "s4ffp": "Firefox on desktop does not install sites as apps, and Opera GX may not offer it either. In that case click Open without installing, drag the window to the second monitor and press F11. The result is the same.",
  "s4andh": "Android phone or tablet (Chrome)",
  "s4a1": "Open this page in Chrome.",
  "s4a2": "Tap the <strong>Install the app</strong> button, or the ⋮ menu and Install app (sometimes called Add to Home screen).",
  "s4a3": "Confirm. The icon appears on your home screen.",
  "s4a4": "After launching, tap the ⚙ icon and enter the server address, for example <code>http://192.168.0.15:25555</code>. You can see the PC’s IP address in the server window.",
  "s4iosh": "iPhone or iPad (Safari)",
  "s4i1": "Open this page in Safari.",
  "s4i2": "Tap the Share icon (a square with an arrow).",
  "s4i3": "Choose Add to Home Screen and confirm with Add.",
  "s4orh": "A note about screen orientation",
  "s4orp": "The app is designed for landscape layout. Turn your phone or tablet sideways, and on a PC drag the window to the second monitor and press F11.",
  "s5h": "Step 5: start the navigation",
  "s5l1": "<strong>Start the server</strong> (<code>Ets2Telemetry.exe</code>) and the game.",
  "s5l2": "<strong>Open the app</strong> (from its icon or via Open without installing).",
  "s5l3": "<strong>Start driving in the game.</strong> Once the truck moves, you will see the arrow, speed, limit, distance and time (game time, real time and arrival time).",
  "ph": "Common problems",
  "p1": "<strong>The app shows no connection:</strong> check that the server is running and that the address in the settings (⚙) is correct.",
  "p2": "<strong>Nothing connects from a tablet:</strong> select the right network interface in the server, turn off client isolation (AP Isolation) on your router, and try temporarily disabling third-party firewalls.",
  "p3": "<strong>The page cannot reach the server from another device:</strong> this page uses https, and the browser may block connections to an http address on the local network. In that case open the server’s own panel on the tablet at <code>http://PC-IP:25555</code>.",
  "p4": "<strong>The install button does nothing:</strong> refresh the page with Ctrl+F5 and make sure the repository contains <code>sw.js</code>, <code>manifest.json</code> and the icons.",
  "p5": "<strong>Uninstalling the server:</strong> close the game and choose Server, Uninstall in the server menu.",
  "gh": "Good to know",
  "gp": "The tile map is optional because each map has its own calibration. Without it you will see the truck marker and the route trail. How to connect tiles is described in <code>config.js</code>.",
  "f1": "© 2026 Meksiaz. All rights reserved. <a href=\"https://github.com/Meksiaz/ets-2-ats-second-monitor-map-/blob/main/LICENSE\" target=\"_blank\" rel=\"noopener\">License information</a>.",
  "f2": "Unofficial project, not affiliated with SCS Software. Euro Truck Simulator 2 and American Truck Simulator are trademarks of SCS Software. Telemetry server: Funbit (a separate program under its own license).",
  "atitle": "ETS2 / ATS navigation",
  "limitTitle": "Speed limit",
  "dist": "Distance",
  "etaGame": "Game time",
  "etaReal": "Real time",
  "arrival": "Arrival",
  "copy": "© 2026 Meksiaz · <a href=\"index.html\">Project page</a> · All rights reserved",
  "gearLbl": "Settings",
  "setH": "Settings",
  "serverLbl": "Telemetry server address",
  "followLbl": "Map follows the truck",
  "cancel": "Cancel",
  "save": "Save"
};
  const DYN = {
  "pl": {
    "connecting": "Łączenie z serwerem telemetrii…",
    "nogame": "Serwer działa. Uruchom ETS2 lub ATS i wjedź na trasę.",
    "noserver": "Brak połączenia z serwerem telemetrii. Sprawdź, czy działa i czy adres w ustawieniach jest poprawny.",
    "lessmin": "< 1 min",
    "installed": "Zainstalowano. Znajdziesz aplikację w menu Start lub na ekranie głównym.",
    "installing": "Instaluję…",
    "cancelled": "Instalację anulowano. Możesz spróbować ponownie.",
    "ios": "iPhone/iPad: naciśnij Udostępnij, potem Do ekranu początkowego.",
    "already": "Aplikacja jest już zainstalowana.",
    "noprompt": "Przeglądarka nie oferuje teraz instalacji. W Chrome lub Edge użyj ikony instalacji w pasku adresu albo menu, Zainstaluj aplikację. Firefox nie instaluje stron, użyj Otwórz bez instalacji."
  },
  "en": {
    "connecting": "Connecting to the telemetry server…",
    "nogame": "The server is running. Start ETS2 or ATS and hit the road.",
    "noserver": "Cannot reach the telemetry server. Check that it is running and that the address in the settings is correct.",
    "lessmin": "< 1 min",
    "installed": "Installed. You will find the app in the Start menu or on your home screen.",
    "installing": "Installing…",
    "cancelled": "Installation cancelled. You can try again.",
    "ios": "iPhone/iPad: tap Share, then Add to Home Screen.",
    "already": "The app is already installed.",
    "noprompt": "Your browser is not offering installation right now. In Chrome or Edge use the install icon in the address bar or the menu, Install app. Firefox does not install sites, use Open without installing."
  }
};
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} }
  };
  function pick() {
    const saved = store.get("lang");
    if (saved === "pl" || saved === "en") return saved;
    return String(navigator.language || "en").toLowerCase().startsWith("pl") ? "pl" : "en";
  }
  let lang = pick();
  const ATTRS = ["title", "placeholder", "aria-label"];

  function t(key) {
    const d = DYN[lang] || DYN.pl;
    return d[key] !== undefined ? d[key] : key;
  }

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (el.__pl === undefined) el.__pl = el.innerHTML;
      const k = el.getAttribute("data-i18n");
      el.innerHTML = lang === "en" && EN[k] !== undefined ? EN[k] : el.__pl;
    });
    ATTRS.forEach((a) => {
      document.querySelectorAll("[data-i18n-" + a + "]").forEach((el) => {
        el.__attr = el.__attr || {};
        if (el.__attr[a] === undefined) el.__attr[a] = el.getAttribute(a);
        const k = el.getAttribute("data-i18n-" + a);
        el.setAttribute(a, lang === "en" && EN[k] !== undefined ? EN[k] : el.__attr[a]);
      });
    });
    document.querySelectorAll("[data-lang]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    window.dispatchEvent(new Event("langchange"));
  }

  function set(l) {
    lang = l === "en" ? "en" : "pl";
    store.set("lang", lang);
    apply();
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]");
    if (b) set(b.getAttribute("data-lang"));
  });

  window.I18N = { t: t, lang: () => lang, set: set };
  apply();
})();
