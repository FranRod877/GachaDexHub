/**
 * SourceReference — provenance record for any data point.
 * Every important data record must cite at least one source.
 */
import { z } from 'zod';

export const SourceReferenceSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  url: z.url().optional(),
  /** 'official' | 'community' | 'datamine' | 'editorial' */
  sourceType: z.enum(['official', 'community', 'datamine', 'editorial']),
  accessedAt: z.iso.date(),
  /** Game version or patch this source applies to */
  applicableVersion: z.string().optional(),
  notes: z.string().optional(),
  /** Attribution text required by source license */
  attribution: z.string().optional(),
});

export type SourceReference = z.infer<typeof SourceReferenceSchema>;
