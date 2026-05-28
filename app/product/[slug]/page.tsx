import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductGallery from '@/components/ProductGallery';
import AddToCart from '@/components/AddToCart';
import ProductCard from '@/components/ProductCard';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { ArrowLeft } from '@/components/icons';
import { formatPrice } from '@/lib/format';
import { getProduct, getCategory, getRelated, products } from '@/lib/products';

const SITE = 'https://ecru-maison.example';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProduct(params.slug);
  if (!product) return { title: 'Товар не найден' };
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.name} · ÉCRU`,
      description: product.description,
      images: [{ url: product.images[0], width: 1000, height: 1250, alt: product.name }],
    },
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = getRelated(product);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images.map((i) => `${SITE}${i}`),
    material: product.material,
    brand: { '@type': 'Brand', name: 'ÉCRU' },
    category: category?.name,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'RUB',
      availability: 'https://schema.org/InStock',
      url: `${SITE}/product/${product.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="shell pt-[calc(var(--header-h)+24px)]">
        {/* Breadcrumb */}
        <nav aria-label="Хлебные крошки" className="mb-8 flex items-center gap-2 text-xs text-ink-mute">
          <Link href="/" className="hover:text-ink">
            Главная
          </Link>
          <span>·</span>
          <Link href="/catalog" className="hover:text-ink">
            Каталог
          </Link>
          {category && (
            <>
              <span>·</span>
              <Link href={`/catalog?category=${category.slug}`} className="hover:text-ink">
                {category.name}
              </Link>
            </>
          )}
          <span>·</span>
          <span className="text-ink">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Gallery */}
          <ProductGallery images={product.images} name={product.name} />

          {/* Info */}
          <div className="lg:py-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+28px)]">
              {category && <p className="eyebrow mb-3">{category.name}</p>}
              <h1 className="font-serif text-3xl font-light leading-tight md:text-4xl lg:text-5xl">
                {product.name}
              </h1>
              <p className="mt-4 font-sans text-xl text-ink-soft">{formatPrice(product.price)}</p>

              <p className="mt-7 max-w-prose text-pretty text-[15px] leading-relaxed text-ink-soft">
                {product.description}
              </p>

              <div className="my-9 h-px bg-hairline" />

              <AddToCart product={product} />

              {/* Details */}
              <div className="mt-12">
                <p className="eyebrow mb-4">Детали</p>
                <ul className="space-y-2.5 text-sm text-ink-soft">
                  <li className="flex gap-2">
                    <span className="text-ink-mute">Материал:</span>
                    <span>{product.material}</span>
                  </li>
                  {product.details.map((d) => (
                    <li key={d} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 flex-none rounded-full bg-taupe" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="shell py-24 lg:py-32">
          <Reveal className="mb-12 flex items-end justify-between">
            <h2 className="font-serif text-3xl font-light md:text-4xl">Дополните образ</h2>
            <Link
              href={`/catalog?category=${product.category}`}
              className="hidden font-sans text-[12px] uppercase tracking-wider text-ink link-underline sm:inline-flex"
            >
              Вся категория
            </Link>
          </Reveal>
          <Stagger className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6">
            {related.map((p) => (
              <StaggerItem key={p.id}>
                <ProductCard product={p} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      <div className="shell pb-20">
        <Link
          href="/catalog"
          className="inline-flex items-center gap-2 font-sans text-[12px] uppercase tracking-wider text-ink-soft hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          Назад в каталог
        </Link>
      </div>
    </>
  );
}
