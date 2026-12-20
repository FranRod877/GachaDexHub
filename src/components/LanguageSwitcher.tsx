/**
 * LanguageSwitcher — React island for toggling ES/EN.
 *
 * Receives the pre-computed alternate-locale path from BaseLayout (server-side).
 * On click: persists preference to localStorage, then navigates to that path.
 * No URL manipulation needed here — the alternate path is already correct.
 */
import { setStoredLocale, type SupportedLocale } from '../core/i18n/index.ts';

interface Props {
  currentLocale: SupportedLocale;
  /** Pre-computed URL for the other locale version of this page. */
  alternatePath: string;
  label: string;
}

export default function LanguageSwitcher({ currentLocale, alternatePath, label }: Props) {
  const other: SupportedLocale = currentLocale === 'es' ? 'en' : 'es';

  function handleSwitch() {
    setStoredLocale(other);
    window.location.href = alternatePath;
  }

  return (
    <button
      type="button"
      onClick={handleSwitch}
      aria-label={`${label}: ${other.toUpperCase()}`}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded border border-[var(--color-surface-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-accent-blue-DEFAULT)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent-blue-DEFAULT)]"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="w-4 h-4 opacity-70"
        aria-hidden="true"
      >
        <path d="M7.75 2.75a.75.75 0 0 0-1.5 0v1.258a32.987 32.987 0 0 0-3.599.278.75.75 0 1 0 .198 1.487A31.545 31.545 0 0 1 8.7 5.545 19.381 19.381 0 0 1 7 9.56a19.418 19.418 0 0 1-1.002-1.05.75.75 0 1 0-1.148.965A20.843 20.843 0 0 0 6.531 10.9a19.59 19.59 0 0 1-3.265 3.342.75.75 0 1 0 .966 1.148 21.09 21.09 0 0 0 3.335-3.44 19.49 19.49 0 0 0 2.088 1.783c.579.42 1.197.818 1.845 1.195a.75.75 0 1 0 .743-1.302 18.054 18.054 0 0 1-1.747-1.126A20.834 20.834 0 0 0 12.07 8.5h1.68a.75.75 0 0 0 0-1.5H9.5V2.75Z" />
        <path d="M12.751 11.5a.75.75 0 0 0-1.44.408l2.25 7.5a.75.75 0 0 0 1.44-.408L14.57 17.5h2.36l-.432 1.5a.75.75 0 0 0 1.44.408l2.25-7.5a.75.75 0 0 0-1.44-.408l-.82 2.72H13.57l-.82-2.72Zm.819 4.72 1.18-3.907 1.18 3.907h-2.36Z" />
      </svg>
      <span>{other.toUpperCase()}</span>
    </button>
  );
}
