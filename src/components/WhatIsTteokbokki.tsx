import { useLanguage } from '../context/LanguageContext';
import { useRomanization } from '../context/RomanizationContext';
import { photos } from '../data/photos';
import { asset } from '../lib/assets';
import { KoreanWord } from './KoreanWord';
import { SectionHeading } from './SectionHeading';

const tteokbokkiPhoto = photos.find((photo) => photo.id === 'tteokbokki')!;

export function WhatIsTteokbokki() {
  const { language, t } = useLanguage();
  const { showRomanization } = useRomanization();

  return (
    <section id="tteokbokki" aria-labelledby="tteokbokki-title" className="bg-cream py-20 sm:py-28">
      <div className="shell">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28" data-reveal>
            <div className="overflow-hidden rounded-3xl border border-gochujang/10 bg-white shadow-xl shadow-ink/5">
              <img
                src={asset(`images/${tteokbokkiPhoto.src}`)}
                alt={tteokbokkiPhoto.alt[language]}
                width={tteokbokkiPhoto.width}
                height={tteokbokkiPhoto.height}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-5 sm:p-6">
                <p className="kicker">{t.tteokbokki.pronunciationLabel}</p>
                <p className="mt-2 text-2xl font-black text-ink">
                  {t.tteokbokki.pronunciation}
                </p>
              </div>
            </div>
          </div>

          <div>
            <SectionHeading
              id="tteokbokki-title"
              kicker={t.tteokbokki.kicker}
              title={t.tteokbokki.title}
              description={t.tteokbokki.intro}
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft" data-reveal>
              {t.tteokbokki.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2" data-reveal>
              {t.tteokbokki.words.map((word) => (
                <li
                  key={word.korean}
                  className="rounded-2xl border border-gochujang/10 bg-white p-4 shadow-sm"
                >
                  <KoreanWord hint={word.hint}>
                    <span lang="ko" className="text-lg">
                      {word.korean}
                    </span>
                  </KoreanWord>
                  {showRomanization ? (
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-ink-soft">
                      {word.romanization}
                    </p>
                  ) : null}
                  <p className="mt-2 text-sm font-bold">{word.meaning}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl bg-cream-deep/60 p-5" data-reveal>
              <h3 className="text-base font-black">{t.tteokbokki.howToEatTitle}</h3>
              <ol className="mt-3 space-y-2 text-sm leading-relaxed text-ink-soft">
                {t.tteokbokki.howToEat.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="font-black text-gochujang">{index + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
