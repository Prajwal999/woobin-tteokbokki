import { useLanguage } from '../context/LanguageContext';
import { restaurant } from '../data/restaurant';
import { DirectionsButtons } from './DirectionsButtons';

const navItems = [
  { href: '#about', key: 'about' },
  { href: '#menu', key: 'menu' },
  { href: '#how-to-order', key: 'howToOrder' },
  { href: '#hours', key: 'hours' },
  { href: '#gallery', key: 'gallery' },
  { href: '#reviews', key: 'reviews' },
] as const;

export function Footer() {
  const { language, t } = useLanguage();
  const phoneHref = `tel:${restaurant.phone.replace(/[^+\d]/g, '')}`;

  return (
    <footer id="contact" aria-labelledby="footer-title" className="bg-ink text-white">
      <div className="shell py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_0.8fr]">
          <div>
            <p lang="ko" className="text-2xl font-black">
              {t.brand.nameKo}
            </p>
            <p
              lang="en"
              className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-white/60"
            >
              {t.brand.nameEn}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              {t.footer.tagline}
            </p>
            <p className="mt-4 text-xs text-white/60">{t.footer.madeWith}</p>
          </div>

          <div>
            <h2
              id="footer-title"
              className="text-xs font-black uppercase tracking-[0.2em] text-gold"
            >
              {t.footer.contactTitle}
            </h2>
            <address className="mt-4 space-y-2 text-sm not-italic text-white/70">
              <span className="block">{restaurant.address[language]}</span>
              <a
                href={phoneHref}
                className="block font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
              >
                {restaurant.phone}
              </a>
            </address>
            <div className="mt-4">
              <DirectionsButtons compact />
            </div>
          </div>

          <div>
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gold">
              {t.footer.hoursTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70">{t.hours.fallback}</p>
            <a
              href="#hours"
              className="mt-2 inline-block text-xs font-bold text-gold underline underline-offset-4"
            >
              {t.hours.checkMaps}
            </a>
          </div>

          <div>
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gold">
              {t.footer.exploreTitle}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-white hover:underline hover:underline-offset-4"
                  >
                    {t.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <a
            href="#top"
            className="font-bold text-white/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
          >
            {t.footer.backToTop} <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
