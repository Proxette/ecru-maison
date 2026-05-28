import Image from 'next/image';
import Link from 'next/link';
import Hero from '@/components/Hero';
import CategoryTiles from '@/components/CategoryTiles';
import ProductCard from '@/components/ProductCard';
import { Reveal, Stagger, StaggerItem, Parallax } from '@/components/motion';
import { getFeatured } from '@/lib/products';

export default function HomePage() {
  const featured = getFeatured();

  return (
    <>
      <Hero />

      {/* Philosophy strip */}
      <section className="shell py-24 lg:py-32">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-6">Философия</p>
          <p className="text-balance font-serif text-2xl font-light leading-snug text-ink sm:text-3xl md:text-4xl">
            Мы верим в гардероб, который служит годами. Благородные ткани, выверенные пропорции
            и тишина вместо логотипов.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-block font-sans text-[12px] uppercase tracking-wider text-ink link-underline"
          >
            История бренда
          </Link>
        </Reveal>
      </section>

      <CategoryTiles />

      {/* Featured */}
      <section className="shell pb-20 lg:pb-28">
        <Reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-3">Избранное</p>
            <h2 className="font-serif text-3xl font-light md:text-4xl lg:text-5xl">
              Вещи сезона
            </h2>
          </div>
          <Link
            href="/catalog"
            className="font-sans text-[12px] uppercase tracking-wider text-ink link-underline"
          >
            Смотреть всё
          </Link>
        </Reveal>

        <Stagger className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {featured.map((p, i) => (
            <StaggerItem key={p.id}>
              <ProductCard product={p} priority={i < 2} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Editorial parallax banner */}
      <section className="relative my-12 h-[70vh] min-h-[460px] w-full overflow-hidden">
        <Parallax className="absolute inset-0" amount={70}>
          <Image
            src="/images/editorial.svg"
            alt="Детали кроя ÉCRU"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </Parallax>
        <div className="absolute inset-0 bg-ink/25" />
        <div className="relative z-10 flex h-full items-center">
          <div className="shell">
            <Reveal className="max-w-xl">
              <p className="font-sans text-[11px] uppercase tracking-luxe text-canvas/85">
                Мастерская
              </p>
              <h2 className="mt-5 font-serif text-3xl font-light leading-tight text-canvas sm:text-4xl md:text-5xl">
                Каждый шов — решение, а не случайность
              </h2>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 border border-canvas/70 px-8 py-4 font-sans text-[12px] uppercase tracking-wider text-canvas transition-colors duration-500 hover:bg-canvas hover:text-ink"
              >
                Узнать больше
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Service promises */}
      <section className="shell py-20 lg:py-24">
        <Stagger className="grid gap-10 border-y border-hairline py-14 md:grid-cols-3">
          {[
            {
              t: 'Благородные ткани',
              d: 'Кашемир, меринос и итальянская шерсть от проверенных мануфактур.',
            },
            {
              t: 'Бесплатная доставка',
              d: 'По России — от 20 000 ₽. Бережная упаковка в каждой посылке.',
            },
            {
              t: '14 дней на возврат',
              d: 'Спокойно примерьте дома. Если не подошло — вернём средства.',
            },
          ].map((item) => (
            <StaggerItem key={item.t} className="text-center md:text-left">
              <h3 className="font-serif text-xl text-ink">{item.t}</h3>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-ink-soft">{item.d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </>
  );
}
