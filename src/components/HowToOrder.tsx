import { useLanguage } from '../context/LanguageContext';
import { menuBoardPhoto } from '../data/photos';
import { asset } from '../lib/assets';
import { SectionHeading } from './SectionHeading';

export function HowToOrder() {
  const { language, t } = useLanguage();

  return (
    <section id="how-to-order" aria-labelledby="how-to-order-title" className="bg-cream py-20 sm:py-28">
      <div className="shell">
        <SectionHeading
          id="how-to-order-title"
          kicker={t.howToOrder.kicker}
          title={t.howToOrder.title}
          description={t.howToOrder.intro}
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div data-reveal>
            <div className="overflow-hidden rounded-3xl border border-gochujang/10 bg-white shadow-xl shadow-ink/5">
              <img
                src={asset(`images/${menuBoardPhoto.src}`)}
                alt={menuBoardPhoto.alt[language]}
                width={menuBoardPhoto.width}
                height={menuBoardPhoto.height}
                loading="lazy"
                decoding="async"
                className="max-h-[34rem] w-full object-cover"
              />
              <p className="bg-white p-4 text-xs leading-relaxed text-ink-soft">
                {t.menu.priceNote}
              </p>
            </div>
          </div>

          <div>
            <ol className="space-y-4">
              {t.howToOrder.steps.map((step, index) => (
                <li
                  key={step.title}
                  data-reveal
                  className="flex gap-4 rounded-2xl border border-gochujang/10 bg-white p-5 shadow-sm"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gochujang text-sm font-black text-white"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-black">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 rounded-2xl bg-ink p-5 text-white" data-reveal>
              <h3 className="text-base font-black text-gold">{t.howToOrder.tipTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{t.howToOrder.tip}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
