# WARUNG SUMATRA — Visual Concept v3 / Botanical Immersion

**Zakres:** rewizja projektu graficznego v2, bez zmian w logice biznesowej i bez commitowania zmian do repozytorium. Wszystkie zatwierdzone wcześniej dekoracje i ikony pozostały w katalogach `assets/svg/decorations/` i `assets/svg/icons/`. Nowa wersja jest silniej zakorzeniona w tropikalnym krajobrazie Sumatry, przyprawach i ornamentyce Minangkabau.

## Podglądy do oceny

- `previews/responsive-overview.png` — strona główna, mobile/tablet/desktop.
- `previews/storyboard-mobile.png`, `storyboard-tablet.png`, `storyboard-desktop.png` — rozdziały, każdy min. jeden viewport, pionowa narracja.
- `previews/menu-mobile.png`, `menu-tablet.png`, `menu-desktop.png` — pełne menu, ceny, dopłaty i alergeny.
- `previews/asset-board-v3.png` — plansza **nowych** osobnych ilustracji oraz znaków marek, nie jest to atlas do wycinania.
- `previews/menu-print-overview.png` — cztery strony drukowanego menu A4.

## Nowe zasoby osobno

- `assets/svg/botanical/`: 12 nowych autorskich plików SVG. Pliki nie zawierają osadzonych map bitowych, zachowują jakość przy każdej skali.
- `assets/illustrations/banana-rainforest-foliage.png`: osobna transparentna, wysokorozdzielcza kompozycja tropikalna **1536 × 1024 px**.
- `assets/brand/`: odrębne znaki WhatsApp, Instagram, Facebook, Uber Eats (SVG) i oryginalne logo Pyszne.pl (PNG z repozytorium).
- `assets/svg/icons/` oraz `assets/svg/decorations/`: wszystkie 34 zatwierdzone wcześniej SVG, nienaruszone.
- `assets/illustrations/sumatra-golden-valley.png`: istniejąca osobna ilustracja tła, nienaruszona.

## Pliki makiet

- `prototype/index.html`: 6 pełnoekranowych rozdziałów. Dekoracje są niezależnymi warstwami nad i pod tłem, pozostają responsywne.
- `prototype/menu.html`: osobny katalog z botanicznymi motywami przy każdej kategorii; ceny, opisy, alergeny z repozytorium.
- `prototype/menu-print.html`: drukowalna wersja A4 (kolorystyka przyjazna drukarce, subtelne ozdoby).
- `Warung_Sumatra_Menu_A4.pdf`: sprawdzony PDF, 4 strony A4.
- `prototype/styles.css`: warstwa stylów v2 + **ostatni blok v3** z nową typografią, ornamentami, animacjami i breakpointami.
- `prototype/interaction.js`: demonstracja nawigacji, scroll-stages i wyszukiwarki z v2. Nie są wdrażane zamówienia, rezerwacje ani backend.

## Jak zobaczyć oryginalne zdjęcia i logo

Zawartość paczki przeznaczona jest do wstawienia do istniejącego repozytorium `michalskirobert/warung-sumatra` jako `warung-sumatra-v3/`.

Pliki HTML odwołują się do *oryginalnych* zdjęć i logo, np. `../../public/foods/dorada.jpeg`, `../../public/foods/kalaskan.jpeg`, `../../public/logo/white_logo.png`. Dzięki temu nie powstają zamienniki oryginalnych fotografii ani identyfikacji restauracji. Przy otwarciu prototypu poza repozytorium przeglądarka nie znajdzie tych zdjęć; makiety mogą pokazać dekoracyjne tła zamiast nich.

## Zasady projektu

1. **Mobile-first:** 360–430 px jako pierwszy wariant; następnie 768–1024 px i 1280+ px.
2. **Full-screen chapters:** minimum 100svh każda sekcja; jeśli zawartość jest dłuższa, rośnie naturalnie.
3. **Motion:** na desktopie paralaksa tła, pinned scene i stopniowe przejście treści; na mobile słabszy ruch, bez blokowania przewijania.
4. **Tła botaniczne:** dekoracje przy krawędziach; zakaz nakładania intensywnej grafiki na tekst menu i ceny.
5. **Marki:** znaki rozpoznawalne, zawsze z tekstową etykietą i dostępnościowym `aria-label`.
6. **Fonty:** EB Garamond + Inter; wolne licencje OFL, pobierane i hostowane lokalnie na etapie wdrożenia, bez CDN. Binariów fontów nie dołączono.
7. **Dane:** zachowane ceny i adres repozytorium. Dane godzin otwarcia w repozytorium są rozbieżne — widnieje neutralna adnotacja do potwierdzenia.

## Dokumentacja

- `ART_DIRECTION.md` — gdzie i dlaczego pojawiają się dekoracje.
- `BRAND_ASSETS.md` — źródła rozpoznawalnych znaków marek.
- `DESIGN_SYSTEM.md`, `FONT_GUIDE.md`, `MOTION_NAVIGATION.md` — zasady stylu i zachowania.
- `ORIGINAL_ASSETS_MAPPING.md` — powiązania zdjęć, logo, cen i danych.
- `ASSET_MANIFEST.json` — kompletne ścieżki i skróty SHA256 plików.
- `QA_REPORT.md` — testy przeprowadzone na makietach.

Nie są zmieniane żadne pliki repozytorium ani uruchamiane jakiekolwiek API restauracji.
