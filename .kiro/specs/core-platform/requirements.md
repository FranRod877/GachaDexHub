# Core Platform — Requirements

## Requirement 1: Static web foundation
**User story:** As a visitor, I want GachaDexHub to load as a responsive website so I can use it without installing an app.

Acceptance criteria:
- WHEN the site is built, THE SYSTEM SHALL produce static assets deployable to GitHub Pages.
- WHEN hosted under a repository subpath, THE SYSTEM SHALL resolve internal routes and assets correctly.
- THE SYSTEM SHALL provide responsive layouts from 360px width to desktop.
- THE SYSTEM SHALL not require a persistent backend for MVP functionality.

## Requirement 2: Shared game navigation
**User story:** As a player, I want to choose a game so I can browse its reference content.

Acceptance criteria:
- THE SYSTEM SHALL show available game modules and their availability state.
- THE SYSTEM SHALL route to a game module using a stable game identifier.
- THE SYSTEM SHALL allow future modules to be registered without rewriting shared navigation.

## Requirement 3: Localization
- THE SYSTEM SHALL support Spanish and English UI dictionaries.
- WHEN a translation is missing, THE SYSTEM SHALL use a documented fallback.
- THE SYSTEM SHALL persist language preference locally when browser storage is available.

## Requirement 4: Local preferences
- THE SYSTEM SHALL allow local favorites and language preferences.
- THE SYSTEM SHALL not store credentials, payment data or sensitive personal data.
- WHEN local storage is unavailable, THE SYSTEM SHALL continue to function without persistence.

## Requirement 5: Quality
- THE SYSTEM SHALL validate TypeScript and data schemas during CI.
- THE SYSTEM SHALL fail the production build when required data contracts are invalid.
- THE SYSTEM SHALL include tests for critical utilities and data validation.
