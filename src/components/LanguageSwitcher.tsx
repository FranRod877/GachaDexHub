/**
 * LanguageSwitcher — React island for toggling ES/EN.
 * Uses localStorage to persist preference; reloads the page on change
 * since Astro generates separate static pages per locale.
 *
 * Receives current locale and label strings as props from the Astro page.
 */
import { setStoredLocale, type SupportedLocale } from '../core/i18n/index.ts';

interface Props {
  currentLocale: SupportedLocale;
  label: string;
}

export default function LanguageSwitcher({ currentLocale, label }: Props) {
  const other: SupportedLocale = currentLocale === 'es' ? 'en' : 'es';

  function handleSwitch() {
    setStoredLocale(other);
    // For a static multi-locale site, switch between /es/ and /en/ prefixed routes.
    // For now, all pages are served at the same URL and re-render with the stored locale.
    window.location.reload();
  }

  return (
    <button
      type="button"
      onClick={handleSwitch}
      aria-label={`${label}: ${other.toUpperCase()}`}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded border border-[var(--color-surface-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-accent-blue-DEFAULT)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent-blue-DEFAULT)]"
    >
      <span aria-hidden="true">🌐</span>
      <span>{other.toUpperCase()}</span>
    </button>
  );
}
