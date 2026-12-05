import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { useScrollReveal } from './hooks/useScrollReveal';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OpeningHours } from './components/OpeningHours';
import { Reviews } from './components/Reviews';
import { Gallery } from './components/Gallery';
import { Menu } from './components/Menu';

function Site() {
  const { t } = useLanguage();
  useScrollReveal();

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white"
      >
        {t.a11y.skipToContent}
      </a>

      <Header />

      <main id="main" className="flex-1">
        <Hero />
        <OpeningHours />
        <Gallery />
        <Reviews />
        <Menu />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Site />
    </LanguageProvider>
  );
}
