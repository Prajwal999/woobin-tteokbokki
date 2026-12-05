import { useLanguage } from '../context/LanguageContext';
import { SectionHeading } from './SectionHeading';

export function WhyRecommend() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="why-title" className="bg-cream-deep/50 py-20 sm:py-24">
      <div className="shell">
        <SectionHeading
          id="why-title"
          kicker={t.why.kicker}
          title={t.why.title}
          description={t.why.intro}
          align="center"
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.why.items.map((item, index) => (
            <li
              key={item.title}
              data-reveal
              className="rounded-2xl border border-gochujang/10 bg-white p-5 shadow-sm"
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gochujang/10 text-sm font-black text-gochujang"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-base font-black">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
