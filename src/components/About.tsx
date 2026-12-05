import { useLanguage } from '../context/LanguageContext';
import { photos } from '../data/photos';
import { restaurant } from '../data/restaurant';
import { asset } from '../lib/assets';
import { DirectionsButtons } from './DirectionsButtons';
import { SectionHeading } from './SectionHeading';

const mapPhoto = photos.find((photo) => photo.id === 'interior-kaist-map')!;

export function About() {
  const { language, t } = useLanguage();
  const phoneHref = `tel:${restaurant.phone.replace(/[^+\d]/g, '')}`;

  return (
    <section id="about" aria-labelledby="about-title" className="bg-cream py-20 sm:py-28">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading
              id="about-title"
              kicker={t.about.kicker}
              title={t.about.title}
              description={t.about.lead}
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft" data-reveal>
              {t.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-8 grid gap-3 sm:grid-cols-3" data-reveal>
              {t.about.highlights.map((highlight, index) => (
                <li
                  key={highlight.title}
                  className="rounded-2xl border border-gochujang/10 bg-white/70 p-4 shadow-sm"
                >
                  <span className="text-xs font-black text-gochujang">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-1 text-sm font-bold">{highlight.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                    {highlight.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:pt-2" data-reveal>
            <div className="overflow-hidden rounded-3xl border border-gochujang/10 bg-white shadow-xl shadow-ink/5">
              <img
                src={asset(`images/${mapPhoto.src}`)}
                alt={mapPhoto.alt[language]}
                width={mapPhoto.width}
                height={mapPhoto.height}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />

              <div className="p-6 sm:p-8">
                <h3 className="text-xl font-black">{t.about.visitTitle}</h3>

                <dl className="mt-6 space-y-5 text-sm">
                  <div>
                    <dt className="kicker">{t.about.addressLabel}</dt>
                    <dd className="mt-2 leading-relaxed text-ink-soft">
                      {restaurant.address[language]}
                    </dd>
                  </div>

                  <div>
                    <dt className="kicker">{t.about.phoneLabel}</dt>
                    <dd className="mt-2">
                      <a
                        href={phoneHref}
                        className="font-bold text-gochujang underline decoration-gochujang/30 underline-offset-4 transition-colors hover:decoration-gochujang"
                      >
                        {restaurant.phone}
                      </a>
                    </dd>
                  </div>

                  <div className="rounded-2xl bg-cream-deep/60 p-4">
                    <dt className="kicker">{t.nav.hours}</dt>
                    <dd className="mt-2 leading-relaxed text-ink-soft">{t.about.hoursNote}</dd>
                    <a
                      href="#hours"
                      className="mt-2 inline-block text-xs font-bold text-gochujang underline decoration-gochujang/30 underline-offset-4"
                    >
                      {t.hours.checkMaps}
                    </a>
                  </div>
                </dl>

                <div className="mt-5">
                  <DirectionsButtons compact />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
