'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '@/lib/cart-context';
import { formatPrice } from '@/lib/format';
import { CheckIcon } from './icons';

export default function CheckoutView() {
  const { items, subtotal, clear, keyOf, count } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [orderNo] = useState(() => `EC-${Math.floor(100000 + Math.random() * 900000)}`);
  const [pay, setPay] = useState<'card' | 'delivery'>('card');

  const shipping = subtotal >= 20000 ? 0 : 900;
  const total = subtotal + shipping;

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    clear();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (submitted) {
    return (
      <div className="shell flex min-h-[60vh] flex-col items-center justify-center gap-6 py-20 text-center">
        <motion.span
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex h-16 w-16 items-center justify-center rounded-full border border-gold text-gold"
        >
          <CheckIcon className="h-8 w-8" />
        </motion.span>
        <h1 className="font-serif text-4xl font-light md:text-5xl">Спасибо за заказ</h1>
        <p className="max-w-md text-pretty text-sm leading-relaxed text-ink-soft">
          Заказ <span className="text-ink">{orderNo}</span> принят. Мы отправили подтверждение на
          вашу почту и скоро свяжемся для уточнения деталей доставки.
        </p>
        <Link href="/catalog" className="btn-primary mt-2">
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="shell flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
        <h1 className="font-serif text-4xl font-light md:text-5xl">Корзина пуста</h1>
        <p className="max-w-md text-sm text-ink-soft">
          Добавьте вещи в корзину, чтобы оформить заказ.
        </p>
        <Link href="/catalog" className="btn-primary mt-2">
          В каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="shell py-12 lg:py-16">
      <div className="mb-12">
        <p className="eyebrow mb-3">Шаг 2 из 2</p>
        <h1 className="font-serif text-4xl font-light md:text-5xl">Оформление заказа</h1>
      </div>

      <form onSubmit={onSubmit} className="grid gap-12 lg:grid-cols-[1fr_400px] lg:gap-16">
        {/* Form */}
        <div className="flex flex-col gap-12">
          <fieldset className="flex flex-col gap-5">
            <legend className="mb-2 font-serif text-2xl">Контакты</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Имя" name="firstName" autoComplete="given-name" />
              <Field label="Фамилия" name="lastName" autoComplete="family-name" />
            </div>
            <Field label="E-mail" name="email" type="email" autoComplete="email" />
            <Field label="Телефон" name="phone" type="tel" autoComplete="tel" />
          </fieldset>

          <fieldset className="flex flex-col gap-5">
            <legend className="mb-2 font-serif text-2xl">Доставка</legend>
            <Field label="Город" name="city" autoComplete="address-level2" />
            <Field label="Адрес" name="address" autoComplete="street-address" />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Индекс" name="zip" autoComplete="postal-code" />
              <Field label="Квартира / офис" name="apt" required={false} />
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-4">
            <legend className="mb-2 font-serif text-2xl">Оплата</legend>
            <PayOption
              checked={pay === 'card'}
              onChange={() => setPay('card')}
              title="Банковская карта"
              hint="Visa · Mastercard · МИР"
            />
            <PayOption
              checked={pay === 'delivery'}
              onChange={() => setPay('delivery')}
              title="При получении"
              hint="Оплата курьеру или в пункте выдачи"
            />
            {pay === 'card' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-2 grid gap-5 sm:grid-cols-2"
              >
                <div className="sm:col-span-2">
                  <Field label="Номер карты" name="card" inputMode="numeric" />
                </div>
                <Field label="Срок (ММ/ГГ)" name="exp" />
                <Field label="CVC" name="cvc" inputMode="numeric" />
              </motion.div>
            )}
          </fieldset>
        </div>

        {/* Summary */}
        <aside>
          <div className="lg:sticky lg:top-[calc(var(--header-h)+24px)] border border-hairline bg-cream/30 p-7">
            <h2 className="font-serif text-2xl">Ваш заказ</h2>
            <ul className="mt-6 space-y-4">
              {items.map((item) => (
                <li key={keyOf(item)} className="flex gap-3">
                  <div className="relative aspect-[4/5] w-14 flex-none overflow-hidden bg-cream">
                    <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                    <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[10px] text-canvas">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col">
                    <span className="font-serif text-base leading-tight">{item.name}</span>
                    <span className="text-xs text-ink-mute">
                      {item.color} · {item.size}
                    </span>
                  </div>
                  <span className="text-sm text-ink-soft">{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="my-5 h-px bg-hairline" />
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-soft">Подытог ({count})</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-soft">Доставка</dt>
                <dd>{shipping === 0 ? 'Бесплатно' : formatPrice(shipping)}</dd>
              </div>
            </dl>
            <div className="my-5 h-px bg-hairline" />
            <div className="flex items-baseline justify-between">
              <span className="font-sans text-[12px] uppercase tracking-wider text-ink-mute">
                К оплате
              </span>
              <span className="font-serif text-2xl text-ink">{formatPrice(total)}</span>
            </div>
            <button type="submit" className="btn-primary mt-7 w-full">
              Подтвердить заказ
            </button>
            <p className="mt-4 text-center text-xs text-ink-mute">
              Нажимая кнопку, вы соглашаетесь с условиями.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required = true,
  autoComplete,
  inputMode,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  inputMode?: 'numeric' | 'text' | 'tel' | 'email';
}) {
  return (
    <label className="block">
      <span className="eyebrow mb-2 block">
        {label}
        {!required && <span className="ml-1 normal-case tracking-normal text-ink-mute">— необязательно</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        className="field"
      />
    </label>
  );
}

function PayOption({
  checked,
  onChange,
  title,
  hint,
}: {
  checked: boolean;
  onChange: () => void;
  title: string;
  hint: string;
}) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-4 border px-5 py-4 transition-colors ${
        checked ? 'border-ink' : 'border-hairline hover:border-taupe'
      }`}
    >
      <input
        type="radio"
        name="payment"
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <span
        className={`flex h-5 w-5 flex-none items-center justify-center rounded-full border ${
          checked ? 'border-ink' : 'border-taupe'
        }`}
      >
        {checked && <span className="h-2.5 w-2.5 rounded-full bg-ink" />}
      </span>
      <span className="flex flex-col">
        <span className="text-sm text-ink">{title}</span>
        <span className="text-xs text-ink-mute">{hint}</span>
      </span>
    </label>
  );
}
