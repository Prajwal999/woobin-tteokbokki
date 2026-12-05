import { useLanguage } from '../context/LanguageContext';
import { restaurant } from '../data/restaurant';
import { heroPhoto } from '../data/photos';
import { asset } from '../lib/assets';

export function Hero() {
  const { language, t } = useLanguage();

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-ink"
    >
      <img
        src={asset(`images/${heroPhoto.src}`)}
        alt={heroPhoto.alt[language]}
        width={heroPhoto.width}
        height={heroPhoto.height}
        fetchPriority="high"
        className="hero-image absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/55 to-ink/90"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-cream to-transparent"
      />

      <div className="shell relative flex min-h-[88svh] flex-col justify-center py-24 sm:min-h-[90svh] sm:py-28">
        <div className="max-w-3xl" data-reveal>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold sm:text-sm">
            {t.hero.eyebrow}
          </p>

          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-bold text-white/80">
            <span lang="ko" className="text-base text-white">
              {t.hero.nameKo}
            </span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span lang="en" className="uppercase tracking-[0.16em]">
              {t.hero.nameEn}
            </span>
          </p>

          <h1
            id="hero-title"
            className="mt-3 max-w-2xl text-4xl font-black leading-[1.08] text-white sm:text-5xl md:text-6xl"
          >
            {t.hero.title}
          </h1>

          <p className="mt-6 max-w-xl text-lg font-bold leading-snug text-white sm:text-xl">
            {t.hero.tagline}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
            {t.hero.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#about" className="btn-primary">
              {t.hero.primaryCta}
              <span aria-hidden="true">↓</span>
            </a>
            <a href="#menu" className="btn-light">
              {t.hero.secondaryCta}
            </a>
          </div>

          <p className="mt-6 inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white/80 backdrop-blur-sm">
<span>{restaurant.area[language]}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
