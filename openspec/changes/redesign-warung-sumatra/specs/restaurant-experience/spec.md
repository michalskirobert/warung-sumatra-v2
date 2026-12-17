# Spec Delta

## ADDED Requirements

### Requirement: Contemporary restaurant identity
The screen interface SHALL use a consistent contemporary typographic hierarchy, authentic food photography and restrained botanical accents. It SHALL retain the existing PL/EN/ID content and six home chapters.

#### Scenario: Small screen
- WHEN a guest opens the site on a 320px or wider viewport
- THEN content and navigation are usable without horizontal page overflow.

### Requirement: Interactive catalogue
The menu SHALL render all catalogue content on the server and progressively enhance category selection using the URL fragment. Search SHALL include all categories. Prices SHALL remain sourced from the shared catalogue.

#### Scenario: Category selection
- WHEN a guest chooses a category with JavaScript enabled
- THEN the selected category is displayed, the URL reflects the selection and the category content enters with a restrained animation unless reduced motion is enabled.

#### Scenario: No JavaScript
- WHEN a guest disables JavaScript
- THEN every category and its items remain readable and native anchors remain navigable.

#### Scenario: History
- WHEN a guest uses browser back or forward
- THEN category selection reflects the URL fragment.
