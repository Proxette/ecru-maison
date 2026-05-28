import type { Metadata } from 'next';
import { Suspense } from 'react';
import CatalogClient from '@/components/CatalogClient';

export const metadata: Metadata = {
  title: 'Каталог',
  description:
    'Весь ассортимент ÉCRU: пальто, кашемир, костюмы и аксессуары. Фильтры по категории, цвету и размеру.',
  alternates: { canonical: '/catalog' },
};

export default function CatalogPage() {
  return (
    <>
      <section className="border-b border-hairline pt-[var(--header-h)]">
        <div className="shell py-14 text-center lg:py-20">
          <p className="eyebrow mb-4">Коллекция</p>
          <h1 className="font-serif text-4xl font-light md:text-5xl lg:text-6xl">Каталог</h1>
          <p className="mx-auto mt-5 max-w-md text-pretty text-sm leading-relaxed text-ink-soft">
            Вещи, отобранные за крой и материал. Ничего лишнего — только то, что хочется носить долго.
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="shell py-20 text-center text-ink-mute">Загрузка…</div>}>
        <CatalogClient />
      </Suspense>
    </>
  );
}
