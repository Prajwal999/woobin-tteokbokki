import { useLanguage } from '../context/LanguageContext';
import { restaurant } from '../data/restaurant';
import { SectionHeading } from './SectionHeading';

export function OpeningHours() {
  const { language, t } = useLanguage();
  return (
    <section id="hours" aria-labelledby="hours-title" className="scroll-mt-24 bg-cream py-16">
      <div className="shell">
        <SectionHeading
          id="hours-title"
          kicker={t.hours.kicker}
          title={t.hours.title}
          description={t.hours.intro}
          align="center"
        />

        <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-gochujang/10 bg-white p-6 text-center shadow-sm">
          <p className="text-xl font-black">{restaurant.hoursNote[language]}</p>
          <p className="mt-2 text-sm font-semibold text-ink-soft">{t.hours.note}</p>

          <a
            href={restaurant.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-5"
          >
            {t.hours.checkMaps}
          </a>
        </div>
      </div>
    </section>
  );
}
