import Link from 'next/link';
import { categories } from '@/lib/products';
import Newsletter from './Newsletter';

const help = [
  { href: '/about', label: 'О бренде' },
  { href: '/catalog', label: 'Каталог' },
  { href: '/cart', label: 'Корзина' },
];

const care = [
  { label: 'Доставка и возврат' },
  { label: 'Уход за вещами' },
  { label: 'Размерная сетка' },
  { label: 'Связаться с нами' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-hairline bg-cream/40">
      <div className="shell py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Newsletter */}
          <div>
            <p className="font-serif text-2xl tracking-wide text-ink">Тише, но лучше</p>
            <p className="mt-3 max-w-sm text-pretty text-sm leading-relaxed text-ink-soft">
              Письма о новых коллекциях и закрытых предпоказах — не чаще раза в месяц.
            </p>
            <div className="mt-6">
              <Newsletter />
            </div>
          </div>

          {/* Categories */}
          <nav aria-label="Категории">
            <p className="eyebrow mb-5">Категории</p>
            <ul className="space-y-3">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/catalog?category=${c.slug}`}
                    className="link-underline text-sm text-ink-soft hover:text-ink"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Help */}
          <nav aria-label="Навигация">
            <p className="eyebrow mb-5">Магазин</p>
            <ul className="space-y-3">
              {help.map((h) => (
                <li key={h.href}>
                  <Link href={h.href} className="link-underline text-sm text-ink-soft hover:text-ink">
                    {h.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Care */}
          <nav aria-label="Сервис">
            <p className="eyebrow mb-5">Сервис</p>
            <ul className="space-y-3">
              {care.map((c) => (
                <li key={c.label}>
                  <span className="text-sm text-ink-soft">{c.label}</span>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-hairline pt-8 md:flex-row">
          <span className="font-serif text-xl tracking-[0.3em] text-ink">ÉCRU</span>
          <p className="text-xs text-ink-mute">© {year} ÉCRU Maison. Все права защищены.</p>
          <div className="flex gap-6 text-xs text-ink-mute">
            <span>Конфиденциальность</span>
            <span>Условия</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
