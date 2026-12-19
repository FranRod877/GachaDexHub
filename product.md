# Product Brief — GachaDexHub

## 1. Visión
GachaDexHub es una plataforma web de consulta y guías para juegos gacha. Su objetivo es reunir información útil, organizada y fácil de entender: personajes, estadísticas, equipamiento, builds, recomendaciones, fuentes y versiones del juego.

La experiencia debe sentirse como una herramienta de referencia premium, no como un blog desordenado.

## 2. Público objetivo
Jugadores que necesitan consultar rápidamente información confiable para construir equipos y optimizar personajes. La plataforma debe ser comprensible tanto para jugadores nuevos como experimentados.

## 3. Propuesta de valor
- Información estructurada y fácil de buscar.
- Recomendaciones acompañadas de contexto y fuentes.
- Separación clara entre datos confirmados, estimaciones y contenido pendiente de verificar.
- Interfaz en español e inglés.
- Información organizada por juego y versión.

## 4. Decisiones confirmadas
- Web adaptable: escritorio, tablet y móvil.
- Hosting inicial: GitHub Pages.
- Acceso: gratuito durante la primera etapa.
- Datos: híbridos; automatización donde sea viable y validación antes de publicar.
- Idiomas: español e inglés.
- Primer módulo: Azur Lane.
- Juegos futuros: Goddess of Victory: NIKKE, Genshin Impact, Arknights: Endfield, Zenless Zone Zero y Honkai: Star Rail.

## 5. Alcance MVP
### Incluido
- Página de inicio con selección de juegos.
- Navegación por módulos de juego.
- Módulo Azur Lane inicial.
- Catálogo de personajes con búsqueda y filtros básicos.
- Ficha de personaje extensible.
- Secciones para estadísticas, equipamiento y builds.
- Fuentes, fecha de verificación y versión del juego.
- Cambio de idioma español/inglés.
- Diseño responsive y accesible.
- Datos locales en JSON.
- Validación de estructura de datos durante CI/build.
- Despliegue estático a GitHub Pages.

### Fuera del MVP
- Registro e inicio de sesión.
- Sincronización de favoritos entre dispositivos.
- Pagos, suscripciones y funciones Premium.
- Backend propio o API dinámica.
- Editor público de builds.
- Comentarios, comunidad o chat.
- Scraping indiscriminado o importación no autorizada.
- Promesas de datos en tiempo real.

## 6. Modelo de acceso futuro
La primera versión es gratuita y no debe mostrar controles de pago inactivos.
El código debe evitar acoplar el contenido a un sistema de suscripción. En una etapa futura se podrán definir límites y beneficios Free/Premium, después de validar uso, costos y necesidades reales.

## 7. Criterios de éxito inicial
- El sitio se puede abrir desde un enlace público de GitHub Pages.
- Se visualiza correctamente en móvil y escritorio.
- El usuario puede encontrar un personaje mediante búsqueda/filtros.
- Las fichas muestran fuentes y estado de verificación.
- Los datos pueden actualizarse sin reescribir componentes de interfaz.
- Una actualización inválida de datos hace fallar la validación antes del despliegue.
- Agregar un segundo juego no requiere duplicar el núcleo.
