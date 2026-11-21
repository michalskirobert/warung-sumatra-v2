# Proposal

## Why

Nowe repozytorium ma tylko opis projektu, a zatwierdzony kierunek wizualny i dane menu istnieją jako statyczny prototyp w `szablon/`. Trzeba zbudować działającą stronę restauracji, zachowując ten kierunek, prawdziwe materiały restauracji i poprawne zachowanie na telefonie, komputerze oraz w druku.

## What Changes

- Utworzenie aplikacji Next.js App Router z TypeScript, na aktualnej stabilnej wersji zgodnej z Node.js 26 LTS, z Tailwind CSS 4 i lokalnymi fontami.
- Strona główna oparta na sześciu rozdziałach prototypu, pełne menu z wyszukiwaniem i nawigacją kategorii oraz generowana z tych samych danych wersja A4 do druku.
- Responsywna nawigacja, kontakty i linki zewnętrzne, animacje jako progresywne ulepszenie z pełną obsługą ograniczenia ruchu.
- `szablon/` jest źródłem prawdy dla materiałów i danych, które zawiera; brakujące zdjęcia potraw, logo, dane i adresy URL pochodzą wyłącznie z `michalskirobert/warung-sumatra`. Przy wdrożeniu zachować pochodzenie każdego przeniesionego zasobu; ilustracje nie będą opisywane jako zdjęcia lokalu.
- Dostępność, metadane SEO, optymalizacja obrazów i wydajności oraz testy prawdziwych interakcji w przeglądarce.
- Sprzeczne godziny i nieobjaśniony kod alergenu `15` wymagają rozstrzygnięcia przed publikacją; do tego czasu nie publikować konkretnego rozkładu godzin ani nieznanego oznaczenia alergenu.

## Capabilities

### New Capabilities

- `restaurant-home`: narracyjna strona główna, dane kontaktowe i wyjścia do usług zewnętrznych.
- `site-navigation`: nawigacja między sekcjami i podstronami na urządzeniach mobilnych i desktopie.
- `menu-catalog`: pełny katalog dań, ceny, dodatki, alergeny, wyszukiwanie i kategorie.
- `printable-menu`: wersja menu A4 oparta na wspólnym źródle danych.
- `accessible-motion`: animacje i interakcje z poprawną obsługą klawiatury i preferencji ograniczonego ruchu.

### Modified Capabilities

Brak — w repozytorium nie ma jeszcze specyfikacji.

## Impact

- Nowa aplikacja i konfiguracja w tym repozytorium; bez zmian API starej strony, bazy danych, systemu zamówień i rezerwacji.
- Materiały wejściowe: `szablon/` ma pierwszeństwo dla obecnych w nim danych i zasobów, a repozytorium `michalskirobert/warung-sumatra` jest jedynym źródłem brakujących logo, fotografii potraw, treści i adresów URL. `szablon/` pozostaje nienaruszony; nie tworzyć zastępczych danych.
- Wydanie nowego repozytorium: brak wcześniejszej wersji produkcyjnej, docelowa stabilna `1.0.0`, etap DEV `1.0.0-beta.1`, a po zamknięciu zakresu wymagany RC przed stabilną publikacją.
- Wymagane zależności uruchomieniowe: Node.js 26 LTS, aktualny stabilny Next.js, React i Tailwind CSS; bez CDN w runtime.
- **Decyzja użytkownika:** Tailwind CSS 4 z jedynym technicznym `app/globals.css` zawierającym `@import "tailwindcss"`. Pozostałe style powstają z klas Tailwind; bez ręcznych reguł CSS, SCSS, CSS Modules i arkuszy komponentowych. Użytkownik wybrał ten wariant odpowiedzią „1” po przedstawieniu niezgodności Tailwind 4 z Sass.
