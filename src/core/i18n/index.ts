/**
 * i18n helpers for GachaDexHub.
 *
 * With Astro's built-in i18n routing enabled:
 *   - Spanish (default) is served at the root path: /GachaDexHub/
 *   - English is served at: /GachaDexHub/en/
 *
 * Usage in Astro pages:
 *   const t = useTranslations(Astro.currentLocale);
 *   t('nav.home')  // → 'Inicio' or 'Home'
 *
 * Usage in React islands: pass `lang` as a prop from the Astro page.
 */
import { en, type TranslationKeys } from './locales/en.ts';
import { es } from './locales/es.ts';

export type SupportedLocale = 'en' | 'es';
export const DEFAULT_LOCALE: SupportedLocale = 'es';
export const SUPPORTED_LOCALES: SupportedLocale[] = ['es', 'en'];

const dictionaries: Record<SupportedLocale, Record<string, unknown>> = { en, es };

/**
 * Returns a translation accessor for the given locale.
 * Falls back to Spanish when the key is missing in the requested locale.
 * Falls back to the key string itself if missing in both.
 */
export function useTranslations(locale: string | undefined): (key: string) => string {
  const lang =
    locale && SUPPORTED_LOCALES.includes(locale as SupportedLocale)
      ? (locale as SupportedLocale)
      : DEFAULT_LOCALE;

  const dict = dictionaries[lang] as Record<string, unknown>;
  const fallbackDict = dictionaries[DEFAULT_LOCALE] as Record<string, unknown>;

  return function t(key: string): string {
    const value = getNestedValue(dict, key) ?? getNestedValue(fallbackDict, key) ?? key;
    return String(value);
  };
}

function getNestedValue(obj: Record<string, unknown>, key: string): unknown {
  return key.split('.').reduce<unknown>((acc, segment) => {
    if (acc && typeof acc === 'object' && segment in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[segment];
    }
    return undefined;
  }, obj);
}

/** Retrieve the user's stored locale preference from localStorage */
export function getStoredLocale(): SupportedLocale {
  if (typeof localStorage === 'undefined') return DEFAULT_LOCALE;
  const stored = localStorage.getItem('gdh-locale');
  if (stored && SUPPORTED_LOCALES.includes(stored as SupportedLocale)) {
    return stored as SupportedLocale;
  }
  return DEFAULT_LOCALE;
}

/** Persist locale preference to localStorage */
export function setStoredLocale(locale: SupportedLocale): void {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('gdh-locale', locale);
  }
}

export type { TranslationKeys };
