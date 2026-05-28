'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '@/lib/cart-context';
import { formatPrice } from '@/lib/format';
import { CloseIcon, MinusIcon, PlusIcon } from './icons';

export default function CartDrawer() {
  const { items, subtotal, isOpen, close, remove, setQty, keyOf, count } = useCart();

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Корзина">
          <motion.div
            className="absolute inset-0 bg-ink/30 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={close}
          />
          <motion.aside
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-canvas shadow-xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
              <h2 className="font-serif text-xl tracking-wide">
                Корзина {count > 0 && <span className="text-ink-mute">({count})</span>}
              </h2>
              <button type="button" onClick={close} aria-label="Закрыть корзину" className="p-1">
                <CloseIcon className="h-6 w-6" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
                <p className="font-serif text-2xl text-ink">Здесь пока пусто</p>
                <p className="max-w-xs text-pretty text-sm text-ink-soft">
                  Выберите вещи, которые останутся с вами надолго.
                </p>
                <Link href="/catalog" onClick={close} className="btn-outline">
                  В каталог
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6">
                  <ul className="divide-y divide-hairline">
                    {items.map((item) => {
                      const k = keyOf(item);
                      return (
                        <li key={k} className="flex gap-4 py-6">
                          <Link
                            href={`/product/${item.slug}`}
                            onClick={close}
                            className="relative aspect-[4/5] w-20 flex-none overflow-hidden bg-cream"
                          >
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </Link>
                          <div className="flex flex-1 flex-col">
                            <div className="flex justify-between gap-3">
                              <Link
                                href={`/product/${item.slug}`}
                                onClick={close}
                                className="font-serif text-lg leading-tight text-ink"
                              >
                                {item.name}
                              </Link>
                              <button
                                type="button"
                                onClick={() => remove(k)}
                                className="text-[11px] uppercase tracking-wide text-ink-mute transition-colors hover:text-ink"
                                aria-label={`Удалить ${item.name}`}
                              >
                                Удалить
                              </button>
                            </div>
                            <p className="mt-1 text-xs text-ink-mute">
                              {item.color} · {item.size}
                            </p>
                            <div className="mt-auto flex items-center justify-between pt-3">
                              <div className="flex items-center border border-hairline">
                                <button
                                  type="button"
                                  onClick={() => setQty(k, item.quantity - 1)}
                                  className="p-2 text-ink-soft transition-colors hover:text-ink disabled:opacity-30"
                                  disabled={item.quantity <= 1}
                                  aria-label="Уменьшить количество"
                                >
                                  <MinusIcon className="h-3.5 w-3.5" />
                                </button>
                                <span className="w-8 text-center font-sans text-sm tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setQty(k, item.quantity + 1)}
                                  className="p-2 text-ink-soft transition-colors hover:text-ink"
                                  aria-label="Увеличить количество"
                                >
                                  <PlusIcon className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <span className="font-sans text-sm text-ink">
                                {formatPrice(item.price * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="border-t border-hairline px-6 py-6">
                  <div className="flex items-baseline justify-between">
                    <span className="font-sans text-[12px] uppercase tracking-wider text-ink-mute">
                      Подытог
                    </span>
                    <span className="font-serif text-2xl text-ink">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="mt-2 text-xs text-ink-mute">
                    Доставка и налоги рассчитываются при оформлении.
                  </p>
                  <div className="mt-5 flex flex-col gap-3">
                    <Link href="/checkout" onClick={close} className="btn-primary w-full">
                      Оформить заказ
                    </Link>
                    <Link href="/cart" onClick={close} className="btn-outline w-full">
                      Перейти в корзину
                    </Link>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
