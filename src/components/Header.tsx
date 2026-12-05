import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { LanguageToggle } from './LanguageToggle';

const navItems = [
  { href: '#top', key: 'home', pill: false },
  { href: '#hours', key: 'hours', pill: false },
  { href: '#gallery', key: 'gallery', pill: false },
  { href: '#reviews', key: 'reviews', pill: false },
  { href: '#menu', key: 'menu', pill: false },
] as const;

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function Header() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-shadow duration-300 ${
        isScrolled
          ? 'border-ink/10 bg-cream/95 shadow-md shadow-ink/5'
          : 'border-transparent bg-cream/85'
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-3 sm:h-20">
        <a
          href="#top"
          aria-label={`${t.brand.nameEn} — ${t.brand.nameKo}`}
          className="flex min-w-0 items-center gap-2.5 rounded-full"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gochujang text-base font-black text-white shadow-sm sm:h-10 sm:w-10"
          >
            {t.brand.nameKo.charAt(0)}
          </span>
          <span className="min-w-0 leading-tight">
            <span lang="ko" className="block truncate text-base font-black sm:text-lg">
              {t.brand.nameKo}
            </span>
            <span
              lang="en"
              className="hidden text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink-soft sm:block"
            >
              {t.brand.nameEn}
            </span>
          </span>
        </a>

        <nav aria-label={t.a11y.mainNav} className="hidden items-center gap-0.5 xl:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={
                item.pill
                  ? 'rounded-full bg-gochujang px-3 py-2 text-xs font-black text-white shadow-sm transition-colors hover:bg-gochujang-dark'
                  : 'rounded-full px-3 py-2 text-xs font-bold text-ink-soft transition-colors hover:bg-cream-deep hover:text-ink'
              }
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? t.a11y.closeMenu : t.a11y.openMenu}
            onClick={() => setIsOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-white/80 text-ink shadow-sm transition-colors hover:bg-cream-deep xl:hidden"
          >
            {isOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label={t.a11y.mainNav}
        hidden={!isOpen}
        className="border-t border-ink/10 bg-cream/98 px-5 pb-5 pt-3 xl:hidden"
      >
        <ul className="flex flex-col">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={closeMenu}
                className={
                  item.pill
                    ? 'mt-1 my-0.5 block rounded-full bg-gochujang px-4 py-3 text-center text-base font-black text-white shadow-sm'
                    : 'block rounded-xl px-3 py-3 text-base font-bold text-ink-soft transition-colors hover:bg-cream-deep hover:text-ink'
                }
              >
                {t.nav[item.key]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
