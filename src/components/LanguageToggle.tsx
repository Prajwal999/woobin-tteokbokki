import { Fragment } from 'react';
import { useLanguage } from '../context/LanguageContext';

const options = [
  { value: 'en', labelKey: 'en' },
  { value: 'ko', labelKey: 'ko' },
] as const;

export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.language.label}
      className="flex items-center rounded-full border border-ink/15 bg-white/85 p-0.5 shadow-sm backdrop-blur"
    >
      {options.map((option, index) => {
        const isActive = language === option.value;

        return (
          <Fragment key={option.value}>
            {index > 0 ? (
              <span aria-hidden="true" className="h-3 w-px bg-ink/15" />
            ) : null}
            <button
              type="button"
              lang={option.value}
              aria-pressed={isActive}
              onClick={() => setLanguage(option.value)}
              className={`rounded-full px-2.5 py-1.5 text-[0.7rem] font-bold transition-colors sm:text-xs ${
                isActive
                  ? 'bg-gochujang text-white shadow-sm'
                  : 'text-ink-soft hover:bg-cream-deep hover:text-ink'
              }`}
            >
              {t.language[option.labelKey]}
            </button>
          </Fragment>
        );
      })}
    </div>
  );
}
