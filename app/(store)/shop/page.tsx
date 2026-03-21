import { Metadata } from 'next';
import { FilterBar } from '@/components/store/filter-bar';
import { ProductGrid } from '@/components/store/product-grid';
import { filterAndSortProducts, getAllProducts, getFilterOptions } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Shop All',
  description: 'Browse the full SLPA4DAYS catalog of original merch, accessories, gifts, and digital tools.'
};

export default function ShopPage({ searchParams }: { searchParams: Record<string, string | string[] | undefined> }) {
  const allProducts = getAllProducts();
  const filters = Object.fromEntries(Object.entries(searchParams).map(([key, value]) => [key, Array.isArray(value) ? value[0] : value]));
  const filteredProducts = filterAndSortProducts(allProducts, filters);
  const options = getFilterOptions(allProducts);

  return (
    <section className="container-shell space-y-8 py-14">
      <div className="max-w-2xl space-y-4">
        <p className="text-sm uppercase tracking-[0.2em] text-foreground/60">Shop all</p>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Original picks for SLPAs, students, and proud supporters.</h1>
        <p className="text-lg leading-8 text-foreground/70">Easy-to-shop product discovery with simple filters, role-aware catalog data, and room to grow into a full fulfillment backend later.</p>
      </div>
      <FilterBar types={options.types} colors={options.colors} sizes={options.sizes} />
      <ProductGrid products={filteredProducts} />
    </section>
  );
}
