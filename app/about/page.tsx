import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Reveal, Parallax, Stagger, StaggerItem } from '@/components/motion';

export const metadata: Metadata = {
  title: 'О бренде',
  description:
    'ÉCRU — дом тихой роскоши. Мы создаём вечный гардероб из благородных тканей: меньше вещей, больше смысла.',
  alternates: { canonical: '/about' },
};

const values = [
  {
    t: 'Материал прежде всего',
    d: 'Кашемир, экстратонкий меринос, итальянская шерсть и кожа растительного дубления. Ткань определяет вещь.',
  },
  {
    t: 'Вечный крой',
    d: 'Мы избегаем трендов. Силуэты, которые будут уместны и через десять лет — это и есть настоящая экономия.',
  },
  {
    t: 'Ответственность',
    d: 'Небольшие партии, проверенные мануфактуры, честная цепочка поставок. Никакого перепроизводства.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Intro */}
      <section className="shell pt-[calc(var(--header-h)+60px)] text-center">
        <Reveal>
          <p className="eyebrow mb-5">О бренде</p>
          <h1 className="mx-auto max-w-4xl text-balance font-serif text-4xl font-light leading-[1.1] md:text-6xl lg:text-7xl">
            Роскошь — это не громкость, а уверенность
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-pretty text-[15px] leading-relaxed text-ink-soft">
            ÉCRU родился из простого наблюдения: лучшие вещи в гардеробе — самые тихие. Без логотипов,
            без лишнего. Только безупречная ткань, выверенный крой и время, которое они переживут.
          </p>
        </Reveal>
      </section>

      {/* Big image */}
      <section className="mt-16 lg:mt-24">
        <Reveal>
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream sm:aspect-[16/9]">
            <Parallax className="absolute inset-0" amount={60}>
              <Image
                src="/images/about-1.svg"
                alt="Мастерская ÉCRU"
                fill
                sizes="100vw"
                className="object-cover"
              />
            </Parallax>
          </div>
        </Reveal>
      </section>

      {/* Manifesto */}
      <section className="shell py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow mb-4">Манифест</p>
            <h2 className="font-serif text-3xl font-light leading-tight md:text-4xl">
              Меньше, но лучше
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-5 text-pretty text-[15px] leading-relaxed text-ink-soft">
            <p>
              Мы делаем вещи, которые не нужно заменять каждый сезон. Это значит — выбирать лучшие
              волокна, работать с мастерами, которые знают своё ремесло, и проектировать так, чтобы
              крой служил телу, а не моде.
            </p>
            <p>
              Палитра ÉCRU — это оттенки сырого льна, песка и тёплого камня. Нейтральные тона, которые
              сочетаются между собой и становятся фоном для вас, а не наоборот.
            </p>
            <p>
              Мы верим, что настоящая роскошь незаметна для посторонних, но ощутима каждый день — в том,
              как ткань ложится по фигуре и как вещь стареет красиво.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="shell pb-24 lg:pb-32">
        <Stagger className="grid gap-px overflow-hidden border border-hairline bg-hairline md:grid-cols-3">
          {values.map((v) => (
            <StaggerItem key={v.t} className="bg-canvas p-8 lg:p-10">
              <h3 className="font-serif text-2xl text-ink">{v.t}</h3>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-ink-soft">{v.d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Detail image + CTA */}
      <section className="shell pb-24 lg:pb-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
              <Parallax className="absolute inset-0" amount={40}>
                <Image
                  src="/images/about-2.svg"
                  alt="Детали кроя"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </Parallax>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-serif text-3xl font-light leading-tight md:text-4xl lg:text-5xl">
              Начните свой тихий гардероб
            </h2>
            <p className="mt-6 max-w-md text-pretty text-[15px] leading-relaxed text-ink-soft">
              Несколько безупречных вещей вместо десятка случайных. Откройте коллекцию ÉCRU и выберите
              то, что останется с вами надолго.
            </p>
            <Link href="/catalog" className="btn-primary mt-8">
              Смотреть каталог
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
