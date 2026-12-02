# Nawigacja ETS2 / ATS na drugim ekranie

Strona i aplikacja (PWA) pokazująca pozycję ciężarówki, prędkość, limit, dystans i czas do celu z Euro Truck Simulatora 2 i American Truck Simulatora. Na stronie startowej jest przycisk **Zainstaluj aplikację**.

## Wymagania
- Serwer telemetrii (Funbit/ets2-telemetry-server) uruchomiony razem z grą.

## Publikacja na GitHub Pages
1. Utwórz repozytorium `ets-second-screen-nav` i wrzuć wszystkie pliki.
2. Settings, Pages, Source: branch `main`, folder `/ (root)`.
3. Strona będzie pod `https://TWOJ-LOGIN.github.io/ets-second-screen-nav/`.

## Ważne
- Strona z GitHub Pages (https) może łączyć się z `http://localhost`, ale przeglądarka może zapytać o zgodę na dostęp do sieci lokalnej. Z innego urządzenia w sieci (tablet) adres `http://IP-komputera:25555` bywa blokowany jako mixed content. Wtedy uruchom stronę lokalnie:
  ```
  python -m http.server 8080
  ```
  i otwórz `http://IP-komputera:8080/app.html` na tablecie.
- Instalacja jako aplikacja działa w Chrome i Edge, a na iPhonie przez Udostępnij, Do ekranu początkowego.
- Mapa kafelkowa: uzupełnij `tileUrl` oraz kalibrację w `config.js`. Bez tego widać znacznik i ślad trasy.
- Kierunek strzałki i pola telemetrii sprawdź na swojej wersji serwera.
