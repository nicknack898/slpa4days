import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { AddToCartForm } from '@/components/store/add-to-cart-form';
import { ProductEventTracker } from '@/components/store/product-event-tracker';
import { ProductGallery } from '@/components/store/product-gallery';
import { ProductGrid } from '@/components/store/product-grid';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/lib/utils';
import { getProductBySlug, getRelatedProducts } from '@/lib/catalog';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: product.title,
    description: product.subtitle,
    openGraph: {
      title: product.title,
      description: product.subtitle
    }
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const relatedProducts = getRelatedProducts(product);

  return (
    <section className="container-shell space-y-14 py-14">
      <ProductEventTracker productId={product.id} slug={product.slug} price={product.price} />
      <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr]">
        <ProductGallery images={product.images} title={product.title} />
        <div className="space-y-6">
          <div className="space-y-3">
            {product.badge ? <Badge>{product.badge}</Badge> : null}
            <h1 className="text-4xl font-semibold tracking-tight">{product.title}</h1>
            <p className="text-lg text-foreground/70">{product.subtitle}</p>
            <div className="flex items-center gap-3 text-lg">
              <span className="font-semibold">{formatPrice(product.price)}</span>
              {product.compareAtPrice ? <span className="text-foreground/40 line-through">{formatPrice(product.compareAtPrice)}</span> : null}
            </div>
          </div>

          <p className="leading-7 text-foreground/80">{product.description}</p>

          <div className="rounded-2xl border border-border bg-white p-5 text-sm text-foreground/70">
            <p><strong>Made to order:</strong> {product.madeToOrder ? 'Yes — this item is printed after you order.' : product.category === 'digital-tools' ? 'No — this is a digital download.' : 'No — this item ships from stock.'}</p>
            <p className="mt-2"><strong>Shipping note:</strong> {product.estimatedFulfillmentText}</p>
            <p className="mt-2"><strong>Secure checkout:</strong> Payment is handled through Stripe.</p>
          </div>

          <AddToCartForm product={product} />

          <div className="space-y-3 rounded-2xl border border-border bg-brand-cream/60 p-5 text-sm leading-6 text-foreground/75">
            {product.details.map((detail) => (
              <p key={detail}>{detail}</p>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-foreground/70">
            <Link href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(product.title + ' from SLPA4DAYS')}`} className="underline underline-offset-4">Share on X</Link>
            <Link href={`mailto:?subject=${encodeURIComponent(product.title)}&body=${encodeURIComponent('Check out this product: ' + product.title)}`} className="underline underline-offset-4">Share by email</Link>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-foreground/60">Related picks</p>
          <h2 className="mt-2 text-3xl font-semibold">You might also like.</h2>
        </div>
        <ProductGrid products={relatedProducts} />
      </div>
    </section>
  );
}
