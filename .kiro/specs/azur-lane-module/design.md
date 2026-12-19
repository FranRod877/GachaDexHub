# Azur Lane Module — Design

## Scope
Build the first game module on top of the shared platform. Start with a small, explicitly labelled sample dataset and complete the data pipeline before claiming comprehensive coverage.

## Data model (initial proposal)
Character:
- id: stable slug or source-independent identifier
- names: localized object (ja, en, zh where available; es optional)
- rarity, faction, hullType/class where available
- image: optional asset reference with license/source metadata
- stats: optional structured values
- equipmentSlots: list of slot definitions
- version: applicable game version/snapshot
- verification: status, checkedAt, notes
- sources: list of SourceReference IDs

Equipment:
- id
- names/localized labels
- equipmentType/slot
- icon: optional licensed/approved asset reference
- verification
- sources

Build:
- id, characterId, title/localized title
- equipment recommendations by slot
- priority and rationale
- use-case/conditions
- applicable version
- verification and sources

SourceReference:
- id, name, url, sourceType, accessedAt, applicableVersion, notes, reuse/attribution notes

Do not assume every field is available for every character. Validate required identity fields; allow partial stats and incomplete translations.

## Pages
- Azur Lane overview
- Character catalog with search/filter
- Character detail page with stats, gear slots, build notes and sources

## Visual behavior
Use the shared dark design system. Character art must preserve aspect ratio and include fallback treatment. Do not hotlink or redistribute artwork until rights and source terms are understood; use placeholders where necessary.

## Data pipeline
Keep source adapters isolated under `scripts/sources/`. Normalize into canonical JSON. Generate a report of new/changed/conflicting records. Only verified/approved records are eligible for public recommendations. Keep raw imports out of public client bundles unless needed.

## Initial content
Create a tiny sample dataset only to exercise the UI. Mark all sample records with verification status `sample`, and include a visible development/sample indicator. Do not invent plausible-looking detailed builds.
