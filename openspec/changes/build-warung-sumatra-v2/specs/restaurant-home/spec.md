# Spec Delta

## Purpose

Strona główna przedstawia restaurację, kuchnię i najważniejsze informacje potrzebne do wybrania dania oraz zaplanowania wizyty.

## ADDED Requirements

### Requirement: Główna narracja restauracji
Strona główna SHALL udostępniać sześć rozdziałów z prototypu: otwarcie, historia, specjalności, przyprawy, odkrywanie menu i wizyta.

#### Scenario: Odczyt strony
- **WHEN** użytkownik otworzy stronę główną na telefonie lub komputerze
- **THEN** wszystkie rozdziały są dostępne w logicznej kolejności i żaden długi tekst nie jest przycięty

### Requirement: Prawdziwe dane i obrazy
Strona SHALL prezentować dane i zasoby z `szablon/`, uzupełniając braki wyłącznie oryginalnym logo, zdjęciami potraw i danymi ze wskazanego starego repozytorium; dekoracje SHALL być odróżnialne od fotografii lokalu.

#### Scenario: Oglądanie potraw
- **WHEN** użytkownik ogląda sekcję specjalności
- **THEN** fotografia dania pochodzi z oryginalnego zasobu i ma opis zgodny z rzeczywistą zawartością

#### Scenario: Sprzeczne godziny
- **WHEN** dostępne pliki źródłowe podają sprzeczne godziny otwarcia
- **THEN** strona nie podaje konkretnego rozkładu godzin jako aktualnego

### Requirement: Kontakt i usługi zewnętrzne
Strona SHALL oferować działające linki do telefonu, mapy, mediów społecznościowych oraz usług dostawy z czytelną nazwą celu.

#### Scenario: Przejście do usługi
- **WHEN** użytkownik wybierze link do mapy lub usługi dostawy
- **THEN** otwiera się właściwy adres z danych źródłowych

### Requirement: Wyszukiwalność strony
Strona SHALL udostępniać tytuł, opis, kanoniczny adres, dane dla podglądu społecznościowego i indeksowalną treść zgodną z faktyczną ofertą.

#### Scenario: Pobranie bez JavaScript
- **WHEN** robot lub użytkownik pobiera HTML strony bez wykonywania JavaScript
- **THEN** podstawowa treść, nawigacja i metadane są dostępne
