import Image from 'next/image';
import Link from 'next/link';
import { categories } from '@/lib/products';
import { Reveal, Stagger, StaggerItem } from './motion';
import { ArrowRight } from './icons';

export default function CategoryTiles() {
  return (
    <section className="shell py-20 lg:py-28">
      <Reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow mb-3">Категории</p>
          <h2 className="font-serif text-3xl font-light md:text-4xl lg:text-5xl">
            С чего начать гардероб
          </h2>
        </div>
        <Link
          href="/catalog"
          className="font-sans text-[12px] uppercase tracking-wider text-ink link-underline"
        >
          Весь каталог
        </Link>
      </Reveal>

      <Stagger className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-5">
        {categories.map((c, i) => (
          <StaggerItem
            key={c.slug}
            className={i === 0 ? 'col-span-2 lg:col-span-2 lg:row-span-2' : ''}
          >
            <Link href={`/catalog?category=${c.slug}`} className="group block h-full">
              <div
                className={`relative overflow-hidden bg-cream ${
                  i === 0 ? 'aspect-[4/5] lg:h-full' : 'aspect-[4/5]'
                }`}
              >
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  sizes="(max-width: 1024px) 50vw, 20vw"
                  className="object-cover transition-transform duration-900 ease-silk group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                  <div>
                    <h3 className="font-serif text-xl text-canvas md:text-2xl">{c.name}</h3>
                    <p className="mt-0.5 font-sans text-[11px] uppercase tracking-wide text-canvas/75">
                      {c.tagline}
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 translate-x-0 text-canvas transition-transform duration-500 ease-silk group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
