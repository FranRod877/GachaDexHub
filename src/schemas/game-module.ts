/**
 * GameModule — registry entry for a game module.
 * Shared navigation reads this contract; never import game-specific data here.
 */
import { z } from 'zod';

export const GameModuleStatusSchema = z.enum([
  'available',
  'in_development',
  'planned',
]);

export const GameModuleSchema = z.object({
  /** Stable slug used in URL paths: e.g. "azur-lane" */
  id: z.string().regex(/^[a-z0-9-]+$/, 'ID must be lowercase kebab-case'),
  /** Display name in English */
  nameEn: z.string().min(1),
  /** Display name in Spanish */
  nameEs: z.string().min(1),
  /** Short description shown on game cards */
  descriptionEn: z.string().optional(),
  descriptionEs: z.string().optional(),
  /** Path to cover/thumbnail image under public/ — only set when rights are verified */
  coverImage: z.string().optional(),
  /**
   * CSS color used for the card's visual fallback when no coverImage is available.
   * Must be a valid CSS color value. Purely presentational; not shown as game data.
   */
  accentColor: z.string().optional(),
  status: GameModuleStatusSchema,
  /** Route segment: /games/{routeBase}/ */
  routeBase: z.string().regex(/^[a-z0-9-]+$/),
});

export type GameModuleStatus = z.infer<typeof GameModuleStatusSchema>;
export type GameModule = z.infer<typeof GameModuleSchema>;
