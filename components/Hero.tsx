'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="relative h-[92vh] min-h-[600px] w-full overflow-hidden bg-sand">
      <motion.div
        className="absolute inset-0"
        initial={reduce ? { opacity: 0 } : { scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease }}
      >
        <Image
          src="/images/hero.svg"
          alt="ÉCRU — межсезонная коллекция"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/20 to-ink/10" />
      </motion.div>

      <div className="relative z-10 flex h-full items-end">
        <div className="shell w-full pb-16 md:pb-24">
          <div className="max-w-2xl">
            <motion.p
              className="font-sans text-[11px] uppercase tracking-luxe text-canvas/90"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.6 }}
            >
              Коллекция · Межсезонье
            </motion.p>
            <motion.h1
              className="mt-5 font-serif text-4xl font-light leading-[1.08] text-canvas sm:text-5xl md:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease, delay: 0.75 }}
            >
              Роскошь, которая
              <br />
              не повышает голос
            </motion.h1>
            <motion.div
              className="mt-9 flex flex-wrap items-center gap-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.95 }}
            >
              <Link
                href="/catalog"
                className="inline-flex items-center justify-center gap-2 bg-canvas px-9 py-4 font-sans text-[12px] uppercase tracking-wider text-ink transition-all duration-500 ease-silk hover:bg-cream"
              >
                Смотреть каталог
              </Link>
              <Link
                href="/about"
                className="font-sans text-[12px] uppercase tracking-wider text-canvas link-underline"
              >
                О бренде
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
      >
        <span className="block h-12 w-px animate-pulse bg-canvas/60" />
      </motion.div>
    </section>
  );
}
