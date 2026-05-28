'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { Stagger, StaggerItem } from './motion';
import { CloseIcon } from './icons';
import { products, categories, allColors, allSizes } from '@/lib/products';

type Sort = 'new' | 'price-asc' | 'price-desc';

function parseList(v: string | null): string[] {
  return v ? v.split(',').filter(Boolean) : [];
}

export default function CatalogClient() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [panelOpen, setPanelOpen] = useState(false);

  const category = params.get('category');
  const colors = parseList(params.get('color'));
  const sizes = parseList(params.get('size'));
  const sort = (params.get('sort') as Sort) || 'new';

  function update(next: Record<string, string | null>) {
    const sp = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(next)) {
      if (!v) sp.delete(k);
      else sp.set(k, v);
    }
    router.replace(`${pathname}?${sp.toString()}`, { scroll: false });
  }

  function toggleInList(key: 'color' | 'size', value: string) {
    const current = key === 'color' ? colors : sizes;
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    update({ [key]: next.length ? next.join(',') : null });
  }

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (category && p.category !== category) return false;
      if (colors.length && !p.colors.some((c) => colors.includes(c.name))) return false;
      if (sizes.length && !p.sizes.some((s) => sizes.includes(s))) return false;
      return true;
    });
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, colors, sizes, sort]);

  const activeCount =
    (category ? 1 : 0) + colors.length + sizes.length;

  useEffect(() => {
    document.body.style.overflow = panelOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [panelOpen]);

  const FilterGroups = (
    <div className="flex flex-col gap-10">
      {/* Category */}
      <fieldset>
        <legend className="eyebrow mb-4">Категория</legend>
        <ul className="space-y-2.5">
          <li>
            <button
              type="button"
              onClick={() => update({ category: null })}
              className={`text-sm transition-colors ${
                !category ? 'text-ink' : 'text-ink-mute hover:text-ink'
              }`}
              aria-pressed={!category}
            >
              Все категории
            </button>
          </li>
          {categories.map((c) => (
            <li key={c.slug}>
              <button
                type="button"
                onClick={() => update({ category: c.slug })}
                className={`text-sm transition-colors ${
                  category === c.slug ? 'text-ink' : 'text-ink-mute hover:text-ink'
                }`}
                aria-pressed={category === c.slug}
              >
                {c.name}
              </button>
            </li>
          ))}
        </ul>
      </fieldset>

      {/* Color */}
      <fieldset>
        <legend className="eyebrow mb-4">Цвет</legend>
        <ul className="flex flex-wrap gap-3">
          {allColors.map((c) => {
            const active = colors.includes(c.name);
            return (
              <li key={c.name}>
                <button
                  type="button"
                  onClick={() => toggleInList('color', c.name)}
                  title={c.name}
                  aria-pressed={active}
                  aria-label={c.name}
                  className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
                    active ? 'border-ink ring-1 ring-ink ring-offset-2 ring-offset-canvas' : 'border-hairline'
                  }`}
                >
                  <span
                    className="h-5 w-5 rounded-full border border-black/10"
                    style={{ backgroundColor: c.hex }}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </fieldset>

      {/* Size */}
      <fieldset>
        <legend className="eyebrow mb-4">Размер</legend>
        <ul className="flex flex-wrap gap-2">
          {allSizes.map((s) => {
            const active = sizes.includes(s);
            return (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => toggleInList('size', s)}
                  aria-pressed={active}
                  className={`min-w-[44px] border px-3 py-2 text-xs uppercase tracking-wide transition-colors ${
                    active
                      ? 'border-ink bg-ink text-canvas'
                      : 'border-hairline text-ink-soft hover:border-ink'
                  }`}
                >
                  {s}
                </button>
              </li>
            );
          })}
        </ul>
      </fieldset>

      {activeCount > 0 && (
        <button
          type="button"
          onClick={() => update({ category: null, color: null, size: null })}
          className="self-start font-sans text-[12px] uppercase tracking-wider text-ink-mute link-underline hover:text-ink"
        >
          Сбросить фильтры
        </button>
      )}
    </div>
  );

  return (
    <div className="shell py-10 lg:py-14">
      <div className="lg:grid lg:grid-cols-[230px_1fr] lg:gap-14">
        {/* Sidebar (desktop) */}
        <aside className="hidden lg:block">
          <div className="sticky top-[calc(var(--header-h)+24px)]">{FilterGroups}</div>
        </aside>

        {/* Main */}
        <div>
          {/* Toolbar */}
          <div className="sticky top-[var(--header-h)] z-30 -mx-6 mb-8 flex items-center justify-between border-b border-hairline bg-canvas/85 px-6 py-4 backdrop-blur-md md:-mx-10 md:px-10 lg:mx-0 lg:px-0">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setPanelOpen(true)}
                className="border border-ink px-4 py-2 font-sans text-[12px] uppercase tracking-wider text-ink lg:hidden"
              >
                Фильтры{activeCount > 0 ? ` · ${activeCount}` : ''}
              </button>
              <p className="hidden text-sm text-ink-mute sm:block">
                {filtered.length}{' '}
                {filtered.length === 1 ? 'модель' : 'моделей'}
              </p>
            </div>

            <label className="flex items-center gap-2 text-sm">
              <span className="hidden text-ink-mute sm:inline">Сортировка</span>
              <select
                value={sort}
                onChange={(e) => update({ sort: e.target.value === 'new' ? null : e.target.value })}
                className="cursor-pointer border-0 bg-transparent py-1 pr-6 font-sans text-sm text-ink focus:outline-none focus:ring-0"
                aria-label="Сортировка"
              >
                <option value="new">Сначала новинки</option>
                <option value="price-asc">Сначала дешевле</option>
                <option value="price-desc">Сначала дороже</option>
              </select>
            </label>
          </div>

          {filtered.length === 0 ? (
            <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 text-center">
              <p className="font-serif text-2xl text-ink">Ничего не нашлось</p>
              <p className="max-w-sm text-sm text-ink-soft">
                Попробуйте изменить параметры — или вернитесь ко всему ассортименту.
              </p>
              <button
                type="button"
                onClick={() => update({ category: null, color: null, size: null })}
                className="btn-outline mt-2"
              >
                Сбросить фильтры
              </button>
            </div>
          ) : (
            <Stagger
              key={`${category}-${colors.join()}-${sizes.join()}-${sort}`}
              className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6"
            >
              {filtered.map((p, i) => (
                <StaggerItem key={p.id}>
                  <ProductCard product={p} priority={i < 3} />
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </div>
      </div>

      {/* Mobile filter panel */}
      <AnimatePresence>
        {panelOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Фильтры">
            <motion.div
              className="absolute inset-0 bg-ink/30 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPanelOpen(false)}
            />
            <motion.div
              className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto bg-canvas px-6 pb-10 pt-6"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-8 flex items-center justify-between">
                <h2 className="font-serif text-2xl">Фильтры</h2>
                <button type="button" onClick={() => setPanelOpen(false)} aria-label="Закрыть">
                  <CloseIcon className="h-6 w-6" />
                </button>
              </div>
              {FilterGroups}
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                className="btn-primary mt-10 w-full"
              >
                Показать {filtered.length}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
