'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '@/lib/cart-context';
import { categories } from '@/lib/products';
import { BagIcon, CloseIcon, MenuIcon } from './icons';

const NAV = [
  { href: '/catalog', label: 'Каталог' },
  { href: '/about', label: 'Бренд' },
];

export default function Header() {
  const { count, open } = useCart();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setCatOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-silk ${
        scrolled || menuOpen
          ? 'bg-canvas/85 backdrop-blur-md border-b border-hairline'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="shell flex h-[var(--header-h)] items-center justify-between">
        {/* Left: nav (desktop) / menu (mobile) */}
        <div className="flex flex-1 items-center gap-8">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="-ml-1 p-1 md:hidden"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>

          <nav className="hidden items-center gap-8 md:flex">
            <div
              className="relative"
              onMouseEnter={() => setCatOpen(true)}
              onMouseLeave={() => setCatOpen(false)}
            >
              <Link
                href="/catalog"
                className="font-sans text-[12px] uppercase tracking-wider text-ink/80 transition-colors hover:text-ink"
              >
                Категории
              </Link>
              <AnimatePresence>
                {catOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-full pt-5"
                  >
                    <div className="min-w-[220px] border border-hairline bg-canvas/95 p-2 backdrop-blur-md">
                      {categories.map((c) => (
                        <Link
                          key={c.slug}
                          href={`/catalog?category=${c.slug}`}
                          className="block px-4 py-3 font-sans text-[13px] text-ink-soft transition-colors hover:bg-cream hover:text-ink"
                        >
                          {c.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-sans text-[12px] uppercase tracking-wider text-ink/80 transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Center: wordmark */}
        <Link
          href="/"
          className="flex flex-1 justify-center"
          aria-label="ÉCRU — на главную"
        >
          <span className="font-serif text-2xl tracking-[0.32em] text-ink md:text-[28px]">
            ÉCRU
          </span>
        </Link>

        {/* Right: cart */}
        <div className="flex flex-1 items-center justify-end gap-5">
          <button
            type="button"
            onClick={open}
            className="relative p-1"
            aria-label={`Корзина, товаров: ${count}`}
          >
            <BagIcon className="h-6 w-6" />
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 font-sans text-[10px] leading-none text-canvas">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="md:hidden"
          >
            <div className="shell flex flex-col gap-1 border-t border-hairline bg-canvas py-6">
              <p className="eyebrow mb-2">Категории</p>
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/catalog?category=${c.slug}`}
                  className="py-2 font-serif text-2xl text-ink"
                >
                  {c.name}
                </Link>
              ))}
              <div className="my-4 h-px bg-hairline" />
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="py-2 font-serif text-2xl text-ink"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
