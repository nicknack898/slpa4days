import { Product } from '@/lib/types';
import { ProductCard } from '@/components/store/product-card';

export function ProductGrid({ products, emptyTitle = 'No products match these filters yet.' }: { products: Product[]; emptyTitle?: string }) {
  if (!products.length) {
    return (
      <div className="card-surface flex min-h-72 items-center justify-center p-10 text-center">
        <div className="space-y-3">
          <h3 className="text-xl font-semibold">{emptyTitle}</h3>
          <p className="text-sm text-foreground/65">Try a different price range or clear one of the selected filters.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
