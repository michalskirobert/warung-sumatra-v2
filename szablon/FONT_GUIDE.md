# Typografia v3 — darmowa, lokalna, bez CDN

**EB Garamond** — nagłówki typu display, stopnie rozdziałów, mocny editorial. Licencja **SIL Open Font License 1.1**, użycie komercyjne i własny hosting dozwolone; dystrybucja: `https://github.com/google/fonts/tree/main/ofl/ebgaramond`, licencja w tym katalogu.

**Inter** — nawigacja, przyciski, opisy, etykiety, wyszukiwarka, nazwy i ceny potraw. Licencja **SIL Open Font License 1.1**; oficjalne repozytorium: `https://github.com/rsms/inter`.

### Zasada wdrożenia

Na etapie implementacji należy pobrać oficjalne pliki WOFF2, umieścić je lokalnie w `public/fonts/`, podłączyć z `next/font/local` i zachować treść licencji OFL. Projekt nie korzysta z zewnętrznych zasobów runtime. Fontów binarnych nie dołączono do tej paczki.

### Skala

- Hero desktop: EB Garamond 90–150 px, waga optycznie 500; mobile 66–100 px.
- Nagłówki rozdziałów: EB Garamond 60–130 px w zależności od breakpointu.
- Nazwy potraw: Inter 15–17 px, medium/semibold.
- Opisy i alergeny: Inter min. 12–14 px na mobile; druk A4 dostosowany do rozmiaru papieru.
- Ceny: Inter semibold, stały wyrównany prawy margines.

Zasada: serif wyłącznie dla komunikatów dużej rangi i śródtytułów; elementy interaktywne i treść użytkowa — Inter.
