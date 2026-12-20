/**
 * Schema validation tests.
 * Verifies that the Zod schemas accept valid data and reject invalid data.
 */
import { describe, it, expect } from 'vitest';
import { GameModuleSchema } from '../src/schemas/game-module.ts';
import { VerificationMetaSchema } from '../src/schemas/verification.ts';
import { SourceReferenceSchema } from '../src/schemas/source.ts';
import { BaseCharacterSchema } from '../src/schemas/character.ts';

describe('GameModuleSchema', () => {
  it('accepts a valid module', () => {
    const result = GameModuleSchema.safeParse({
      id: 'azur-lane',
      nameEn: 'Azur Lane',
      nameEs: 'Azur Lane',
      status: 'in_development',
      routeBase: 'azur-lane',
    });
    expect(result.success).toBe(true);
  });

  it('accepts a module with accentColor', () => {
    const result = GameModuleSchema.safeParse({
      id: 'azur-lane',
      nameEn: 'Azur Lane',
      nameEs: 'Azur Lane',
      status: 'in_development',
      routeBase: 'azur-lane',
      accentColor: '#38bdf8',
    });
    expect(result.success).toBe(true);
  });

  it('accepts a module without accentColor (optional field)', () => {
    const result = GameModuleSchema.safeParse({
      id: 'some-game',
      nameEn: 'Some Game',
      nameEs: 'Algún juego',
      status: 'planned',
      routeBase: 'some-game',
    });
    expect(result.success).toBe(true);
  });

  it('rejects an ID with uppercase letters', () => {
    const result = GameModuleSchema.safeParse({
      id: 'Azur_Lane',
      nameEn: 'Azur Lane',
      nameEs: 'Azur Lane',
      status: 'available',
      routeBase: 'azur-lane',
    });
    expect(result.success).toBe(false);
  });

  it('rejects an invalid status', () => {
    const result = GameModuleSchema.safeParse({
      id: 'some-game',
      nameEn: 'Some Game',
      nameEs: 'Algún juego',
      status: 'active',   // not in enum
      routeBase: 'some-game',
    });
    expect(result.success).toBe(false);
  });
});

describe('VerificationMetaSchema', () => {
  it('accepts verified status', () => {
    const result = VerificationMetaSchema.safeParse({ status: 'verified' });
    expect(result.success).toBe(true);
  });

  it('accepts sample status with optional fields', () => {
    const result = VerificationMetaSchema.safeParse({
      status: 'sample',
      checkedAt: '2025-01-01',
      gameVersion: '1.0',
    });
    expect(result.success).toBe(true);
  });

  it('rejects an unknown status', () => {
    const result = VerificationMetaSchema.safeParse({ status: 'approved' });
    expect(result.success).toBe(false);
  });
});

describe('SourceReferenceSchema', () => {
  it('accepts a minimal source', () => {
    const result = SourceReferenceSchema.safeParse({
      id: 'src-001',
      name: 'Official Wiki',
      sourceType: 'official',
      accessedAt: '2025-06-01',
    });
    expect(result.success).toBe(true);
  });

  it('rejects an invalid sourceType', () => {
    const result = SourceReferenceSchema.safeParse({
      id: 'src-002',
      name: 'Some Source',
      sourceType: 'blog',
      accessedAt: '2025-06-01',
    });
    expect(result.success).toBe(false);
  });

  it('rejects a malformed accessedAt date', () => {
    const result = SourceReferenceSchema.safeParse({
      id: 'src-003',
      name: 'Some Source',
      sourceType: 'community',
      accessedAt: 'June 1 2025',  // not ISO
    });
    expect(result.success).toBe(false);
  });
});

describe('BaseCharacterSchema', () => {
  it('accepts a minimal character', () => {
    const result = BaseCharacterSchema.safeParse({
      id: 'sample-char',
      gameId: 'azur-lane',
      names: { en: 'Sample Character' },
      verification: { status: 'sample' },
    });
    expect(result.success).toBe(true);
  });

  it('rejects a character with no locale in names', () => {
    const result = BaseCharacterSchema.safeParse({
      id: 'bad-char',
      gameId: 'azur-lane',
      names: {},
      verification: { status: 'sample' },
    });
    expect(result.success).toBe(false);
  });

  it('rejects an ID with spaces', () => {
    const result = BaseCharacterSchema.safeParse({
      id: 'my char',
      gameId: 'azur-lane',
      names: { en: 'My Char' },
      verification: { status: 'sample' },
    });
    expect(result.success).toBe(false);
  });
});
