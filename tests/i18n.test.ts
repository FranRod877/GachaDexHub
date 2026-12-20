/**
 * i18n helper tests.
 */
import { describe, it, expect } from 'vitest';
import { useTranslations, DEFAULT_LOCALE } from '../src/core/i18n/index.ts';

describe('useTranslations', () => {
  it('returns Spanish string for es locale', () => {
    const t = useTranslations('es');
    expect(t('nav.home')).toBe('Inicio');
  });

  it('returns English string for en locale', () => {
    const t = useTranslations('en');
    expect(t('nav.home')).toBe('Home');
  });

  it('falls back to default locale for unsupported locale', () => {
    const t = useTranslations('fr');
    const tDefault = useTranslations(DEFAULT_LOCALE);
    expect(t('nav.home')).toBe(tDefault('nav.home'));
  });

  it('falls back to default locale when locale is undefined', () => {
    const t = useTranslations(undefined);
    const tDefault = useTranslations(DEFAULT_LOCALE);
    expect(t('nav.home')).toBe(tDefault('nav.home'));
  });

  it('returns key string when key does not exist', () => {
    const t = useTranslations('es');
    expect(t('nonexistent.key')).toBe('nonexistent.key');
  });

  it('resolves nested keys correctly', () => {
    const t = useTranslations('en');
    expect(t('verification.sample')).toBe('Sample data');
  });

  it('azur_lane_wip key exists in both locales', () => {
    const tEs = useTranslations('es');
    const tEn = useTranslations('en');
    // Should return the actual string, not the key fallback
    expect(tEs('games.azur_lane_wip')).not.toBe('games.azur_lane_wip');
    expect(tEn('games.azur_lane_wip')).not.toBe('games.azur_lane_wip');
  });

  it('es and en azur_lane_wip strings are different', () => {
    const tEs = useTranslations('es');
    const tEn = useTranslations('en');
    expect(tEs('games.azur_lane_wip')).not.toBe(tEn('games.azur_lane_wip'));
  });
});
