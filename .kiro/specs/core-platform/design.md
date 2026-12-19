# Core Platform — Design

## Technical approach
Astro static site with TypeScript. React islands are reserved for interactive catalog controls if Astro components alone are insufficient. Tailwind CSS implements design tokens. Zod validates static datasets.

## Main routes
- `/` — home
- `/games/` — game directory
- `/games/azur-lane/` — Azur Lane landing
- `/games/azur-lane/characters/` — character catalog
- `/games/azur-lane/characters/[slug]/` — character detail

Ensure the route strategy works with GitHub Pages and Astro's configured `base`.

## Shared components
- SiteHeader
- MainNavigation
- LanguageSwitcher
- GameCard
- SearchInput
- FilterPanel
- CharacterCard
- VerificationStatus
- SourceList
- EmptyState
- SiteFooter

## Shared contracts
Define typed interfaces and Zod schemas for GameModule, Character, Equipment, Build, SourceReference and VersionMetadata. Keep optional fields optional and render gracefully.

## State
Use URL query parameters for shareable catalog filters where practical. Use localStorage only for favorites and language preference. Avoid global state libraries unless complexity justifies one.

## Deployment
GitHub Actions should:
1. check out repository;
2. install dependencies from lockfile;
3. run data validation;
4. run typecheck/lint/tests;
5. build Astro;
6. upload static artifact;
7. deploy to GitHub Pages.

Use least-privilege workflow permissions and official Pages deployment actions.
