# Spec Delta

## Purpose

Katalog przedstawia pełną ofertę restauracji z czytelnymi cenami, dodatkami i alergenami oraz pozwala szybko znaleźć danie.

## ADDED Requirements

### Requirement: Pełna oferta
Menu SHALL przedstawiać siedem kategorii i wszystkie 52 pozycje z `szablon/`, a brakujące dane pobierać wyłącznie ze wskazanego starego repozytorium, wraz z cenami, opisami, dodatkami oraz znanymi oznaczeniami alergenów tam, gdzie występują.

#### Scenario: Przeglądanie kategorii
- **WHEN** użytkownik otworzy pełne menu
- **THEN** widzi siedem kategorii, pozycje i odpowiadające im dodatki oraz objaśnienie alergenów

#### Scenario: Brakujące i sprzeczne dane
- **WHEN** pole nie występuje w `szablon/` albo oznaczenie alergenu nie ma objaśnienia w źródłach
- **THEN** brakujące pole pochodzi ze starego repozytorium, a nieznane oznaczenie pozostaje wstrzymane do wyjaśnienia, bez wymyślania wartości

### Requirement: Wyszukiwanie dań
Menu SHALL filtrować po nazwie i opisie dania bez rozróżniania wielkości liter i polskich znaków, zachowując możliwość powrotu do pełnej listy.

#### Scenario: Pasujące wyniki
- **WHEN** użytkownik wpisze fragment nazwy lub opisu
- **THEN** widzi pasujące pozycje w ich kategoriach, a pozostałe pozycje są ukryte

#### Scenario: Brak wyników
- **WHEN** wyszukiwanie nie pasuje do żadnej pozycji
- **THEN** użytkownik otrzymuje czytelną informację i może wyczyścić zapytanie

### Requirement: Nawigacja kategorii
Menu SHALL udostępniać przejścia do każdej kategorii i pokazywać bieżącą kategorię podczas przewijania.

#### Scenario: Przejście do kategorii
- **WHEN** użytkownik wybierze kategorię
- **THEN** przechodzi do odpowiadającej sekcji bez zasłonięcia jej nagłówka
