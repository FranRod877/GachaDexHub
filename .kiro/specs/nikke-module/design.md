# Goddess of Victory: NIKKE Module — Design

## Reference study
- Visualizer: https://nikke-db.pages.dev/visualiser
- Vue application: https://github.com/Nikke-db/nikke-db-vue
- Site/data repository: https://github.com/Nikke-db/Nikke-db.github.io
- Player template: https://github.com/Nikke-db/spine-web-player-template

Do not assume all repositories/assets share one license. Inspect root and nested licenses, notices, package manifests, asset metadata and third-party terms. Produce a licensing/compatibility report before copying code or assets.

## Technical investigation gate
1. Inspect the visualizer source and dependencies.
2. Identify the actual animation technology and file formats.
3. Identify runtime/browser requirements and license obligations.
4. Check compatibility with Astro static generation and GitHub Pages.
5. Present findings and risks before integration.

The requested feature is a character animation visualizer. The user calls it Live2D, but the archived Nikke-DB template says it only supports Spine animations (versions 4.0/4.1). Do not mislabel Spine as Live2D or treat them as interchangeable.

## Proposed routes
- `/games/nikke/` — landing
- `/games/nikke/characters/` — catalog
- `/games/nikke/characters/[slug]/` — profile
- `/games/nikke/visualiser/[slug]/` — character visualizer

All routes/assets must work under the GitHub Pages repository base path.

## Catalog and profile
Use shared GachaDexHub components/contracts where possible. NIKKE-specific fields belong in NIKKE module schemas. Candidate filters: manufacturer, class, weapon, element and burst type; expose only validated fields.

Profile sections may include identity/classification, skills/stats, builds/equipment, team recommendations, visualizer, sources, version and verification status.

## Visualizer architecture
- Isolated NIKKE visualizer component and renderer adapter interface.
- Load verified runtime only on visualizer route or on demand.
- Lazy-load large animation assets; do not load all character assets in catalog/home.
- Static poster/fallback and clear unavailable/error states.
- Accessible playback controls; honor `prefers-reduced-motion`.
- Handle missing files, unsupported formats and load failures.
- Include assets only when reuse rights are documented.
- Test mobile and desktop performance.

## Data pipeline
NIKKE source adapters remain separate from core and Azur Lane adapters. Normalize to canonical NIKKE schemas. Preserve provenance, version, access date and review state. Generate discrepancy reports and do not publish unresolved conflicts.

## First-release boundary
The first NIKKE module release includes visualizer capability, but not necessarily animation for every character. Only publish characters/assets with verified data and permitted assets; otherwise show a static fallback.
