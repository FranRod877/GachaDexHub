# NIKKE Module — Integration and Animation Rules

- NIKKE is a planned first-class game module in GachaDexHub.
- Study the public Nikke-DB codebase and adapt only components that are technically compatible and legally reusable.
- References: https://nikke-db.pages.dev/visualiser ; https://github.com/Nikke-db/nikke-db-vue ; https://github.com/Nikke-db/Nikke-db.github.io ; https://github.com/Nikke-db/spine-web-player-template
- Before copying, porting, bundling or redistributing source code, assets, character art, animation files or data, inspect the exact repository license, file-level notices, third-party dependencies and applicable source terms.
- Public availability is not permission to reuse or redistribute assets.
- Preserve required notices and attribution. Keep provenance records for every reused component or asset.
- If licensing or compatibility is unclear, independently implement the pattern instead of copying it.
- Animation/character visualizer is required in the first NIKKE module release.
- Verify the actual animation technology before implementation. Nikke-DB's archived player template explicitly supports Spine 4.0/4.1; do not call Spine Live2D or assume the formats are interchangeable.
- Build a renderer adapter so animation-specific code stays isolated from the shared GachaDexHub core.
- Lazy-load runtime and large assets. Provide static fallback, accessible controls, reduced-motion support, responsive sizing and graceful error states.
- Never ship copyrighted character/animation assets unless reuse and redistribution permission is verified.
