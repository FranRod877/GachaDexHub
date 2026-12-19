# Goddess of Victory: NIKKE Module — Requirements

## Product decision
Study Nikke-DB and adapt compatible components where permitted. Character animation visualizer is required in the first NIKKE module release.

## Requirement 1: Character catalog
- Display NIKKE characters from validated datasets.
- Support text search and filters for verified fields such as manufacturer, class, weapon, element and burst type.
- Provide useful empty, loading and error states.
- Show provenance and verification status.

## Requirement 2: Character details
- Support identity, manufacturer, class, weapon, element, burst type, skills, stats and other fields only when verified data exists.
- Support localized names/descriptions where available.
- Distinguish confirmed game data from editorial build recommendations.
- Show applicable game version and last verification date.

## Requirement 3: Builds and teams
- Support builds, equipment recommendations and team compositions as structured records.
- Each recommendation includes rationale, applicable mode/conditions, verification status and source references.
- Expose source discrepancies; do not silently select a winner.
- Never invent rankings, skill values, gear compatibility or synergies.

## Requirement 4: Visualizer in first module release
- Provide a visualizer for characters with approved, compatible animation assets.
- Identify the actual animation technology (Spine, Live2D or other) before selecting a runtime.
- Provide supported playback controls such as play/pause, reset and available animation/pose selection.
- Lazy-load runtime and large assets.
- Provide static fallback when animation is unavailable or fails.
- Respect reduced-motion preferences; controls must be keyboard accessible.
- Preserve aspect ratio and adapt to mobile and desktop.
- Do not redistribute assets without verified permission.

## Requirement 5: Nikke-DB study and adaptation
- Inspect public repositories and their licenses before implementation.
- Record which components are reused, adapted or independently implemented.
- Preserve required notices and attribution.
- Isolate NIKKE-specific code and animation dependencies from shared core.
- Do not use undocumented/private endpoints or prohibited scraping.

## Requirement 6: Data integrity
- Associate important data with source, access date, verification status and game version.
- Mark sample data explicitly.
- Block unresolved conflicting values from being published as definitive recommendations.
