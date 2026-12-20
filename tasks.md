# Roadmap y tareas

> **Fuente de verdad principal para el seguimiento del proyecto.**
> Las tareas de cada especificación en `.kiro/specs/*/tasks.md` amplían el detalle de cada fase,
> pero este archivo es el checklist oficial de progreso. Marcar aquí solo cuando la tarea esté verificada.

## Fase 0 — Preparación
- [ ] Crear repositorio GitHub `GachaDexHub`.
- [ ] Crear proyecto local y abrirlo en Kiro.
- [ ] Revisar Steering y especificaciones.
- [ ] Confirmar nombre, logo provisional y dominio/ruta de Pages.
- [ ] Crear `README` de desarrollo.

## Fase 1 — Núcleo web
- [x] Inicializar Astro + TypeScript.
- [x] Configurar Tailwind y tokens de diseño.
- [x] Configurar `site` y `base` para GitHub Pages.
- [x] Crear layout responsive, header, navegación y footer.
- [x] Implementar selector ES/EN.
- [x] Crear página inicial con tarjetas de juegos.
- [x] Configurar lint, typecheck y build.
- [x] Añadir workflow CI.

## Fase 2 — Contratos de datos
- [x] Definir schemas Zod para juego, personaje, equipo, build y fuente.
- [ ] Crear dataset de muestra marcado claramente.
- [ ] Implementar validador de JSON.
- [x] Comprobar IDs únicos y referencias válidas.
- [x] Añadir metadatos de versión y fecha de verificación.
- [x] Añadir pruebas unitarias de schemas.

## Fase 3 — Módulo Azur Lane
- [ ] Crear página de catálogo.
- [ ] Implementar búsqueda y filtros.
- [ ] Crear ficha de personaje.
- [ ] Crear presentación de estadísticas.
- [ ] Crear ranuras y recomendaciones de equipamiento.
- [ ] Mostrar explicación, estado y fuentes.
- [ ] Añadir estado vacío y errores.
- [ ] Probar responsive y navegación por teclado.

## Fase 4 — Flujo editorial y automatización
- [ ] Crear registro de fuentes permitidas.
- [ ] Diseñar importadores separados por fuente.
- [ ] Implementar normalización.
- [ ] Implementar comparación con snapshot previo.
- [ ] Detectar discrepancias y generar reporte.
- [ ] Exigir revisión antes de publicar datos conflictivos.
- [ ] Documentar proceso para actualizar datasets.

## Fase 5 — Publicación
- [ ] Configurar GitHub Pages desde GitHub Actions.
- [ ] Ejecutar validación y build en CI.
- [ ] Publicar solo si todas las comprobaciones pasan.
- [ ] Probar URL de producción y rutas bajo subpath.
- [ ] Revisar SEO, accesibilidad y rendimiento.

## Fase 6 — Después del MVP
- [ ] Completar catálogo de Azur Lane con fuentes verificadas.
- [ ] Añadir NIKKE como segundo módulo, incluyendo visualizador animado en su primera versión tras verificar tecnología, licencias y compatibilidad.
- [ ] Evaluar backend solo si se necesitan cuentas/sincronización.
- [ ] Definir Free/Premium después de validar demanda.
- [ ] Evaluar dominio personalizado.

## Regla de ejecución
Kiro debe trabajar una fase a la vez. Antes de comenzar una fase, explicar el objetivo y los archivos que modificará. Al terminar, ejecutar pruebas y resumir cambios, resultados y pendientes. No marcar tareas como completadas si no se verificaron.
