# Spec Delta

## Purpose

Nawigacja pozwala szybko przejść między rozdziałami strony, pełnym menu i kontaktem bez utraty orientacji na różnych rozmiarach ekranu.

## ADDED Requirements

### Requirement: Nawigacja po stronie i podstronach
Serwis SHALL zapewniać działające przejścia między stroną główną, menu i sekcją wizyty, również przy wejściu bezpośrednim na podstronę.

#### Scenario: Przejście z menu do wizyty
- **WHEN** użytkownik wybierze „Odwiedź nas” na stronie menu
- **THEN** trafia do sekcji wizyty strony głównej

### Requirement: Menu mobilne
Na małych ekranach serwis SHALL udostępniać pasek szybkich akcji oraz rozwijane menu z widocznym stanem otwarcia.

#### Scenario: Otwarcie i zamknięcie
- **WHEN** użytkownik otworzy menu i naciśnie Escape lub wybierze pozycję
- **THEN** menu się zamyka, przewijanie wraca i fokus trafia w odpowiednie miejsce

#### Scenario: Fokus w otwartym menu
- **WHEN** menu jest otwarte i użytkownik nawiguje klawiaturą
- **THEN** fokus pozostaje w menu aż do zamknięcia, a ukryta zawartość nie otrzymuje fokusu

### Requirement: Orientacja na stronie
Serwis SHALL wskazywać bieżącą stronę lub sekcję i zapewniać pominięcie nawigacji do głównej treści.

#### Scenario: Nawigacja klawiaturą
- **WHEN** użytkownik przechodzi tabulatorem od początku strony
- **THEN** może użyć linku pomijającego i widzi fokus na elementach interaktywnych
