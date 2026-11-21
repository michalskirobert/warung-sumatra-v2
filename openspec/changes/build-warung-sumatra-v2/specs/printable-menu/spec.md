# Spec Delta

## Purpose

Menu do druku daje gościom i obsłudze czytelny dokument A4 zawierający tę samą aktualną ofertę co menu na stronie.

## ADDED Requirements

### Requirement: Wspólna treść menu
Widok drukowany SHALL korzystać z tego samego źródła nazw, cen, opisów, dodatków i alergenów co menu ekranowe.

#### Scenario: Zmiana ceny
- **WHEN** zatwierdzona cena dania zmieni się w źródle danych
- **THEN** menu ekranowe i drukowane pokazują tę samą cenę

### Requirement: Druk A4
Serwis SHALL udostępniać dedykowany widok drukowany, który mieści ofertę na czytelnych stronach A4 bez uciętych pozycji i zbędnych elementów nawigacji.

#### Scenario: Drukowanie
- **WHEN** użytkownik wybierze „Drukuj menu” i otworzy podgląd A4
- **THEN** otrzymuje czterostronicowy układ zgodny z prototypem, z czytelnymi cenami i alergenami

#### Scenario: Bez JavaScript
- **WHEN** użytkownik otworzy adres widoku drukowanego bez JavaScript
- **THEN** treść menu jest dostępna i możliwa do wydrukowania funkcją przeglądarki
