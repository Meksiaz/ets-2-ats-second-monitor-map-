/*
 * ETS2 / ATS Second Monitor Navigation
 * Copyright (c) 2026 Meksiaz
 * Polish/English interface switch
 */
(function () {
  "use strict";

  const translations = {
    en: {
      "Nawigacja z Euro Truck Simulatora 2 i American Truck Simulatora na drugim monitorze": "Navigation for Euro Truck Simulator 2 and American Truck Simulator on a second monitor",
      "Pozycja ciężarówki, prędkość, limit, dystans i czas do celu. Na tablecie, telefonie albo drugim ekranie komputera.": "Truck position, speed, speed limit, distance and remaining time. On a tablet, phone or a second computer screen.",
      "Zainstaluj aplikację": "Install application",
      "Otwórz bez instalacji": "Open without installation",
      "Krok 1: pobierz serwer telemetrii": "Step 1: download the telemetry server",
      "Krok 2: zainstaluj serwer": "Step 2: install the server",
      "Krok 3: sprawdź, czy działa": "Step 3: verify that it works",
      "Krok 4: zainstaluj aplikację nawigacji": "Step 4: install the navigation application",
      "Krok 5: uruchom nawigację": "Step 5: start navigation",
      "Najczęstsze problemy": "Frequently asked problems",
      "Dobrze wiedzieć": "Good to know",
      "Ustawienia": "Settings",
      "Adres serwera telemetrii": "Telemetry server address",
      "Mapa podąża za ciężarówką": "Map follows the truck",
      "Anuluj": "Cancel",
      "Zapisz": "Save",
      "Do celu": "Destination",
      "Czas w grze": "In-game time",
      "Czas prawdziwy": "Real time",
      "Przyjazd": "Arrival",
      "Łączenie z serwerem telemetrii…": "Connecting to the telemetry server…",
      "Serwer działa. Uruchom ETS2 lub ATS i wjedź na trasę.": "The server is running. Start ETS2 or ATS and enter a route.",
      "Brak połączenia z serwerem telemetrii. Sprawdź, czy działa i czy adres w ustawieniach jest poprawny.": "Cannot connect to the telemetry server. Check that it is running and that the address in settings is correct.",
      "Zainstalowano. Znajdziesz aplikację w menu Start lub na ekranie głównym.": "Installed. You can find the application in Start or on the desktop.",
      "Instaluję…": "Installing…",
      "Instalację anulowano. Możesz spróbować ponownie.": "Installation canceled. You can try again.",
      "Aplikacja jest już zainstalowana.": "The application is already installed.",
      "Nawigacja ETS2 / ATS na drugim ekranie": "ETS2 / ATS navigation on a second screen",
      "Nawigacja ETS2 / ATS": "ETS2 / ATS Navigation",
      "Strona projektu": "Project website",
      "Licencja MIT": "MIT License",
      "PL": "EN",
      "EN": "PL"
    },
    pl: {}
  };

  let lang = localStorage.getItem("truck-nav-language") || (navigator.language || "pl").startsWith("pl") ? (localStorage.getItem("truck-nav-language") || "pl") : "en";
  if (!["pl", "en"].includes(lang)) lang = "pl";

  function translateTextNode(node) {
    if (!node || node.parentElement && (node.parentElement.tagName === "SCRIPT" || node.parentElement.tagName === "STYLE")) return;
    const text = node.textContent;
    const trimmed = text.trim();
    if (!trimmed) return;
    const translated = lang === "en" ? translations.en[trimmed] : null;
    if (translated) {
      const leading = text.slice(0, text.indexOf(trimmed));
      const trailing = text.slice(text.indexOf(trimmed) + trimmed.length);
      node.textContent = leading + translated + trailing;
    }
  }

  function walk(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateTextNode(node);
  }

  function applyLanguage(nextLang, save) {
    lang = nextLang === "en" ? "en" : "pl";
    if (save) localStorage.setItem("truck-nav-language", lang);
    document.documentElement.lang = lang;

    if (lang === "en") {
      document.title = document.title.includes("Navigation") ? document.title : "Truck Navigation";
    } else {
      document.title = document.title.includes("Navigation") ? "Nawigacja ETS2 / ATS na drugim ekranie" : document.title;
    }

    if (lang === "en") walk(document.body);
    else location.reload();

    const button = document.getElementById("languageSwitch");
    if (button) {
      button.textContent = lang === "pl" ? "EN" : "PL";
      button.setAttribute("aria-label", lang === "pl" ? "Switch to English" : "Zmień na polski");
      button.title = lang === "pl" ? "English" : "Polski";
    }
  }

  function createButton() {
    if (document.getElementById("languageSwitch")) return;
    const button = document.createElement("button");
    button.id = "languageSwitch";
    button.type = "button";
    button.className = "language-switch";
    button.textContent = lang === "pl" ? "EN" : "PL";
    button.title = lang === "pl" ? "English" : "Polski";
    button.setAttribute("aria-label", lang === "pl" ? "Switch to English" : "Zmień na polski");
    button.addEventListener("click", () => applyLanguage(lang === "pl" ? "en" : "pl", true));
    document.body.appendChild(button);
  }

  const style = document.createElement("style");
  style.textContent = `.language-switch{position:fixed;right:12px;top:12px;z-index:1000;height:42px;min-width:42px;padding:0 12px;border-radius:21px;border:2px solid #eef1f4;background:#1c2530;color:#eef1f4;font:700 1rem system-ui,sans-serif;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.25)}.language-switch:hover{border-color:#f2c230;color:#f2c230}`;
  document.head.appendChild(style);

  window.I18N = {
    lang: () => lang,
    locale: () => lang === "pl" ? "pl-PL" : "en-US",
    t: (polish, english) => lang === "en" ? (english || translations.en[polish] || polish) : polish
  };

  createButton();
  if (lang === "en") walk(document.body);

  const observer = new MutationObserver((mutations) => {
    if (lang !== "en") return;
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
        else if (node.nodeType === Node.ELEMENT_NODE) walk(node);
      }
      if (mutation.type === "characterData") translateTextNode(mutation.target);
    }
  });
  observer.observe(document.body, { subtree: true, childList: true, characterData: true });
})();
