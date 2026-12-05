import { useLanguage } from '../context/LanguageContext';
import { useRomanization } from '../context/RomanizationContext';

export function RomanizationToggle({ showLabel = true }: { showLabel?: boolean }) {
  const { t } = useLanguage();
  const { showRomanization, toggleRomanization } = useRomanization();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={showRomanization}
      aria-label={`${t.romanization.label}: ${showRomanization ? t.romanization.on : t.romanization.off}`}
      onClick={toggleRomanization}
      className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/85 px-2.5 py-1.5 text-[0.68rem] font-bold text-ink-soft shadow-sm backdrop-blur transition-colors hover:bg-cream-deep sm:text-xs"
    >
      <span
        aria-hidden="true"
        className={`relative h-4 w-7 rounded-full transition-colors ${
          showRomanization ? 'bg-gochujang' : 'bg-ink/20'
        }`}
      >
        <span
          className={`absolute top-0.5 h-3 w-3 rounded-full bg-white shadow-sm transition-transform ${
            showRomanization ? 'translate-x-3.5' : 'translate-x-0.5'
          }`}
        />
      </span>
      <span className={showLabel ? '' : 'sr-only'}>{t.romanization.label}</span>
    </button>
  );
}
