# Design

## Context

Repozytorium na gałęzi `feat/1.0.0/interactive-site-v3` (baza lokalny `master` `f4a198a63de7c568fc4aec8d69416ba140379fb1`) zawiera tylko `README.md` i `.gitignore`. Katalog `szablon/` jest nieśledzonym materiałem użytkownika; nie zmieniać go i nie dodawać do Git. Prototyp v3 zawiera sześć sekcji strony głównej, siedem kategorii i 52 pozycje menu, układ drukowany na cztery strony A4, grafiki botaniczne i dokumentację ruchu. Użytkownik wskazał `szablon/` jako źródło prawdy dla obecnych w nim danych i zasobów, a stare repozytorium jako jedyne źródło braków. `source-data.json` zawiera jeden adres w Poznaniu; stare repozytorium potwierdza ten adres, telefon i linki. Stare `constants.ts` podaje godziny 10–22 codziennie, a `pl.json` 12–22 pn.–sob. i 12–20 w niedzielę. Symbol alergenu `15` w pozycji „Kacang” nie ma objaśnienia na liście 1–13. Prototyp pokazuje także trzy nazwy języków w stopce, ale nie dostarcza kompletnej lokalizacji. Nie przedstawiać tych napisów jako działającego przełącznika.

Źródła: `szablon/README.md`, `DESIGN_SYSTEM.md`, `MOTION_NAVIGATION.md`, `ORIGINAL_ASSETS_MAPPING.md`, `prototype/source-data.json`; [oryginalne stałe](https://github.com/michalskirobert/warung-sumatra/blob/master/src/utils/constants.ts), [polskie treści](https://github.com/michalskirobert/warung-sumatra/blob/master/src/i18n/messages/pl.json). W dokumentacji [Node.js](https://nodejs.org/en/about/previous-releases) linia 26 jest LTS. [Next.js](https://nextjs.org/docs/app/getting-started/css) i [Tailwind](https://tailwindcss.com/docs/installation/framework-guides/nextjs) opisują globalny CSS dla Tailwind 4; [Tailwind Compatibility](https://tailwindcss.com/docs/compatibility) wyklucza Sass jako zalecany preprocesor Tailwind 4.

## Goals / Non-Goals

**Goals:** Serwerowo renderowana, indeksowalna treść i wspólne dane dla ekranu/druku; client components tylko tam, gdzie konieczne są menu mobilne, wyszukiwanie i ruch; bezpośrednie porównanie z makietami mobile/tablet/desktop/A4; mały koszt JS i obrazów.

**Non-Goals:** Migracja starej aplikacji, jej formularza kontaktowego, rezerwacji, zamówień, płatności i bazy danych; publikacja produkcyjna w tej fazie; dodanie niekompletnych wersji językowych; uznanie ilustracji za dokumentalne zdjęcia lokalu.

## Decisions

### Struktura aplikacji i danych

Next.js App Router + TypeScript. Trasy `/`, `/menu`, `/menu/druk` dzielą typowany, lokalny model menu i dane kontaktowe. Rzuty HTML dla treści i druku po stronie serwera; małe wyspy klienta obsługują wyszukiwarkę, nakładkę nawigacyjną i ruch. Dla każdego pola i zasobu najpierw sprawdzić `szablon/`, a tylko brakujące elementy pobrać ze starego repozytorium, zachowując ścieżkę źródła. Nie zastępować wartości z szablonu inną wartością ze starego repozytorium ani nie wymyślać danych; sprzeczności wewnątrz źródeł oznaczyć do decyzji. W runtime aplikacja korzysta z własnego typowanego modelu, bez odczytu `szablon/`. Alternatywa kopiowania wygenerowanego HTML/JS utrwaliłaby duplikację i błędy dostępności prototypu. Dane menu nie są systemem zamówień; dodatki są informacyjne.

Granice warstw: `app/` zawiera wyłącznie segmenty tras, `layout.tsx`, pliki metadanych (`robots.ts`, `sitemap.ts`) i techniczny `globals.css`. Route pages mają pozostać kompozycją widoku i metadanych. UI jest w `components/`, pogrupowanym według odpowiedzialności (`home/`, `layout/`, `menu/`, `motion/`, `navigation/`); współdzielone typy i dane domenowe są w `features/menu/`. Komponenty nie importują kodu z `app/`, a route’y mogą komponować komponenty i dane domenowe z zewnątrz.

### Styl i zasoby

Wszystkie widoki komponować z klas Tailwind CSS 4 i tokenów palety/typografii z `DESIGN_SYSTEM.md`. Zgodnie z decyzją użytkownika jedynym plikiem CSS będzie techniczny `app/globals.css` zawierający wyłącznie `@import "tailwindcss"`; bez ręcznie pisanych reguł CSS, SCSS, CSS Modules i arkuszy komponentowych. Złożony układ A4 sprawdzić na rzeczywistym wydruku; tylko gdy utility classes nie wystarczą, wrócić z konkretnym wyjątkiem do uzgodnienia. Fonty EB Garamond i Inter hostować lokalnie przez `next/font/local`, zachowując licencje. Fotografie i logo pobrać ze starego repozytorium w etapie implementacji, potwierdzić pochodzenie i wymiary, użyć `next/image` dla obrazów JSX; dekoracje z szablonu zachować jako oddzielne zasoby. Zewnętrzne logotypy sprawdzić pod kątem aktualnych zasad marek.

### Ruch i dostępność

Wzorem są makiety i `MOTION_NAVIGATION.md`: sześć rozdziałów minimum `100svh`, naturalny scroll, bez przycinania długiej treści i bez scroll-jackingu. Ruch z progresją scrolla jest dodatkiem po załadowaniu; obliczenia ograniczone do widocznych sekcji i `requestAnimationFrame`, animowane są `transform`/`opacity`. Nie ukrywać treści przed hydratacją. `prefers-reduced-motion` wyłącza paralaksę, ujawnianie i płynne przesunięcia, także po zmianie preferencji podczas sesji. Mobilna nakładka wymaga zarządzania fokusem i Escape, a dolny pasek uwzględnia safe area. Rozwiązanie w prototypowym `interaction.js` jest wskazówką wizualną, nie kodem do bezpośredniego przeniesienia: nie ma pełnej pułapki fokusu ani stanu braku wyników wyszukiwania.

### Menu, druk, SEO i pomiar

Wyszukiwanie obejmuje nazwy i opisy, normalizację polskich znaków i pusty wynik. Linki kategorii zachowują URL/anchor; przycisk drukowania otwiera dedykowaną trasę, a druk korzysta z `window.print` jako progresywnego ulepszenia. Wersję A4 generować z tych samych danych co `/menu`, z podziałami odpornymi na zmianę treści i minimalnym zużyciem tuszu; porównać wynik z czterostronicowym `szablon/Warung_Sumatra_Menu_A4.pdf` i planszą `szablon/previews/menu-print-overview.png`. Przy wzroście treści układ nie może jej ucinać, nawet jeśli liczba stron wymaga ponownego uzgodnienia. Metadane route-specific, kanoniczne URL, Open Graph, `robots.txt`, sitemap i prawdziwe JSON-LD `Restaurant`/`Menu` tylko dla potwierdzonych danych. Nie publikować niepotwierdzonych godzin w UI ani structured data. Obrazy responsywne i odroczone poza LCP, lokalne fonty, minimalny JS. Mierzyć LCP/CLS/INP na kandydacie, mobile i desktop, oraz rozmiar JS; cel dla pomiaru na preview: LCP ≤ 2,5 s, CLS ≤ 0,1, INP ≤ 200 ms w kontrolowanych warunkach, z odnotowaniem konfiguracji pomiaru.

### Odbiór

Developer sprawdza działające strony i interakcje w przeglądarce na 320, 390, 768, 1024 i 1440 px, klawiaturą i dotykiem; porównuje z dostarczonymi preview. Osobny tester sprawdza brak JS, reduced motion, menu, filtrowanie, linki oraz druk A4 na dokładnym kandydacie. Ponieważ zmiana obejmuje wspólny layout, dane i globalny styl, wymagany jest niezależny code review przed publikacją. Koordynator sprawdza dostępność Codex Cloud i środowiska preview przed poleganiem na nim. Żadne dowody z samego statycznego szablonu nie stanowią akceptacji aplikacji.

## Risks / Trade-offs

- [Niezgodne godziny i nieobjaśniony alergen `15`] → rozstrzygnąć konkretne sprzeczności z właścicielem treści; do tego czasu neutralne godziny i brak nieznanego oznaczenia. Inne ceny i alergeny przenieść według wskazanego przez użytkownika porządku źródeł.
- [Techniczny plik CSS dla Tailwind 4] → jeden `app/globals.css` wyłącznie z importem Tailwind, bez dodatkowych reguł; każdą potrzebę wyjątku uzgodnić osobno przed wdrożeniem.
- [Zewnętrzne obrazy/logo nie są jeszcze w repo v2] → pobranie i sprawdzenie źródła w etapie wdrożenia; bez zastępowania ich zdjęciami stockowymi lokalu.
- [Format A4 przy zmianie treści] → test PDF i porównanie stron po zatwierdzeniu danych; brak obcinania ma pierwszeństwo przed sztywną liczbą stron.
- [Ciężkie warstwy i animacje] → ograniczenie JS oraz pomiar CWV na realnym buildzie.
- [Prawa do logo usług] → weryfikacja zasad marek przy wdrożeniu; link tekstowy jest bezpiecznym wariantem, gdy znak nie może być użyty.

## Migration Plan

Nowe repozytorium bez migracji danych. Implementacja i odbiór na gałęzi zadania. Po zatwierdzeniu treści i testów koordynator przygotuje osobny kandydat publikacji z dokładnymi SHA i skutkiem wdrożenia. Rollback to poprzedni deploy/commit, o ile kanał publikacji na to pozwoli; brak zmian w starej stronie do tego momentu.

## Open Questions

- Czy klasy Tailwind wystarczą do wiernego wydruku A4? Zweryfikować na rzeczywistym PDF; ewentualny wyjątek stylowania uzgodnić przed dodaniem reguł.
- Kto rozstrzygnie sprzeczne godziny i znaczenie alergenu `15` przy sosie Kacang? Do decyzji nie publikować konkretnego rozkładu godzin ani nieznanego oznaczenia.

## Release Assignment

- `release.production_version`: brak — nowe repozytorium nie ma wydanej wersji produkcyjnej.
- `release.production_ref`: brak — [zdalne repozytorium](https://github.com/michalskirobert/warung-sumatra-v2) jest puste; brak commitów i GitHub Releases w odczycie z 2026-11-21.
- `release.bump`: initial release (pierwsza wersja produktu, bez porównania semver z istniejącą produkcją).
- `release.stable_target`: `1.0.0`.
- `release.dev_target`: `1.0.0-beta.1`.
- `release.rc_required`: `true` — nowa kompletna strona obejmuje wiele funkcji i wymaga zamrożonego kandydata do końcowych testów przed stabilną publikacją.
- `release.rationale`: świeży projekt i repozytorium; wersja gałęzi `1.0.0` odpowiada pierwszemu planowanemu wydaniu. Nie ma istniejącego wydania DEV, z którym trzeba łączyć zakres.
- Jaki będzie kanoniczny adres domeny i środowisko preview? Wymagane przed finalną konfiguracją metadanych i testami zewnętrznych linków.
