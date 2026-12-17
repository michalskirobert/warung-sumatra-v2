# Tasks

## 1. Decyzje i podstawa projektu

- [ ] 1.1 Skonfigurować Tailwind CSS 4 z jedynym technicznym `app/globals.css` zawierającym tylko `@import "tailwindcss"`; sprawdzić w drzewie i buildzie brak ręcznych reguł CSS, SCSS, CSS Modules i arkuszy komponentowych.
- [ ] 1.2 Sporządzić mapę pochodzenia danych i zasobów: `szablon/` ma pierwszeństwo, a brakujące pola, zdjęcia dań, logo i linki pochodzą wyłącznie z `michalskirobert/warung-sumatra`. Rozstrzygnąć sprzeczne godziny i alergen `15` przy Kacang przed publikacją tych informacji; test porównania danych ma wykazać zgodność z tą kolejnością źródeł.
- [ ] 1.3 Ustalić kanoniczną domenę, środowisko preview i zakres języków; sprawdzić zapis decyzji i brak pozornego przełącznika niedostępnych tłumaczeń.
- [ ] 1.4 Utworzyć aplikację Next.js App Router/TypeScript na najnowszej stabilnej wersji kompatybilnej z Node 26 LTS, z Tailwind CSS 4 i lokalnym lockfile; sprawdzić `node --version`, instalację, `typecheck`, `lint` i build produkcyjny bez błędów.
- [ ] 1.5 Ustawić wersję aplikacji `1.0.0-beta.1` w źródłach wersji i lockfile, dodać adekwatne informacje wydania dla nowego projektu oraz sprawdzić widoczną wersję, jeśli UI ją pokazuje, przed końcowymi kontrolami. Etap `1.0.0-rc.1` i stabilne `1.0.0` pozostają osobnymi kandydatami wydania po zamknięciu zakresu.

## 2. Zasoby i wspólny model danych

- [x] 2.1 Przenieść dane 7 kategorii/52 pozycji, dodatków i alergenów do typowanego źródła aplikacji według pierwszeństwa `szablon/` i starego repozytorium dla braków; test porównuje liczbę i kluczowe ceny/opisy z konkretnymi plikami źródłowymi, wykrywa brak ceny tam, gdzie jest wymagana, oraz nieznane oznaczenia alergenów.
- [ ] 2.2 Dołączyć oryginalne logo i zdjęcia dań ze starego repozytorium oraz wybrane osobne ilustracje z `szablon/assets/`, nie dodając `szablon/` do Git; sprawdzić pochodzenie, licencje/fonty, brak uszkodzonych odwołań i poprawne opisy obrazów.
- [x] 2.3 Wdrożyć współdzielone tokeny palety/typografii i lokalne EB Garamond/Inter w dozwolonym wariancie stylowania; sprawdzić brak CDN runtime, CSS Modules i komponentowych arkuszy oraz porównać próbkę strony z `DESIGN_SYSTEM.md`.

## 3. Strona główna i nawigacja

- [ ] 3.1 Zbudować `/` z sześcioma rozdziałami i oryginalnymi fotografiami potraw; w przeglądarce porównać makiety przy 390, 768 i 1440 px, sprawdzić pełną treść przy 320 px i brak poziomego overflow.
- [ ] 3.2 Zbudować nawigację desktop, mobilny dolny pasek i overlay z fokusem, Escape, blokadą tła oraz odtwarzaniem fokusu; przejść myszą, dotykiem i klawiaturą przez `/`, `/menu` i `/#kontakt`, sprawdzić skip link i safe area.
- [ ] 3.3 Dodać telefon, mapę, media społecznościowe i dostawy z nazwami oraz właściwymi URL; test linków i ręczne kliknięcie potwierdzają cele, a niepotwierdzone godziny nie pojawiają się w UI.
- [ ] 3.4 Dodać route-specific metadata, canonical, Open Graph, sitemap, robots oraz zgodne ze stanem danych JSON-LD; sprawdzić HTML bez JS i narzędziem walidującym structured data, bez niepotwierdzonych godzin i fikcyjnych usług.

## 4. Menu ekranowe i druk

- [ ] 4.1 Zbudować `/menu` z siedmioma kategoriami, cenami, dodatkami i legendą alergenów; porównać 52 pozycje z modelem, sprawdzić widoki 320–1440 px oraz brak ucięć i poziomego overflow.
- [ ] 4.2 Dodać wyszukiwanie nazw/opisów z normalizacją polskich znaków, stanem pustym i czyszczeniem oraz skrót do pola; test interakcji obejmuje trafienie, brak trafienia, usunięcie zapytania i obsługę klawiaturą.
- [ ] 4.3 Dodać linki do kategorii i aktualny stan nawigacji podczas przewijania; kliknięcie każdej kategorii prowadzi do widocznego nagłówka, także przy aktywnej wyszukiwarce.
- [ ] 4.4 Zbudować `/menu/druk` z tych samych danych i akcją drukowania; wygenerowany PDF A4 porównać z `szablon/Warung_Sumatra_Menu_A4.pdf` i `szablon/previews/menu-print-overview.png`, sprawdzić ceny/alergeny, brak uciętych pozycji, zbędnej nawigacji i działanie przy wyłączonym JS.

## 5. Ruch, dostępność i wydajność

- [ ] 5.1 Dodać progresywne animacje rozdziałów/paralaksy bez blokowania scrolla; test w przeglądarce sprawdza naturalne przewijanie, brak przycinania treści oraz dostępność podstawowej strony bez JS.
- [ ] 5.2 Obsłużyć `prefers-reduced-motion`, także zmianę preferencji w trakcie sesji; test przeglądarkowy sprawdza brak paralaksy i reveal oraz pełną widoczność treści.
- [ ] 5.3 Przeprowadzić audyt klawiatury, czytnika, fokusów, kontrastu i powiększenia 200% dla `/`, `/menu`, `/menu/druk`; zapisać wyniki i poprawić wykryte błędy względem WCAG 2.2 AA.
- [ ] 5.4 Zoptymalizować obrazy przez `next/image`, ładowanie poza pierwszym ekranem i granice client components; pomiar na dokładnym buildzie preview zapisuje LCP, CLS, INP, konfigurację oraz rozmiar JS, z celami LCP ≤ 2,5 s, CLS ≤ 0,1, INP ≤ 200 ms.

## 5a. Korekty po przeglądzie użytkownika

- [x] 5a.1 Rozdzielić komponenty do osobnych plików i wydzielić logikę do hooków/modułów feature; zweryfikować typy, lint i działanie menu oraz druku.
- [ ] 5a.2 Utrzymać sticky header i indeks menu bez zasłaniania treści, sprawdzić kotwice i zachowanie na mobile.
- [ ] 5a.3 Zapewnić widoczne fade-up, stagger i płynną paralaksę bez wymuszania zmian layoutu w pętli scrolla; zmierzyć działanie na produkcyjnym buildzie oraz reduced motion.
- [ ] 5a.4 Dodać next-i18next App Router, komplet zasobów pl/en/id dla strony, menu, druku, SEO oraz a11y; wybór domyślny zgodny z Accept-Language, ręczna zmiana zachowana; przetestować fallback i wszystkie trasy, także bez JS.
  - [x] 5a.4a Zasoby PL/EN/ID (263 klucze w każdej wersji), lokalizacja wspólnego katalogu, metadanych i etykiet dostępności; zgodność kluczy i danych potwierdzona testami 8/8.
  - [x] 5a.4b SSR: Accept-Language PL/EN/ID, fallback PL i pierwszeństwo jawnej preferencji cookie na /, /menu oraz /menu/druk; 15/15 testów HTTP na buildzie kandydata.
  - [ ] 5a.4c Ręczne przełączenie języka, aktualizacja atrybutu lang po nawigacji klienckiej, wizualna kontrola trzech wersji i wydruk A4 w rzeczywistej przeglądarce.
- [ ] 5a.5 Usunąć ostrzeżenia proporcji obrazów oraz zweryfikować konsolę przeglądarki.

## 6. Kontrola całego kandydata

- [ ] 6.1 Sprawdzić `typecheck`, `lint`, build oraz testy danych/interakcji na dokładnym stanie drzewa; zapisać komendy, wynik i SHA/stempel builda bez przypisywania wyników innej wersji.
- [ ] 6.2 Niezależny tester wykonuje w żywej przeglądarce pełny przepływ strony, menu, wyszukiwarki, linków, reduced motion, bez JS i druk A4 na tym samym kandydacie; przekazuje PASS/FAIL/NIEPRZETESTOWANE i dowody.
- [ ] 6.3 Niezależny reviewer sprawdza dokładny diff względem bazy, wspólny layout, globalne style, dane i integracje/linki; poprawki wracają do developera, a dotknięte testy i review są ponowione przed zamknięciem.

## Workflow follow-up

- Po spełnieniu kryteriów i kontroli koordynator synchronizuje oraz archiwizuje OpenSpec, weryfikuje archiwum i aktualizuje kartę planu.
- Push, merge, wdrożenie i publikacja domeny są osobnym etapem wymagającym przedstawienia konkretnego kandydata i zgody użytkownika.

## Implementation status (2026-12-17)

See [implementation-report.md](implementation-report.md). The i18n SSR and component separation have passed the recorded checks; visual acceptance, client-side interaction and release verification remain open. The change has not been archived.
