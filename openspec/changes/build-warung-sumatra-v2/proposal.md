# Proposal

## Why

Nowe repozytorium ma tylko opis projektu, a zatwierdzony kierunek wizualny i dane menu istnieją jako statyczny prototyp w `szablon/`. Trzeba zbudować działającą stronę restauracji, zachowując ten kierunek, prawdziwe materiały restauracji i poprawne zachowanie na telefonie, komputerze oraz w druku.

## What Changes

- Utworzenie aplikacji Next.js App Router z TypeScript, na aktualnej stabilnej wersji zgodnej z Node.js 26 LTS, z Tailwind CSS w wariancie uzgodnionym przed implementacją i lokalnymi fontami.
- Strona główna oparta na sześciu rozdziałach prototypu, pełne menu z wyszukiwaniem i nawigacją kategorii oraz generowana z tych samych danych wersja A4 do druku.
- Responsywna nawigacja, kontakty i linki zewnętrzne, animacje jako progresywne ulepszenie z pełną obsługą ograniczenia ruchu.
- Oryginalne logo i fotografie potraw ze starego repozytorium zostaną dodane w etapie wdrożenia po sprawdzeniu źródeł; ilustracje z szablonu nie będą opisywane jako zdjęcia lokalu.
- Dostępność, metadane SEO, optymalizacja obrazów i wydajności oraz testy prawdziwych interakcji w przeglądarce.
- Przed publikacją godzin, cen i alergenów wymagane potwierdzenie aktualności danych przez restaurację. Rozbieżne godziny pozostają bez konkretnej deklaracji do tego czasu.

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
- Materiały wejściowe: `szablon/` i repozytorium `michalskirobert/warung-sumatra` (logo, fotografie potraw, treści i adresy URL). `szablon/` pozostaje nienaruszony.
- Wymagane zależności uruchomieniowe: Node.js 26 LTS, aktualny stabilny Next.js, React i Tailwind CSS; bez CDN w runtime.
- **Otwarta decyzja przed implementacją:** Tailwind 4 z jedynym technicznym `app/globals.css` zawierającym `@import "tailwindcss"` i bez ręcznych reguł CSS albo Tailwind 3 z dopuszczonym globalnym SCSS. Tailwind 4 nie jest projektowany do współpracy z Sass. Wariant pierwszy wymaga świadomej zgody na minimalny wyjątek od zakazu plików CSS; bez decyzji nie wybieramy go domyślnie.
