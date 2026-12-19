# Diseño y arquitectura — GachaDexHub

## 1. Principios
- Premium, moderno, ordenado y orientado a consulta.
- Dark mode como apariencia principal.
- Morado y azul eléctrico como acentos; evitar saturar toda la interfaz.
- Tipografía legible, jerarquía clara y espacios consistentes.
- El contenido y la evidencia deben ser más importantes que los adornos.
- Responsive y accesible.

## 2. Dirección visual
- Fondo: carbón/azul muy oscuro.
- Superficies: tonos ligeramente más claros que el fondo.
- Acentos: violeta y azul eléctrico.
- Estados: verde para verificado, ámbar para revisión, rojo para conflicto.
- Tarjetas de personaje con arte, nombre y metadatos esenciales.
- Evitar animaciones pesadas y efectos que perjudiquen lectura o rendimiento.

## 3. Navegación propuesta
- Inicio
- Juegos
  - Azur Lane
    - Personajes
    - Equipamiento
    - Builds
    - Guías
- Acerca de / Fuentes
- Selector de idioma

No mostrar secciones vacías como si estuvieran completas. Pueden aparecer como “En desarrollo” solo si ayudan a explicar el roadmap.

## 4. Arquitectura técnica
Sitio estático generado en build:
- Astro para páginas y routing estático.
- TypeScript para lógica y modelos.
- React solo para componentes interactivos que lo necesiten.
- Tailwind CSS para sistema visual.
- Zod para validar los JSON en build/CI.
- Datos por juego en archivos JSON versionados.
- GitHub Actions para validar, compilar y desplegar.
- GitHub Pages como hosting.

## 5. Arquitectura modular
Separar:
- `src/core`: navegación, búsqueda compartida, i18n, componentes comunes y utilidades.
- `src/modules/azur-lane`: páginas y lógica específica del juego.
- `src/data/games/azur-lane`: datasets JSON.
- `src/schemas`: contratos y validadores.
- `scripts`: validación, normalización e importación de datos.
- `.github/workflows`: CI y despliegue.

Los componentes compartidos no deben importar datos específicos de Azur Lane directamente. Cada módulo debe entregar datos mediante contratos comunes.

## 6. Datos
Los datos publicados son archivos estáticos. Los procesos de actualización se ejecutan en CI o localmente, no dentro de GitHub Pages.
Pipeline recomendado:
1. Obtener datos solo desde fuentes permitidas y documentadas.
2. Normalizar al esquema interno.
3. Validar estructura y referencias.
4. Comparar cambios con snapshot anterior.
5. Marcar discrepancias para revisión.
6. Publicar solo registros aprobados.
7. Generar historial o changelog.

No depender de scraping frágil ni de endpoints no autorizados. Preferir APIs/documentación oficiales o fuentes comunitarias con permiso y atribución adecuados. Si no existe una fuente fiable, registrar la limitación.

## 7. GitHub Pages
Configurar Astro con `site` y `base` compatibles con el repositorio. El despliegue debe usar GitHub Actions y `actions/deploy-pages`.
Evitar rutas absolutas hardcodeadas que fallen en `https://usuario.github.io/repositorio/`.
Probar enlaces, imágenes y assets bajo el `base` de producción.

## 8. Persistencia
MVP: `localStorage` únicamente para idioma, favoritos y preferencias no sensibles.
No usarlo como base de datos compartida.
No guardar tokens, contraseñas ni datos privados.

## 9. Evolución
Si en el futuro se requieren cuentas, datos dinámicos, sincronización, panel de administración o pagos, evaluar backend gestionado (por ejemplo, Supabase u otra alternativa) y revisar seguridad, costos, privacidad y límites antes de implementarlo.
