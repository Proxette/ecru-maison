import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { formatPrice } from '@/lib/format';
import { getCategory } from '@/lib/products';

export default function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const hasSecond = product.images.length > 1;
  const category = getCategory(product.category);
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-cream">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          priority={priority}
          className="object-cover transition-all duration-900 ease-silk group-hover:scale-[1.04] group-hover:opacity-0"
        />
        {hasSecond && (
          <Image
            src={product.images[1]}
            alt=""
            aria-hidden
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            className="object-cover opacity-0 transition-all duration-900 ease-silk group-hover:scale-[1.04] group-hover:opacity-100"
          />
        )}
        {product.badge && (
          <span className="absolute left-4 top-4 bg-canvas/90 px-3 py-1 font-sans text-[10px] uppercase tracking-wider text-ink backdrop-blur-sm">
            {product.badge}
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-1">
        {category && <p className="eyebrow">{category.name}</p>}
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-lg leading-tight text-ink transition-colors group-hover:text-ink-soft">
            {product.name}
          </h3>
          <span className="flex-none font-sans text-sm text-ink-soft">
            {formatPrice(product.price)}
          </span>
        </div>
        <div className="mt-1.5 flex items-center gap-1.5">
          {product.colors.map((c) => (
            <span
              key={c.name}
              title={c.name}
              className="h-3 w-3 rounded-full border border-black/10"
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>
    </Link>
  );
}
