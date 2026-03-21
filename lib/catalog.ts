import { collectionMeta, roleMeta } from '@/lib/data/collections';
import { products } from '@/lib/data/products';
import { Product } from '@/lib/types';
import { unique } from '@/lib/utils';

export type CatalogFilters = {
  type?: string;
  color?: string;
  size?: string;
  availability?: string;
  price?: string;
  sort?: string;
};

export function getAllProducts() {
  return products;
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCollection(slug: string) {
  if (slug === 'shop-all') return products;
  if (roleMeta[slug]) return products.filter((product) => product.roleTags.includes(slug as never));
  return products.filter((product) => product.collectionTags.includes(slug) || product.category === slug);
}

export function getRelatedProducts(product: Product, count = 4) {
  return products
    .filter((item) => item.id !== product.id)
    .sort((a, b) => {
      const sharedCollections = b.collectionTags.filter((tag) => product.collectionTags.includes(tag)).length -
        a.collectionTags.filter((tag) => product.collectionTags.includes(tag)).length;
      if (sharedCollections !== 0) return sharedCollections;
      return Number(b.badge === 'Best Seller') - Number(a.badge === 'Best Seller');
    })
    .slice(0, count);
}

export function getFilterOptions(sourceProducts: Product[]) {
  return {
    types: unique(sourceProducts.map((product) => product.category)),
    colors: unique(sourceProducts.flatMap((product) => product.variants.colors?.map((variant) => variant.value) ?? [])),
    sizes: unique(sourceProducts.flatMap((product) => product.variants.sizes?.map((variant) => variant.value) ?? []))
  };
}

export function filterAndSortProducts(sourceProducts: Product[], filters: CatalogFilters) {
  const [minPrice, maxPrice] = (filters.price ?? '').split('-').map((item) => Number(item));

  const filtered = sourceProducts.filter((product) => {
    if (filters.type && filters.type !== 'all' && product.category !== filters.type) return false;
    if (filters.color && filters.color !== 'all' && !product.variants.colors?.some((variant) => variant.value === filters.color)) return false;
    if (filters.size && filters.size !== 'all' && !product.variants.sizes?.some((variant) => variant.value === filters.size)) return false;
    if (filters.availability === 'in-stock' && !product.available) return false;
    if (filters.availability === 'made-to-order' && !product.madeToOrder) return false;
    if (filters.price && filters.price !== 'all') {
      if (Number.isFinite(minPrice) && product.price < minPrice * 100) return false;
      if (Number.isFinite(maxPrice) && maxPrice > 0 && product.price > maxPrice * 100) return false;
    }
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case 'newest':
        return Number(b.badge === 'New') - Number(a.badge === 'New');
      case 'price-low-high':
        return a.price - b.price;
      case 'price-high-low':
        return b.price - a.price;
      default:
        return Number(b.badge === 'Best Seller') - Number(a.badge === 'Best Seller');
    }
  });

  return sorted;
}

export function getCollectionCopy(slug: string) {
  return collectionMeta[slug] ?? roleMeta[slug] ?? { title: 'Collection', description: 'Browse curated SLPA4DAYS picks.' };
}
