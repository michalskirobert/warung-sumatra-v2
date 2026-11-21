# Tasks

## 1. Decyzje i podstawa projektu

- [ ] 1.1 Uzyskać decyzję właściciela zadania: Tailwind 4 z jednym technicznym `globals.css` tylko z `@import "tailwindcss"` albo Tailwind 3 z jednym globalnym SCSS; zapisać wybór w `design.md` i sprawdzić, że konfiguracja builda używa wyłącznie wybranego wariantu.
- [ ] 1.2 Potwierdzić z restauracją aktualne godziny, wszystkie ceny, dodatki i alergeny (szczególnie `15` przy Kacang) oraz linki zewnętrzne; zapisać datę i źródło decyzji bez danych prywatnych, a test porównania danych ma wykazać zgodność. Do tego czasu nie publikować kandydata jako aktualnej oferty.
- [ ] 1.3 Ustalić kanoniczną domenę, środowisko preview i zakres języków; sprawdzić zapis decyzji i brak pozornego przełącznika niedostępnych tłumaczeń.
- [ ] 1.4 Utworzyć aplikację Next.js App Router/TypeScript na najnowszej stabilnej wersji kompatybilnej z Node 26 LTS, z wybranym Tailwind i lokalnym lockfile; sprawdzić `node --version`, instalację, `typecheck`, `lint` i build produkcyjny bez błędów.

## 2. Zasoby i wspólny model danych

- [ ] 2.1 Przenieść dane 7 kategorii/52 pozycji, dodatków i alergenów do typowanego źródła aplikacji; test porównuje liczbę i kluczowe ceny/opisy z zatwierdzonym źródłem, wykrywa brak ceny tam, gdzie jest wymagana, oraz nieznane oznaczenia alergenów.
- [ ] 2.2 Dołączyć oryginalne logo i zdjęcia dań ze starego repozytorium oraz wybrane osobne ilustracje z `szablon/assets/`, nie dodając `szablon/` do Git; sprawdzić pochodzenie, licencje/fonty, brak uszkodzonych odwołań i poprawne opisy obrazów.
- [ ] 2.3 Wdrożyć współdzielone tokeny palety/typografii i lokalne EB Garamond/Inter w dozwolonym wariancie stylowania; sprawdzić brak CDN runtime, CSS Modules i komponentowych arkuszy oraz porównać próbkę strony z `DESIGN_SYSTEM.md`.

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

## 6. Kontrola całego kandydata

- [ ] 6.1 Sprawdzić `typecheck`, `lint`, build oraz testy danych/interakcji na dokładnym stanie drzewa; zapisać komendy, wynik i SHA/stempel builda bez przypisywania wyników innej wersji.
- [ ] 6.2 Niezależny tester wykonuje w żywej przeglądarce pełny przepływ strony, menu, wyszukiwarki, linków, reduced motion, bez JS i druk A4 na tym samym kandydacie; przekazuje PASS/FAIL/NIEPRZETESTOWANE i dowody.
- [ ] 6.3 Niezależny reviewer sprawdza dokładny diff względem bazy, wspólny layout, globalne style, dane i integracje/linki; poprawki wracają do developera, a dotknięte testy i review są ponowione przed zamknięciem.

## Workflow follow-up

- Po spełnieniu kryteriów i kontroli koordynator synchronizuje oraz archiwizuje OpenSpec, weryfikuje archiwum i aktualizuje kartę planu.
- Push, merge, wdrożenie i publikacja domeny są osobnym etapem wymagającym przedstawienia konkretnego kandydata i zgody użytkownika.
