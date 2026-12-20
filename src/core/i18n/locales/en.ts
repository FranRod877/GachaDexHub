/**
 * English UI strings.
 * Keys are dot-separated: section.subsection.key
 * Never put game data here; only interface strings.
 */
export const en = {
  site: {
    title: 'GachaDexHub',
    tagline: 'Your gacha reference platform',
    description: 'Structured, sourced game reference for Azur Lane, NIKKE and more.',
  },
  nav: {
    home: 'Home',
    games: 'Games',
    about: 'About',
    sources: 'Sources',
  },
  home: {
    hero_title: 'GachaDexHub',
    hero_subtitle: 'Your gacha reference platform',
    games_section_title: 'Games',
  },
  games: {
    available: 'Available',
    in_development: 'In development',
    planned: 'Coming soon',
    browse: 'Browse',
    azur_lane_wip: 'The Azur Lane module is under development. The character catalog, equipment, and builds will be available soon.',
  },
  character: {
    rarity: 'Rarity',
    faction: 'Faction',
    class: 'Class',
    stats: 'Stats',
    equipment: 'Equipment',
    builds: 'Builds',
    sources: 'Sources',
    last_verified: 'Last verified',
    game_version: 'Game version',
  },
  verification: {
    verified: 'Verified',
    needs_review: 'Needs review',
    conflicting: 'Conflicting sources',
    unverified: 'Unverified',
    sample: 'Sample data',
  },
  common: {
    not_available: 'Not available',
    loading: 'Loading…',
    error: 'Something went wrong',
    empty_results: 'No results found',
    search_placeholder: 'Search…',
    language_label: 'Language',
    sample_banner: 'This is sample data for development purposes only.',
  },
  footer: {
    disclaimer: 'GachaDexHub is an independent reference site. Game assets and trademarks belong to their respective owners.',
    built_with: 'Built with Astro',
  },
} as const;

export type TranslationKeys = typeof en;
