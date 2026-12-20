/**
 * Spanish UI strings.
 * Must mirror the structure of en.ts exactly.
 */
export const es = {
  site: {
    title: 'GachaDexHub',
    tagline: 'Tu plataforma de referencia gacha',
    description: 'Referencia estructurada y documentada para Azur Lane, NIKKE y más.',
  },
  nav: {
    home: 'Inicio',
    games: 'Juegos',
    about: 'Acerca de',
    sources: 'Fuentes',
  },
  home: {
    hero_title: 'GachaDexHub',
    hero_subtitle: 'Tu plataforma de referencia gacha',
    games_section_title: 'Juegos',
  },
  games: {
    available: 'Disponible',
    in_development: 'En desarrollo',
    planned: 'Próximamente',
    browse: 'Explorar',
    azur_lane_wip: 'El módulo de Azur Lane está en desarrollo. El catálogo de personajes, equipamiento y builds estará disponible próximamente.',
  },
  character: {
    rarity: 'Rareza',
    faction: 'Facción',
    class: 'Clase',
    stats: 'Estadísticas',
    equipment: 'Equipamiento',
    builds: 'Builds',
    sources: 'Fuentes',
    last_verified: 'Última verificación',
    game_version: 'Versión del juego',
  },
  verification: {
    verified: 'Verificado',
    needs_review: 'Pendiente de revisión',
    conflicting: 'Fuentes en conflicto',
    unverified: 'Sin verificar',
    sample: 'Datos de muestra',
  },
  common: {
    not_available: 'No disponible',
    loading: 'Cargando…',
    error: 'Algo salió mal',
    empty_results: 'Sin resultados',
    search_placeholder: 'Buscar…',
    language_label: 'Idioma',
    sample_banner: 'Estos son datos de muestra solo para desarrollo.',
  },
  footer: {
    disclaimer: 'GachaDexHub es un sitio de referencia independiente. Los recursos y marcas del juego pertenecen a sus respectivos propietarios.',
    built_with: 'Construido con Astro',
  },
} as const;
