# Azur Lane Module — Requirements

## Requirement 1: Character catalog
- THE SYSTEM SHALL display characters from the Azur Lane dataset.
- THE SYSTEM SHALL support text search.
- THE SYSTEM SHALL support filters only for attributes present in the dataset.
- THE SYSTEM SHALL show a useful empty state when no results match.
- THE SYSTEM SHALL not imply that sample records are complete or authoritative.

## Requirement 2: Character detail
- THE SYSTEM SHALL display available identity and classification fields.
- THE SYSTEM SHALL display stats only when supplied and validated.
- THE SYSTEM SHALL display last verification date, game version and source references.
- THE SYSTEM SHALL gracefully omit unavailable fields.

## Requirement 3: Equipment recommendations
- THE SYSTEM SHALL group equipment by slot.
- EACH recommendation SHALL include priority/rank, rationale, verification status and source evidence where available.
- WHEN recommendations conflict, THE SYSTEM SHALL show the conflict or withhold a definitive recommendation.
- THE SYSTEM SHALL not fabricate equipment names, icons or compatibility.

## Requirement 4: Version awareness
- THE SYSTEM SHALL associate records with version metadata where relevant.
- THE SYSTEM SHALL indicate when data is outdated or not yet checked for the current version.
