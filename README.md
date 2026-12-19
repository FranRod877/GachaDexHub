# GachaDexHub — paquete inicial para Kiro

Este paquete contiene la definición inicial del producto, decisiones técnicas, reglas permanentes de desarrollo (Steering) y especificaciones para construir el núcleo y el primer módulo de juego: Azur Lane.

## Decisiones confirmadas
- Plataforma: web adaptable a PC, tablet y móvil.
- Hosting inicial: GitHub Pages.
- Acceso: gratuito inicialmente; sin pagos ni Premium en la primera versión.
- Datos: sistema híbrido con automatización, validación y revisión humana.
- Idiomas de interfaz: español e inglés.
- Primer módulo: Azur Lane.
- Diseño: oscuro, premium, morado y azul eléctrico, con buena legibilidad.

## Cómo empezar
1. Crea un repositorio nuevo en GitHub llamado `GachaDexHub`.
2. Descarga y descomprime este paquete dentro de una carpeta local del proyecto.
3. Abre esa carpeta desde Kiro.
4. Revisa primero `.kiro/steering/` y `.kiro/specs/`.
5. En Kiro, abre la especificación `core-platform` y solicita que revise los requisitos y el diseño antes de implementar.
6. Ejecuta las tareas por fases, no todas de una sola vez.
7. Publica en GitHub Pages solo después de que pasen las comprobaciones de build y enlaces.

## Importante sobre GitHub Pages
GitHub Pages aloja archivos estáticos. No ofrece por sí mismo un servidor Node/Python persistente, una base de datos privada, autenticación segura ni procesos programados dentro de la web.
Por eso, la primera versión usa:
- sitio estático generado durante el build;
- datos JSON versionados en el repositorio;
- GitHub Actions para build, validación y despliegue;
- almacenamiento local del navegador solo para preferencias no sensibles.

No guardar secretos, claves privadas, credenciales ni datos personales en el frontend o en el repositorio. Si más adelante se necesitan cuentas, sincronización entre dispositivos, pagos o una API dinámica, se evaluará un servicio backend gestionado por separado.

## Alcance de la primera versión
La primera entrega debe ser una base funcional y navegable, no una base de datos ficticiamente completa. Debe incluir datos de muestra claramente identificados, estructura extensible y herramientas para añadir contenido verificado.

## Archivos principales
- `product.md`: visión, usuarios y alcance.
- `requirements.md`: requisitos funcionales y no funcionales.
- `design.md`: arquitectura y experiencia visual.
- `tech-stack.md`: tecnologías y decisiones.
- `tasks.md`: roadmap de implementación.
- `.kiro/steering/`: reglas permanentes para Kiro.
- `.kiro/specs/core-platform/`: especificación del núcleo.
- `.kiro/specs/azur-lane-module/`: especificación del primer módulo.
