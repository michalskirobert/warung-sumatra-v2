# Design System v3 — Warung Sumatra

## Założenia

Nacisk na **mobile-first** i **immersive storytelling**: pełnoekranowe sceny, wyraźne CTA, dużo powietrza wokół tekstu, wieloplanowe wrażenie tropikalnej doliny. Dekoracje komponują tło, nie zastępują UX. Makieta nie jest finalną aplikacją Next.js.

## Paleta

- `Forest Deep` `#071E17` — tła sekcji, stopka.
- `Forest` `#09291C` — rozdziały narracyjne, zakładki.
- `Rice Paper` `#F9F5E9` — menu, historia, czytelne tło.
- `Heritage Gold` `#E5B76A` — akcenty i CTA na ciemnym tle.
- `Spice Red` `#BB5A3C` — dopiski, ceny, indeksy.
- `Cream Ink` `#F8F4EB` — tekst na ciemnym tle.

## Typografia

EB Garamond (display), Inter (funkcjonalna). Własny hosting; obie rodziny OFL 1.1. Brak zależności od Google Fonts, Adobe Fonts lub CDN w runtime.

## Responsywność

- **360–430 px:** jedna kolumna, dolny pasek trzech akcji, przyklejona wyszukiwarka, kategorie poziomo przewijane. Dekoracje bardziej stonowane, chronią czytelność i oszczędzają miejsce.
- **768–1024 px:** dwukolumnowe sekcje, ograniczone ikony, większe ramy dekoracji. Katalog menu zachowuje wygodną hierarchię.
- **1280–1920 px:** głębsza paralaksa i więcej warstw na brzegach, boczna nawigacja menu, pełnoekranowe kompozycje.

## Interakcja

- Przy przewijaniu sekcje przyciągają się łagodnie — nie blokują naturalnego scrolla; zawartość dłuższa niż ekran nie jest przycinana.
- W sekcji przypraw docelowo przyklejona scena, która zmienia tytuł i głębię przy przewijaniu.
- `prefers-reduced-motion` wyłącza transformacje dekoracji i ruch.
- Ikony marek mają pełne nazwy i etykiety dostępności, nie wyglądają jak abstrakcyjne litery.
- Dekoracje SVG nie tracą ostrości przy żadnej rozdzielczości; duże liście PNG mają kanał alpha i stanowią oddzielny plik.

## Menu do druku

4 strony A4 z cienką wstęgą Minangkabau, pojedynczymi niskokontrastowymi motywami roślinnymi. Tekst i ceny są dominujące; kolor tła jest bliski bieli, by druk zużywał mało tuszu.
