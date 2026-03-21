import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group card-surface overflow-hidden">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="aspect-[4/4.4] overflow-hidden bg-brand-cream">
          <Image src={product.images[0]} alt={product.title} width={1200} height={1320} className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
        </div>
        <div className="space-y-3 p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold">{product.title}</h3>
              <p className="mt-1 text-sm text-foreground/70">{product.subtitle}</p>
            </div>
            {product.badge ? <Badge>{product.badge}</Badge> : null}
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="font-semibold">{formatPrice(product.price)}</span>
            {product.compareAtPrice ? <span className="text-foreground/45 line-through">{formatPrice(product.compareAtPrice)}</span> : null}
          </div>
        </div>
      </Link>
    </article>
  );
}
