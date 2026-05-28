'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import { formatPrice } from '@/lib/format';
import { MinusIcon, PlusIcon, ArrowLeft } from './icons';

export default function CartView() {
  const { items, subtotal, remove, setQty, keyOf, count } = useCart();

  if (items.length === 0) {
    return (
      <div className="shell flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
        <p className="eyebrow">Корзина</p>
        <h1 className="font-serif text-4xl font-light md:text-5xl">Пока пусто</h1>
        <p className="max-w-md text-pretty text-sm leading-relaxed text-ink-soft">
          Самое время выбрать вещи, которые останутся с вами надолго.
        </p>
        <Link href="/catalog" className="btn-primary mt-2">
          Перейти в каталог
        </Link>
      </div>
    );
  }

  const shipping = subtotal >= 20000 ? 0 : 900;

  return (
    <div className="shell py-12 lg:py-16">
      <div className="mb-12">
        <p className="eyebrow mb-3">Оформление</p>
        <h1 className="font-serif text-4xl font-light md:text-5xl">
          Корзина <span className="text-ink-mute">({count})</span>
        </h1>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
        {/* Items */}
        <div>
          <ul className="divide-y divide-hairline border-y border-hairline">
            {items.map((item) => {
              const k = keyOf(item);
              return (
                <li key={k} className="flex gap-5 py-7">
                  <Link
                    href={`/product/${item.slug}`}
                    className="relative aspect-[4/5] w-24 flex-none overflow-hidden bg-cream sm:w-28"
                  >
                    <Image src={item.image} alt={item.name} fill sizes="112px" className="object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-4">
                      <div>
                        <Link
                          href={`/product/${item.slug}`}
                          className="font-serif text-xl leading-tight text-ink"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1.5 text-xs text-ink-mute">
                          {item.color} · Размер {item.size}
                        </p>
                      </div>
                      <span className="font-sans text-sm text-ink">{formatPrice(item.price)}</span>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-4">
                      <div className="flex items-center border border-hairline">
                        <button
                          type="button"
                          onClick={() => setQty(k, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="p-2.5 text-ink-soft transition-colors hover:text-ink disabled:opacity-30"
                          aria-label="Уменьшить количество"
                        >
                          <MinusIcon className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-10 text-center font-sans text-sm tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(k, item.quantity + 1)}
                          className="p-2.5 text-ink-soft transition-colors hover:text-ink"
                          aria-label="Увеличить количество"
                        >
                          <PlusIcon className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(k)}
                        className="text-[11px] uppercase tracking-wide text-ink-mute transition-colors hover:text-ink"
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <Link
            href="/catalog"
            className="mt-8 inline-flex items-center gap-2 font-sans text-[12px] uppercase tracking-wider text-ink-soft hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            Продолжить покупки
          </Link>
        </div>

        {/* Summary */}
        <aside>
          <div className="lg:sticky lg:top-[calc(var(--header-h)+24px)] border border-hairline bg-cream/30 p-7">
            <h2 className="font-serif text-2xl">Итого</h2>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-soft">Подытог</dt>
                <dd className="text-ink">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-soft">Доставка</dt>
                <dd className="text-ink">{shipping === 0 ? 'Бесплатно' : formatPrice(shipping)}</dd>
              </div>
            </dl>
            <div className="my-5 h-px bg-hairline" />
            <div className="flex items-baseline justify-between">
              <span className="font-sans text-[12px] uppercase tracking-wider text-ink-mute">
                К оплате
              </span>
              <span className="font-serif text-2xl text-ink">{formatPrice(subtotal + shipping)}</span>
            </div>
            <Link href="/checkout" className="btn-primary mt-7 w-full">
              Оформить заказ
            </Link>
            <p className="mt-4 text-center text-xs text-ink-mute">
              Безопасная оплата · Возврат 14 дней
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
