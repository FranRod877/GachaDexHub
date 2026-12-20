/**
 * Game module registry — the single source of truth for available games.
 * Add a new game here when a new module is ready; never import module-specific
 * data into shared components directly.
 */
import type { GameModule } from '../../schemas/game-module.ts';

export const GAME_REGISTRY: GameModule[] = [
  {
    id: 'azur-lane',
    nameEn: 'Azur Lane',
    nameEs: 'Azur Lane',
    descriptionEn: 'Naval warfare strategy game featuring anthropomorphic warships.',
    descriptionEs: 'Juego de estrategia naval con personajes basados en barcos de guerra.',
    coverImage: undefined,
    // Sky-blue accent matching Azur Lane's naval identity
    accentColor: '#38bdf8',
    status: 'in_development',
    routeBase: 'azur-lane',
  },
  {
    id: 'nikke',
    nameEn: 'Goddess of Victory: NIKKE',
    nameEs: 'Goddess of Victory: NIKKE',
    descriptionEn: 'Post-apocalyptic third-person shooter RPG.',
    descriptionEs: 'RPG de acción en tercera persona en un mundo post-apocalíptico.',
    coverImage: undefined,
    // Rose/pink accent matching NIKKE's visual identity
    accentColor: '#f43f5e',
    status: 'planned',
    routeBase: 'nikke',
  },
];

/** Look up a module by its stable ID */
export function getGameModule(id: string): GameModule | undefined {
  return GAME_REGISTRY.find((g) => g.id === id);
}
