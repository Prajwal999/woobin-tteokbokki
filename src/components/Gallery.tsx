import { useCallback, useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { photos } from '../data/photos';
import { asset } from '../lib/assets';
import { Lightbox, type LightboxImage } from './Lightbox';
import { SectionHeading } from './SectionHeading';

export function Gallery() {
  const { language, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const images = useMemo<LightboxImage[]>(
    () =>
      photos.map((photo) => ({
        id: photo.id,
        src: asset(`images/${photo.src}`),
        alt: photo.alt[language],
      })),
    [language],
  );

  const closeLightbox = useCallback(() => setActiveIndex(null), []);
  const navigateLightbox = useCallback((nextIndex: number) => setActiveIndex(nextIndex), []);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-cream py-20 sm:py-28">
      <div className="shell">
        <SectionHeading
          id="gallery-title"
          kicker={t.gallery.kicker}
          title={t.gallery.title}
          description={t.gallery.intro}
          align="center"
        />

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {photos.map((photo, index) => {
            const alt = photo.alt[language];
            return (
              <li key={photo.id} data-reveal>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`${t.gallery.openImage}: ${alt}`}
                  className="group relative block w-full overflow-hidden rounded-2xl bg-cream-deep shadow-sm transition-shadow hover:shadow-lg"
                >
                  <img
                    src={asset(`images/${photo.src}`)}
                    alt={alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 line-clamp-2 p-3 text-left text-xs font-bold leading-snug text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    {alt}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <Lightbox
        images={images}
        index={activeIndex}
        onClose={closeLightbox}
        onNavigate={navigateLightbox}
      />
    </section>
  );
}
