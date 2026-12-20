/**
 * VerificationStatus — data quality state for any record.
 * Values align with data quality policy in steering/02-data-quality.md
 */
import { z } from 'zod';

export const VerificationStatusSchema = z.enum([
  'verified',
  'needs_review',
  'conflicting',
  'unverified',
  'sample',
]);

export type VerificationStatus = z.infer<typeof VerificationStatusSchema>;

export const VerificationMetaSchema = z.object({
  status: VerificationStatusSchema,
  /** ISO date of last check */
  checkedAt: z.iso.date().optional(),
  /** Game version the check applies to */
  gameVersion: z.string().optional(),
  notes: z.string().optional(),
  /** Source IDs that were checked */
  sourceIds: z.array(z.string()).optional(),
});

export type VerificationMeta = z.infer<typeof VerificationMetaSchema>;
