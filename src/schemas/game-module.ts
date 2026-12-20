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
  /** Path to cover/thumbnail image under public/ */
  coverImage: z.string().optional(),
  status: GameModuleStatusSchema,
  /** Route segment: /games/{routeBase}/ */
  routeBase: z.string().regex(/^[a-z0-9-]+$/),
});

export type GameModuleStatus = z.infer<typeof GameModuleStatusSchema>;
export type GameModule = z.infer<typeof GameModuleSchema>;
