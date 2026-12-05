import { useLanguage } from '../context/LanguageContext';
import { menuItems } from '../data/menu';
import { asset } from '../lib/assets';
import { SectionHeading } from './SectionHeading';

function formatPrice(price: number): string {
  return `₩${price.toLocaleString('ko-KR')}`;
}

export function Menu() {
  const { t } = useLanguage();

  return (
    <section id="menu" aria-labelledby="menu-title" className="bg-cream-deep/50 py-16">
      <div className="shell">
        <SectionHeading
          id="menu-title"
          kicker={t.menu.kicker}
          title={t.menu.title}
          description={t.menu.intro}
          align="center"
        />

        <ul className="mx-auto mt-8 grid max-w-4xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item) => (
            <li
              key={item.id}
              className="overflow-hidden rounded-2xl border border-gochujang/10 bg-white shadow-sm"
            >
              <img
                src={asset(`images/${item.photo}`)}
                alt={item.name}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="flex flex-col px-4 py-3">
                <span className="text-sm font-black leading-snug">{item.name}</span>
                <span className="mt-1 text-sm font-bold text-gochujang">
                  {formatPrice(item.price)}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-center text-xs text-ink-soft">{t.menu.priceNote}</p>
      </div>
    </section>
  );
}
