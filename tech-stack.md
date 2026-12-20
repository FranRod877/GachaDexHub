# Stack técnico propuesto

## Base
- Astro: generación estática y routing.
- TypeScript: tipado estricto.
- React: islas interactivas cuando sean necesarias; no convertir toda la web en SPA sin motivo.
- Tailwind CSS: estilos y diseño responsive.
- Zod: validación de datasets.
- Vitest: pruebas unitarias.
- Playwright: pruebas end-to-end básicas, si el entorno de CI lo permite.

## Hosting y CI
- GitHub repository.
- GitHub Pages.
- GitHub Actions.
- Node LTS soportado por la versión de Astro elegida.
- Dependencias fijadas mediante lockfile.

## Reglas de implementación
- Usar versiones estables compatibles al iniciar el proyecto; no copiar versiones antiguas sin verificar.
- No añadir librerías si una solución simple del stack ya cubre la necesidad.
- No introducir backend en el MVP.
- No usar secretos en variables `PUBLIC_*` ni en código cliente.
- Documentar toda integración externa y sus límites.
- Evitar acoplar el proyecto a un proveedor de autenticación/pagos antes de que exista ese requisito.

## Estructura sugerida
```text
GachaDexHub/
├─ .github/workflows/
├─ .kiro/
│  ├─ steering/
│  └─ specs/
├─ public/
├─ scripts/
├─ src/
│  ├─ components/
│  ├─ core/
│  │  └─ i18n/          # Localization dictionaries (es, en) and helpers
│  ├─ data/games/azur-lane/
│  ├─ layouts/
│  ├─ modules/azur-lane/
│  ├─ pages/
│  ├─ schemas/
│  └─ styles/
├─ tests/
├─ astro.config.mjs
├─ package.json
├─ tsconfig.json
└─ README.md
```
