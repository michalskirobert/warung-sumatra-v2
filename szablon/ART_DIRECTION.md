# Art direction v3 — poczuj Sumatrę, nie tylko zieleń

Projekt ma łączyć współczesną typografię redakcyjną z żywymi organicznymi formami: realną roślinnością, przyprawami i architekturą Minangkabau. Dekoracje są **samodzielnymi zasobami**, a nie fragmentami jednej planszy.

| Obszar | Główne dekoracje | Efekt projektowy |
| --- | --- | --- |
| Home / Hero | `banana-rainforest-foliage.png`, `palm-frond.svg`, `rainforest-canopy.svg`, `rafflesia-sumatra.svg`, `minangkabau-tapestry.svg` | Wrażenie wejścia do doliny w tropikalnej Sumat­rze, wieloplanowość |
| Historia | `banana-leaves.svg`, `fern-frond.svg`, `frangipani.svg`, `turmeric-galangal.svg` | Lżejsza scena na pergaminowym tle; detal roślinny równoważy tekst |
| Specjalności | `fern-frond.svg`, `red-chilies.svg`, `minangkabau-tapestry.svg` | Przyprawy wzdłuż krawędzi, bez zasłaniania oryginalnych zdjęć potraw |
| Rempah / Ritual | `lemongrass-bundle.svg`, `star-anise.svg`, `pepper-vine.svg`, `red-chilies.svg` | Przypięta warstwa składników, zmiana tekstu podczas przewijania |
| Odkrywaj menu | `banana-leaves.svg`, `rafflesia-sumatra.svg`, `minangkabau-tapestry.svg` | Subtelne tło kierujące uwagę do listy kategorii |
| Wizyta i kontakt | `banana-rainforest-foliage.png`, `lemongrass-bundle.svg`, `frangipani.svg` | Botaniczna rama wokół danych i marek |
| Pełne menu | Unikalny element dla każdej z 7 kategorii; przerywnik z `lemongrass-bundle.svg`, `red-chilies.svg`, `turmeric-galangal.svg` | Katalog bardziej dopracowany, bez zakłócania czytelności |
| Druk | Motyw liścia w bardzo niskiej przezroczystości + wąska wstęga Minangkabau | Niska ilość tuszu, czytelny układ A4 |

## Autentyczność motywów

- **Rafflesia arnoldii** to ikoniczny kwiat tropikalnych lasów Sumatry, występujący również na Borneo. Jest tu symbolem flory, **nie składnikiem potrawy**.
- **Rumah Gadang** i elementy dekoracyjne inspirowane tkactwem Minangkabau są powiązane z Zachodnią Sumatrą. Wzory SVG stanowią autorską interpretację, a nie reprodukcję konkretnej tkaniny.
- Trawa cytrynowa (*serai/sereh*), galangal, chili, pieprz oraz anyż ilustrują kuchnię regionu i szerzej Indonezji.

## Zasady nakładania warstw

- Tekst nigdy nie pojawia się bezpośrednio na kontrastowych kwiatach lub liściach; obok tekstu stosujemy gradację i warstwę przyciemniającą.
- Na mobile jest mniej elementów i mniejsze krycie; na desktopie możliwe niezależne przesunięcie w osi Y.
- Dekoracje mają `pointer-events:none` i `aria-hidden=true`, nie zwiększają powierzchni klikalnych i nie zaburzają odczytu ekranu.
- Wszystkie ikony social i dostaw są etykietowane nazwą marki; nie są dekoracją, tylko elementem nawigacyjnym.
