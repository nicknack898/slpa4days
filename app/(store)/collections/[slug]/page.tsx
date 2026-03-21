import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { FilterBar } from '@/components/store/filter-bar';
import { ProductGrid } from '@/components/store/product-grid';
import { filterAndSortProducts, getCollectionCopy, getFilterOptions, getProductsByCollection } from '@/lib/catalog';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const copy = getCollectionCopy(params.slug);
  return {
    title: copy.title,
    description: copy.description
  };
}

export default function CollectionPage({ params, searchParams }: { params: { slug: string }; searchParams: Record<string, string | string[] | undefined> }) {
  const products = getProductsByCollection(params.slug);
  if (!products.length) notFound();

  const filters = Object.fromEntries(Object.entries(searchParams).map(([key, value]) => [key, Array.isArray(value) ? value[0] : value]));
  const filteredProducts = filterAndSortProducts(products, filters);
  const options = getFilterOptions(products);
  const copy = getCollectionCopy(params.slug);

  return (
    <section className="container-shell space-y-8 py-14">
      <div className="max-w-2xl space-y-4">
        <p className="text-sm uppercase tracking-[0.2em] text-foreground/60">Collection</p>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{copy.title}</h1>
        <p className="text-lg leading-8 text-foreground/70">{copy.description}</p>
      </div>
      <FilterBar types={options.types} colors={options.colors} sizes={options.sizes} />
      <ProductGrid products={filteredProducts} emptyTitle="This collection is waiting on a few more launch items." />
    </section>
  );
}
