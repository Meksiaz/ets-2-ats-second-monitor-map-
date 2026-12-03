# ETS2 / ATS Second Monitor Navigation

A free web app that turns a second monitor, tablet or phone into a live navigation screen for **Euro Truck Simulator 2** and **American Truck Simulator**. It shows your truck's position and route trail, speed, speed limit, remaining distance, and the estimated time to your destination in both game time and real time.

**Live site:** https://meksiaz.github.io/ets-2-ats-second-monitor-map-/
**App:** https://meksiaz.github.io/ets-2-ats-second-monitor-map-/app.html

> Unofficial fan project. Not affiliated with or endorsed by SCS Software.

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
10. [Using a tablet or phone](#using-a-tablet-or-phone)
11. [Map tiles (optional)](#map-tiles-optional)
12. [Publishing your own copy on GitHub Pages](#publishing-your-own-copy-on-github-pages)
13. [Hosting the telemetry server ZIP in Releases](#hosting-the-telemetry-server-zip-in-releases)
14. [Project structure](#project-structure)
15. [Telemetry fields used](#telemetry-fields-used)
16. [Customizing](#customizing)
17. [Troubleshooting](#troubleshooting)
18. [FAQ](#faq)
19. [Known limitations](#known-limitations)
20. [Changelog](#changelog)
21. [Contributing](#contributing)
22. [License and credits](#license-and-credits)

---

## Features

- Works with **both ETS2 and ATS**. The game is detected automatically.
- Live **truck marker with a heading arrow** and a **trail of your route**.
- **Speed** and **speed limit** display. The limit sign turns red when you exceed the limit.
- **Distance to destination.**
- **Three time readouts:**
  - *Game time*: the estimate shown by the in-game navigation.
  - *Real time*: how many real minutes of driving are left.
  - *Arrival*: the real clock time at which you will arrive.
- **Follow-truck mode** for the map, which can be turned off.
- **Adjustable server address**, so a tablet or phone can connect to your PC.
- **Installable as an app (PWA)** with a one-click install button on the landing page.
- **Landing page with a full step-by-step guide:** telemetry server, app installation, verification and troubleshooting.
- **Optional tile map support** through `config.js`.
- **Copyright and license notices** on every page and in every source file.
- No build step and nothing to install on the hosting side. It is plain HTML, CSS and JavaScript, and Leaflet is loaded from a CDN.

## How it works

```
+-------------------+     plugin      +------------------------+    HTTP / JSON    +------------------+
|  ETS2 / ATS game  | --------------> |  Telemetry server      | ----------------> |  This web app    |
|                   |                 |  (Ets2Telemetry.exe)   |  localhost:25555  |  (second screen) |
+-------------------+                 +------------------------+                   +------------------+
```

1. The game exposes telemetry through the official SCS telemetry plugin.
2. The free **ETS2 Telemetry Web Server** by Funbit reads it and publishes JSON at `http://localhost:25555/api/ets2/telemetry`.
3. This app polls that endpoint about five times per second and updates the marker, the trail and the info panel.

The app runs entirely in your browser. Nothing is sent to any server of mine, and the only data it reads is what your own telemetry server provides.

## Requirements

- **Windows** with .NET Framework 4.5 (already included in Windows 10 and 11).
- Euro Truck Simulator 2 and/or American Truck Simulator (Steam or standalone).
- A modern browser: Chrome, Edge, Firefox, Opera or Safari on iOS.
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
5. Click **Install** and accept the administrator prompt. According to the server's documentation, the installer:
   - finds your game folder and copies the plugin `ets2-telemetry-server.dll` there,
   - creates a firewall rule for port `25555`, open only to your local subnet,
   - creates an HTTP URL permission for that port,
   - stores its settings in `\Users\<name>\AppData\Local\Ets2 Telemetry Server`.
6. Select your network interface (Wi-Fi or Ethernet) and click **OK**.
7. Start the game. The server window should show **Connected to the simulator**.

To verify, open `http://localhost:25555/api/ets2/telemetry` in a browser. You should see JSON that contains `"connected": true`.

To remove the server: close the game, then use **Server, Uninstall** in the server window.

## Installing the app (PWA)

Installing is optional. It gives you a standalone window without the browser bar and an icon on your desktop or home screen. You can always use **Open without installing** instead.

| Device | How to install |
|---|---|
| **Windows (Chrome / Edge)** | Click **Install app** on the landing page, or use the install icon in the address bar. |
| **Firefox (desktop)** | Does not install web apps. Use **Open without installing** and press F11. |
| **Opera GX** | Installing sites as apps may not be offered. Use **Open without installing** and press F11. |
| **Android (Chrome)** | Click **Install app**, or open the menu (three dots) and choose Install app / Add to Home screen. |
| **iPhone / iPad (Safari)** | Tap Share, then Add to Home Screen. |

The app is designed for landscape orientation.

## Using the app

- **Same PC, second monitor:** open the app, drag the window to the second screen and press **F11**.
- **Tablet or phone:** see [Using a tablet or phone](#using-a-tablet-or-phone).
- The status bar at the bottom tells you if the server is unreachable or the game is not running.

### What the panel shows

| Field | Meaning |
|---|---|
| Speed | Current truck speed in km/h |
| Speed limit sign | Current limit; turns red when exceeded |
| Distance | Remaining distance to the destination |
| Game time | Remaining time as shown by the in-game navigation |
| Real time | Remaining time in real minutes |
| Arrival | Expected real clock time of arrival |

If no route is set in the game, the distance and time fields show a dash.

## Real-time ETA explained

In-game time runs faster than real time. In ETS2 the default is about **19x**, as reported by the game's time scale. The in-game navigation shows its estimate in game time, so a trip that shows 3 hours takes only about 10 real minutes.

The app reads `game.timeScale` and `navigation.estimatedTime` from the telemetry and calculates:

```
real minutes = game minutes / timeScale
arrival      = current clock time + real minutes
```

Notes:

- The estimate assumes driving as planned by the in-game navigation. Stops, slow driving and traffic make the real trip longer, and the values are recalculated continuously.
- The arrival time uses the clock of the device the app is open on.
- This calculation is based on the documented telemetry fields and has not been verified against every game version. Compare it with a short test drive. If the real time looks wrong by a factor equal to the time scale, adjust `showTimes()` in `app.js`.

## Settings

Click the gear icon in the app:

- **Telemetry server address:** default `http://localhost:25555`. Change it for tablets and phones.
- **Map follows the truck:** turn off to pan and zoom freely.

Settings are stored in your browser (localStorage) on that device only.

Defaults for everyone can be changed in `config.js` (server address, polling interval, trail length, tile map).

## Using a tablet or phone

1. Connect the device to the same Wi-Fi network as the PC.
2. Find the PC's IP address in the telemetry server window, for example `192.168.0.15`.
3. In the app, click the gear icon and enter `http://192.168.0.15:25555` as the server address.

**HTTPS note:** the hosted site uses HTTPS, and browsers may block requests from an HTTPS page to a plain `http://` address on another device (mixed content). If that happens, serve the app locally instead:

```
cd <project-folder>
python -m http.server 8080
```

Then open `http://<PC-IP>:8080/app.html` on the tablet. If Windows asks about the firewall for Python, allow private networks.

Another option is the server's own mobile dashboard at `http://<PC-IP>:25555/`.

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

Game coordinates are converted with:

```
mapX = x * scaleX + offsetX
mapY = -(z * scaleY + offsetY)
```

The right values depend on your tile source, so check its documentation, and respect the tile provider's terms of use. Zoom level 0 in the app corresponds to one pixel per game unit when no tiles are used.

## Publishing your own copy on GitHub Pages

1. Create a repository and upload all project files to the **root** folder.
2. Open **Settings, Pages**.
3. Under **Source** choose **Deploy from a branch**, branch `main`, folder **/ (root)**, then **Save**.
4. After one or two minutes the site is live at `https://<your-login>.github.io/<repository-name>/`.
5. Check the **Actions** tab. The latest *pages build and deployment* run should be green.
6. Hard refresh with **Ctrl+F5** if you still see an old version.

If you prefer the `/docs` folder as the source, put all the files into a `docs` folder and select that folder in the Pages settings.

If you rename the repository, update the download link in `index.html` and the URLs in this README.

## Hosting the telemetry server ZIP in Releases

1. Download the server ZIP from the original project (`ets2-telemetry-server-master.zip`).
2. In your repository open **Releases, Create a new release**.
3. Create the tag `v1.0`, attach the ZIP and click **Publish release**.
4. The download button on the landing page points to:
   `https://github.com/<your-login>/<repository-name>/releases/latest/download/ets2-telemetry-server-master.zip`
   The file name in the link must match the uploaded file exactly.

The server is licensed under GPL-3. Keep its `LICENSE` file and the author's credit inside the package and do not modify it. When you update to a newer server version, upload the new ZIP to a new release.

## Project structure

```
.
├── index.html       Landing page: install button and step-by-step guide
├── app.html         The navigation screen
├── app.js           Telemetry polling, map, info panel and ETA logic
├── config.js        Server address, polling rate, optional map tiles
├── style.css        Styles for the landing page and the app
├── install.js       Install button logic and service worker registration
├── sw.js            Service worker (offline cache for the app files)
├── manifest.json    PWA manifest
├── icon-192.png     App icon
├── icon-512.png     App icon
├── LICENSE          MIT License and third-party notices
└── README.md        This file
```

## Telemetry fields used

The app reads these fields from `GET /api/ets2/telemetry`:

| Field | Used for |
|---|---|
| `game.connected` | Detecting whether the game is running |
| `game.gameName` | Choosing ETS2 or ATS calibration |
| `game.timeScale` | Converting game time to real time |
| `truck.speed` | Speed display |
| `truck.placement.x`, `.z`, `.heading` | Marker position and arrow direction |
| `navigation.estimatedDistance` | Distance to destination (meters) |
| `navigation.estimatedTime` | Time to destination (game time) |
| `navigation.speedLimit` | Speed limit sign |

The complete field reference is in the server's documentation (`Telemetry.md` in https://github.com/Funbit/ets2-telemetry-server).

## Customizing

- **Colors and fonts:** edit the variables at the top of `style.css` (`--asphalt`, `--paint`, `--chalk`, `--alert`).
- **Polling speed:** change `pollMs` in `config.js` (lower is smoother, but uses more CPU).
- **Trail length:** change `trailMax` in `config.js`.
- **Arrow direction:** if the arrow points the wrong way, change the sign in `app.js`: `rotate(${-p.heading * 360}deg)`.
- **Language:** all visible text is in `index.html`, `app.html` and the status messages in `app.js` and `install.js`.

## Troubleshooting

| Problem | What to try |
|---|---|
| App says it cannot reach the server | Make sure `Ets2Telemetry.exe` is running and the address in settings is correct. |
| Server says *Simulator is running* | The plugin is not loaded. Run the installer again and restart the game. |
| Server says *Simulator is not running* but the game is open | Your game version may be incompatible with the plugin. |
| App says to start the game | The server works but the game is not connected yet. Start a drive. |
| Tablet cannot connect | Select the right network interface in the server, disable AP Isolation on the router, and temporarily disable third-party firewalls. |
| HTTPS site cannot reach an `http://` address on another device | See [Using a tablet or phone](#using-a-tablet-or-phone) and run the app locally. |
| Browser asks for local network permission | Allow it, otherwise the page cannot read the local server. |
| Install button does nothing | Reload with Ctrl+F5 and check that `sw.js`, `manifest.json` and both icons are in the repository. Firefox does not install web apps. |
| Old version still shows after an update | Hard refresh, or open the site in a private window. If the app is installed, reload it twice because of the service worker cache. |
| Landing page ends in the middle of a sentence | The uploaded `index.html` is incomplete. Check that the file ends with `</html>` and upload it again. |
| Truck arrow points the wrong way | See [Customizing](#customizing). |
| Real time looks wrong | See [Real-time ETA explained](#real-time-eta-explained). |

## FAQ

**Does it work with other games?**
No. It reads the telemetry of ETS2 and ATS only.

**Does it affect game performance?**
The server author reports a CPU load below 1% and about 20 MB of memory.

**Is it safe?**
The firewall rule created by the server is open only to your local network. You can check the server files on VirusTotal and read its source code on GitHub.

**Does the app send my data anywhere?**
No. The page only talks to your own telemetry server. Settings stay in your browser. Leaflet and the fonts are loaded from public CDNs.

**Can I use it in multiplayer?**
The server's documentation states that multiplayer versions of ETS2 are supported.

**Can I use it on a phone?**
Yes. See [Using a tablet or phone](#using-a-tablet-or-phone).

**Why is there no background map?**
Each map source needs its own calibration. See [Map tiles](#map-tiles-optional).

## Known limitations

- Without configured tiles there is no background map, only the truck, its trail and the data panel.
- The app does not plan routes. It displays the navigation data of the game itself.
- Real-time ETA is an estimate derived from game time and the time scale.
- Only a plain `http://` telemetry server is supported, which is what the server provides.
- Firefox on desktop does not install web apps. Use the full screen mode instead.

## Changelog

- **Initial version:** second-screen map page with truck marker, speed and distance.
- **Install button:** PWA install button on the landing page, manifest, service worker and icons.
- **Landing page guide:** step-by-step instructions for the telemetry server, app installation, verification and troubleshooting, plus a download button for the server ZIP.
- **Real-time ETA:** game time, real time and arrival time based on the game's time scale.
- **Copyright and license:** MIT License for the project code with third-party notices, and a copyright line on every page and in every source file.
- **Expanded documentation:** this README.

## Contributing

Issues and pull requests are welcome. When reporting a problem, please include your game (ETS2 or ATS), the game and server versions, your browser, and what the server window and the status bar of the app show.

By contributing you agree that your contribution is released under the same MIT License as the project.

## License and credits

### This project

Copyright (c) 2026 Meksiaz. Released under the [MIT License](LICENSE).

### Third-party components

- **ETS2 Telemetry Web Server and mobile dashboard** by Funbit, https://github.com/Funbit/ets2-telemetry-server, licensed under **GPL-3.0**. It is a separate program and is not covered by the MIT License of this project. If you redistribute it, keep its `LICENSE` file and the author's credit.
- **Telemetry plugin:** SCS Software SDK.
- **Leaflet**, https://leafletjs.com/, BSD 2-Clause License. Loaded from a CDN.
- **Barlow and Barlow Condensed** fonts from Google Fonts, SIL Open Font License. Loaded from Google Fonts.

### Disclaimer

This is an unofficial fan project. It is not affiliated with, authorized or endorsed by SCS Software. Euro Truck Simulator 2 and American Truck Simulator are trademarks of SCS Software.
