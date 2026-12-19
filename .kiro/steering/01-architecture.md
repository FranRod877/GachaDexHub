# Architecture Rules

- Use Astro static generation, TypeScript, React islands only when interactivity requires them, Tailwind CSS and Zod.
- GitHub Pages is static hosting. Do not assume server-side runtime, private database, scheduled server process or secure secret storage.
- Use JSON datasets committed to the repository for the MVP.
- Use GitHub Actions for validation, build and deployment.
- Keep shared logic in `src/core`; game-specific logic belongs in `src/modules/<game-id>`.
- Keep game data in `src/data/games/<game-id>`.
- Shared components must consume common typed contracts, not import Azur Lane-specific data.
- Configure Astro `base` for project Pages URLs; do not hardcode root-relative paths that break under a repository subpath.
- Keep secrets out of source code and all client-exposed environment variables.
- Add dependencies only when justified and document why.
