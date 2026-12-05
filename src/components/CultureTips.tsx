import { useLanguage } from '../context/LanguageContext';
import { SectionHeading } from './SectionHeading';

export function CultureTips() {
  const { t } = useLanguage();

  return (
    <section id="culture" aria-labelledby="culture-title" className="bg-cream-deep/50 py-20 sm:py-24">
      <div className="shell">
        <SectionHeading
          id="culture-title"
          kicker={t.culture.kicker}
          title={t.culture.title}
          description={t.culture.intro}
          align="center"
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {t.culture.tips.map((tip, index) => (
            <li
              key={tip.title}
              data-reveal
              className="rounded-2xl border border-gochujang/10 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gochujang/10 text-xs font-black text-gochujang"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-base font-black">{tip.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{tip.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
