# ETS2 / ATS Second Monitor Navigation

A free web app that turns a second monitor, tablet or phone into a live navigation screen for **Euro Truck Simulator 2** and **American Truck Simulator**. It shows your truck's position, speed, speed limit, remaining distance and the estimated time to your destination, both in game time and in real time.

**Live site:** https://meksiaz.github.io/ets-2-ats-second-monitor-map-/
**App:** https://meksiaz.github.io/ets-2-ats-second-monitor-map-/app.html

---

## Table of contents

1. [Features](#features)
2. [How it works](#how-it-works)
3. [Requirements](#requirements)
4. [Quick start](#quick-start)
5. [Installing the telemetry server](#installing-the-telemetry-server)
6. [Installing the app (PWA)](#installing-the-app-pwa)
7. [Using the app](#using-the-app)
8. [Real-time ETA explained](#real-time-eta-explained)
9. [Settings](#settings)
10. [Map tiles (optional)](#map-tiles-optional)
11. [Publishing your own copy on GitHub Pages](#publishing-your-own-copy-on-github-pages)
12. [Hosting the telemetry server ZIP in Releases](#hosting-the-telemetry-server-zip-in-releases)
13. [Project structure](#project-structure)
14. [Troubleshooting](#troubleshooting)
15. [Known limitations](#known-limitations)
16. [Credits and license](#credits-and-license)

---

## Features

- Works with **both ETS2 and ATS** (the game is detected automatically).
- Live truck marker with heading arrow and a **trail of your route**.
- **Speed** and **speed limit** display. The limit sign turns red when you go over it.
- **Distance to destination.**
- **Three time readouts:**
  - *Game time*: the estimate shown by the in-game navigation.
  - *Real time*: how many real minutes of driving are left.
  - *Arrival*: the real clock time at which you will arrive.
- Follow-truck mode for the map (can be switched off).
- Adjustable server address, so a tablet or phone can connect to your PC.
- **Installable as an app (PWA)** with a one-click install button on the landing page, in Chrome, Edge and Android Chrome. iPhone and iPad use Safari's Add to Home Screen.
- Landing page with a step-by-step guide covering the telemetry server, the app install and troubleshooting.
- Optional tile map support through `config.js`.
- No build step, no dependencies to install: plain HTML, CSS and JavaScript (Leaflet is loaded from a CDN).

## How it works

```
+-------------------+      plugin       +------------------------+     HTTP/JSON      +------------------+
|  ETS2 / ATS game  | ----------------> |  Telemetry server      | -----------------> |  This web app    |
|                   |                   |  (Ets2Telemetry.exe)   |  localhost:25555   |  (second screen) |
+-------------------+                   +------------------------+                    +------------------+
```

1. The game exposes telemetry through the official SCS telemetry plugin.
2. The free **ETS2 Telemetry Web Server** by Funbit reads it and publishes JSON at `http://localhost:25555/api/ets2/telemetry`.
3. This app polls that endpoint about five times per second and updates the marker, trail and panel.

## Requirements

- **Windows** with .NET Framework 4.5 (already included in Windows 10 and 11).
- Euro Truck Simulator 2 and/or American Truck Simulator (Steam or standalone).
- A modern browser: Chrome, Edge, Firefox, Opera, or Safari on iOS.
- For a tablet or phone: the same Wi-Fi network as the PC.

## Quick start

1. Download and install the telemetry server (see the next section).
2. Start the server, then start the game.
3. Open the app on your second monitor, press **F11** for full screen, and start driving.

## Installing the telemetry server

The server needs to be installed only once.

1. **Download** the server ZIP from the *Releases* section of this repository, or from the original project at https://github.com/Funbit/ets2-telemetry-server (green **Code** button, then **Download ZIP**).
2. **Extract** the ZIP (right click, Extract All). Do not run files from inside the ZIP.
3. Open the `server` folder and run **`Ets2Telemetry.exe`**.
4. If Windows SmartScreen warns you, click **More info**, then **Run anyway**.
5. Click **Install** and accept the administrator prompt. The installer:
   - finds your game folder and copies the plugin `ets2-telemetry-server.dll` there,
   - creates a firewall rule for port `25555`, open only to your local network,
   - creates an HTTP URL permission for that port,
   - stores its settings in `\Users\<name>\AppData\Local\Ets2 Telemetry Server`.
6. Select your network interface (Wi-Fi or Ethernet) and click **OK**.
7. Start the game. The server window should show **Connected to the simulator**.

To verify, open `http://localhost:25555/api/ets2/telemetry` in a browser. You should see JSON containing `"connected": true`.

To remove the server: close the game, then use **Server, Uninstall** in the server window.

## Installing the app (PWA)

Installing is optional. It gives you a standalone window without the browser bar and an icon on your desktop or home screen.

| Device | How to install |
|---|---|
| **Windows (Chrome / Edge)** | Click **Install app** on the landing page, or use the install icon in the address bar. |
| **Opera GX** | Installing sites as apps may not be offered. Use **Open without installing** and press F11. |
| **Android (Chrome)** | Click **Install app**, or menu (three dots), then Install app / Add to Home screen. |
| **iPhone / iPad (Safari)** | Share, then Add to Home Screen. |

The app is designed for landscape orientation.

## Using the app

- **Same PC, second monitor:** open the app, drag the window to the second screen and press **F11**.
- **Tablet or phone:** connect to the same Wi-Fi, tap the gear icon, and enter the PC address, for example `http://192.168.0.15:25555`. The PC IP address is shown in the telemetry server window.
- The status bar at the bottom tells you if the server is unreachable or the game is not running.

### What the panel shows

| Field | Meaning |
|---|---|
| Speed | Current truck speed in km/h |
| Speed limit sign | Current limit; turns red when exceeded |
| Distance | Remaining distance to destination |
| Game time | Remaining time as shown by the in-game navigation |
| Real time | Remaining time in real minutes |
| Arrival | Expected real clock time of arrival |

## Real-time ETA explained

In-game time runs faster than real time (typically **19x** in ETS2, set by the game's time scale). The in-game navigation shows its estimate in game time, so a trip that shows 3 hours takes only about 10 real minutes.

The app reads `game.timeScale` and `navigation.estimatedTime` from the telemetry and calculates:

```
real minutes = game minutes / timeScale
arrival      = current clock time + real minutes
```

Notes:

- The estimate assumes driving as planned by the in-game navigation. Stops, slow driving and traffic make the real trip longer, and the values update continuously.
- The arrival time uses the clock of the device the app is open on.
- This calculation is based on the documented telemetry fields. Compare the result with a short test drive on your setup, and if the real time looks off by a factor equal to the time scale, adjust `showTimes()` in `app.js`.

## Settings

Tap the gear icon in the app:

- **Telemetry server address:** default `http://localhost:25555`. Change it for tablets and phones.
- **Map follows the truck:** turn off to pan and zoom freely.

Settings are stored in your browser (localStorage) on that device.

## Map tiles (optional)

By default the app draws the truck marker and the route trail on a plain background. Every ETS2/ATS map has its own coordinate calibration, so a tile layer has to be configured by you. Edit `config.js`:

```javascript
window.NAV_CONFIG = {
  server: "http://localhost:25555",
  pollMs: 200,
  trailMax: 3000,

  tileUrl: "",            // e.g. "https://your-host/tiles/{z}/{x}/{y}.png"
  tileAttribution: "",
  ets2: { scaleX: 1, scaleY: 1, offsetX: 0, offsetY: 0 },
  ats:  { scaleX: 1, scaleY: 1, offsetX: 0, offsetY: 0 }
};
```

Game coordinates are converted with `mapX = x * scaleX + offsetX` and `mapY = -(z * scaleY + offsetY)`. The right values depend on your tile source, so check its documentation, and respect the tile provider's terms of use.

## Publishing your own copy on GitHub Pages

1. Create a repository and upload all project files to the **root** folder.
2. Open **Settings, Pages**.
3. Under **Source** choose **Deploy from a branch**, branch `main`, folder **/ (root)**, then **Save**.
4. After one or two minutes the site is live at `https://<your-login>.github.io/<repository-name>/`.
5. Hard refresh with **Ctrl+F5** if you still see an old version.

If you prefer the `/docs` folder as the source, put all the files into a `docs` folder instead.

## Hosting the telemetry server ZIP in Releases

1. Download the server ZIP from the original project (`ets2-telemetry-server-master.zip`).
2. In your repository open **Releases, Create a new release**.
3. Create the tag `v1.0`, attach the ZIP, and click **Publish release**.
4. The download button on the landing page points to:
   `https://github.com/<your-login>/<repository-name>/releases/latest/download/ets2-telemetry-server-master.zip`
   The file name in the link must match the uploaded file exactly.

The server is licensed under GPL-3. Keep the `LICENSE` file and the author's credit inside the package and do not modify it.

## Project structure

```
.
├── index.html       Landing page with install button and step-by-step guide
├── app.html         The navigation screen
├── app.js           Telemetry polling, map, panel and ETA logic
├── config.js        Server address, polling rate, optional map tiles
├── style.css        Styles for the landing page and the app
├── install.js       Install button logic and service worker registration
├── sw.js            Service worker (offline cache for the app files)
├── manifest.json    PWA manifest
├── icon-192.png     App icon
├── icon-512.png     App icon
└── README.md        This file
```

## Troubleshooting

| Problem | What to try |
|---|---|
| App says it cannot reach the server | Make sure `Ets2Telemetry.exe` is running and the address in settings is correct. |
| Server says *Simulator is running* | The plugin is not loaded. Run the installer again and restart the game. |
| Server says *Simulator is not running* but the game is open | Your game version may be incompatible with the plugin. |
| App says to start the game | The server works but the game is not connected yet. Start a drive. |
| Tablet cannot connect | Select the right network interface in the server, disable AP Isolation on the router, and temporarily disable third-party firewalls. |
| HTTPS site cannot reach `http://` address on another device | Browsers may block it (mixed content). Open the app from your PC locally, for example by running `python -m http.server 8080` in the project folder and visiting `http://<PC-IP>:8080/app.html` on the tablet. |
| Browser asks for local network permission | Allow it, otherwise the page cannot read the local server. |
| Install button does nothing | Reload with Ctrl+F5 and check that `sw.js`, `manifest.json` and both icons are in the repository. Firefox does not install web apps. |
| Old version still shows after an update | Hard refresh. If the app is installed, reload it twice because of the service worker cache. |
| Truck arrow points the wrong way | Heading conventions can differ between server versions. Change the rotation sign in `app.js` (`rotate(${-p.heading * 360}deg)`). |

## Known limitations

- Without configured tiles there is no background map, only the truck, its trail and the data panel.
- The app does not plan routes. It displays the navigation data of the game itself.
- Real-time ETA is an estimate derived from game time and the time scale.
- Only a plain `http://` telemetry server is supported, which is what the server provides.

## Credits and license

- Telemetry server and mobile dashboard: **Funbit**, https://github.com/Funbit/ets2-telemetry-server, licensed under **GPL-3.0**.
- Telemetry plugin: SCS Software SDK.
- Map rendering: [Leaflet](https://leafletjs.com/).
- Fonts: Barlow and Barlow Condensed from Google Fonts.

This is an unofficial fan project. It is not affiliated with or endorsed by SCS Software. Euro Truck Simulator 2 and American Truck Simulator are trademarks of SCS Software.

Add a `LICENSE` file to this repository to state the license of your own code (for example MIT).
