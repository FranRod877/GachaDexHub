# Requisitos — GachaDexHub MVP

## Requisitos funcionales

### FR-01 Inicio
Mostrar identidad de GachaDexHub, juegos disponibles y acceso a las secciones principales.

### FR-02 Módulos de juego
Cada juego debe ser un módulo independiente que use contratos de datos y componentes compartidos.

### FR-03 Catálogo de personajes
En Azur Lane, mostrar un listado de personajes con nombre, imagen cuando exista una fuente válida, rareza, tipo/clase y atributos de filtro disponibles.

### FR-04 Búsqueda y filtros
Permitir búsqueda por nombre y filtros por atributos presentes en los datos. Los filtros no deben ofrecer opciones sin datos.

### FR-05 Ficha de personaje
Cada ficha puede mostrar:
- nombre localizado;
- identificadores internos estables;
- rareza, facción, clase y tipo cuando estén disponibles;
- estadísticas y atributos;
- equipamiento recomendado por ranura;
- builds o configuraciones;
- notas y condiciones de uso;
- fuentes, fecha de verificación y versión aplicable.

### FR-06 Equipamiento
Cada recomendación de equipamiento debe incluir identificador, ranura, prioridad, explicación breve y evidencia/fuente. No inventar nombres, imágenes ni compatibilidades.

### FR-07 Idiomas
La interfaz debe admitir español e inglés. Los datos pueden tener traducciones parciales; si falta una traducción, mostrar fallback explícito y consistente, sin romper la página.

### FR-08 Estado de verificación
Cada entidad o recomendación debe poder indicar `verified`, `needs_review`, `conflicting` o `unverified`.

### FR-09 Fuentes
Registrar para cada dato relevante: nombre de fuente, URL, tipo, fecha de consulta, versión/alcance y notas. Las URLs externas deben abrirse de forma segura.

### FR-10 Versionado
Los datos deben asociarse a una versión o snapshot del juego cuando corresponda. No mezclar datos de versiones diferentes sin indicarlo.

### FR-11 Preferencias locales
Se permite guardar idioma y favoritos localmente en el navegador. No almacenar información sensible.

### FR-12 Módulos futuros
La estructura debe permitir añadir otros juegos sin modificar la lógica específica de Azur Lane dentro del núcleo compartido.

## Requisitos no funcionales
- Responsive desde 360 px de ancho.
- Accesibilidad básica: navegación por teclado, contraste legible, etiquetas y estados visibles.
- Rendimiento: carga inicial razonable; evitar cargar catálogos completos de juegos no visitados.
- SEO básico para páginas estáticas.
- TypeScript estricto.
- Validación de datos en CI.
- Build reproducible.
- Errores y estados vacíos comprensibles.
- No exponer secretos ni claves privadas.
- Cumplir licencias, términos de uso y atribución de fuentes/activos.

## Reglas de integridad de datos
1. Nunca inventar estadísticas, equipo, imágenes, enlaces ni fuentes.
2. Diferenciar dato confirmado de recomendación editorial.
3. Si fuentes fiables discrepan, marcar `conflicting` y no elegir silenciosamente una cifra.
4. Registrar fecha de consulta y versión del juego.
5. Conservar el origen del dato y el historial de cambios.
6. No automatizar la publicación de datos dudosos.
7. Los datos de demostración deben estar etiquetados como `sample` y no presentarse como guía definitiva.

## Criterios de aceptación MVP
- La app compila y despliega como sitio estático en GitHub Pages.
- Rutas internas funcionan bajo el subdirectorio del repositorio.
- La búsqueda encuentra los registros cargados.
- Fichas y filtros funcionan en móvil y escritorio.
- El selector de idioma cambia textos de interfaz.
- Cada recomendación visible tiene estado y fuente o está claramente marcada como muestra.
- La validación detecta campos obligatorios ausentes y referencias rotas.
