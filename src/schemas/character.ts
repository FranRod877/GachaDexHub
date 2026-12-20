/**
 * Character — shared base contract for characters across all game modules.
 * Game-specific fields are added in module schemas that extend this base.
 */
import { z } from 'zod';
import { VerificationMetaSchema } from './verification.ts';

/** Localized string: at least one locale required */
export const LocalizedStringSchema = z.object({
  en: z.string().optional(),
  es: z.string().optional(),
  ja: z.string().optional(),
  zh: z.string().optional(),
}).refine(
  (obj) => Object.values(obj).some((v) => v !== undefined),
  'At least one locale must be provided',
);

export const ImageAssetSchema = z.object({
  path: z.string().min(1),
  alt: z.string().optional(),
  /** Source/license info required before including any asset */
  sourceId: z.string().optional(),
  verified: z.boolean().default(false),
});

export const BaseCharacterSchema = z.object({
  /** Stable slug, unique within a game module */
  id: z.string().regex(/^[a-z0-9-]+$/, 'ID must be lowercase kebab-case'),
  /** Game module this character belongs to */
  gameId: z.string().min(1),
  names: LocalizedStringSchema,
  rarity: z.string().optional(),
  image: ImageAssetSchema.optional(),
  verification: VerificationMetaSchema,
  /** Source IDs from the shared sources registry */
  sourceIds: z.array(z.string()).default([]),
});

export type LocalizedString = z.infer<typeof LocalizedStringSchema>;
export type ImageAsset = z.infer<typeof ImageAssetSchema>;
export type BaseCharacter = z.infer<typeof BaseCharacterSchema>;
