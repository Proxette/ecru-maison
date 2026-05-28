'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Product } from '@/lib/types';
import { useCart } from '@/lib/cart-context';

export default function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [color, setColor] = useState(product.colors[0]?.name ?? '');
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : '');
  const [error, setError] = useState(false);

  function onAdd() {
    if (!size) {
      setError(true);
      return;
    }
    add({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size,
      color,
      quantity: 1,
    });
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Color */}
      <div>
        <div className="mb-3 flex items-baseline justify-between">
          <span className="eyebrow">Цвет</span>
          <span className="text-sm text-ink-soft">{color}</span>
        </div>
        <div className="flex flex-wrap gap-3">
          {product.colors.map((c) => {
            const active = c.name === color;
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => setColor(c.name)}
                title={c.name}
                aria-label={c.name}
                aria-pressed={active}
                className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
                  active ? 'border-ink ring-1 ring-ink ring-offset-2 ring-offset-canvas' : 'border-hairline hover:border-taupe'
                }`}
              >
                <span
                  className="h-6 w-6 rounded-full border border-black/10"
                  style={{ backgroundColor: c.hex }}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Size */}
      <div>
        <div className="mb-3 flex items-baseline justify-between">
          <span className="eyebrow">Размер</span>
          <button type="button" className="text-xs text-ink-mute link-underline hover:text-ink">
            Таблица размеров
          </button>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {product.sizes.map((s) => {
            const active = s === size;
            return (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSize(s);
                  setError(false);
                }}
                aria-pressed={active}
                className={`min-w-[52px] border px-4 py-3 text-sm uppercase tracking-wide transition-colors ${
                  active
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-hairline text-ink-soft hover:border-ink'
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-3 text-xs text-gold"
            >
              Пожалуйста, выберите размер
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <button type="button" onClick={onAdd} className="btn-primary w-full">
        Добавить в корзину
      </button>
    </div>
  );
}
