# Spec Delta

## Purpose

Ruch wspiera opowieść wizualną bez utrudniania czytania, przewijania, obsługi klawiaturą ani korzystania z urządzeń mobilnych.

## ADDED Requirements

### Requirement: Animacje jako ulepszenie
Serwis SHALL prezentować pełną treść i podstawowe interakcje bez animacji i bez JavaScript; animacje SHALL nie blokować przewijania ani interakcji.

#### Scenario: Wyłączony JavaScript
- **WHEN** użytkownik otworzy stronę przy wyłączonym JavaScript
- **THEN** może czytać rozdziały, przejść do menu oraz użyć linków kontaktowych

### Requirement: Preferencja ograniczonego ruchu
Serwis SHALL respektować `prefers-reduced-motion`, wyłączając paralaksę, przesunięcia i animowane ujawnianie treści.

#### Scenario: Ograniczony ruch
- **WHEN** system użytkownika zgłasza ograniczenie ruchu
- **THEN** tekst i obrazy pozostają widoczne bez animacji oraz bez zmiany ich kolejności

### Requirement: Czytelność i dostępność interakcji
Treść i kontrolki SHALL zachowywać czytelność, kontrast, widoczny fokus oraz obsługę dotykową i klawiaturową na wspieranych szerokościach.

#### Scenario: Wąski ekran
- **WHEN** użytkownik otworzy stronę przy szerokości 320 px i powiększy tekst
- **THEN** treść nie zostaje zasłonięta przez dekoracje ani dolną nawigację, a poziome przewijanie strony nie jest wymagane

#### Scenario: Dekoracje
- **WHEN** czytnik ekranu odczytuje stronę
- **THEN** dekoracyjne grafiki nie są ogłaszane jako treść, a fotografie potraw mają odpowiednie opisy
