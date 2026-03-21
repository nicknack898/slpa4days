'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Select } from '@/components/ui/select';

export function FilterBar({
  types,
  colors,
  sizes
}: {
  types: string[];
  colors: string[];
  sizes: string[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === 'all') params.delete(key);
    else params.set(key, value);
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="card-surface grid gap-4 p-5 md:grid-cols-2 xl:grid-cols-6">
      <Select defaultValue={searchParams.get('type') ?? 'all'} onChange={(event) => updateParam('type', event.target.value)}>
        <option value="all">All product types</option>
        {types.map((item) => <option key={item} value={item}>{item}</option>)}
      </Select>
      <Select defaultValue={searchParams.get('color') ?? 'all'} onChange={(event) => updateParam('color', event.target.value)}>
        <option value="all">Any color</option>
        {colors.map((item) => <option key={item} value={item}>{item}</option>)}
      </Select>
      <Select defaultValue={searchParams.get('size') ?? 'all'} onChange={(event) => updateParam('size', event.target.value)}>
        <option value="all">Any size</option>
        {sizes.map((item) => <option key={item} value={item}>{item}</option>)}
      </Select>
      <Select defaultValue={searchParams.get('availability') ?? 'all'} onChange={(event) => updateParam('availability', event.target.value)}>
        <option value="all">Availability</option>
        <option value="in-stock">In stock</option>
        <option value="made-to-order">Made to order</option>
      </Select>
      <Select defaultValue={searchParams.get('price') ?? 'all'} onChange={(event) => updateParam('price', event.target.value)}>
        <option value="all">Any price</option>
        <option value="0-10">Under $10</option>
        <option value="10-25">$10–$25</option>
        <option value="25-40">$25–$40</option>
        <option value="40-80">$40–$80</option>
      </Select>
      <Select defaultValue={searchParams.get('sort') ?? 'featured'} onChange={(event) => updateParam('sort', event.target.value)}>
        <option value="featured">Featured</option>
        <option value="newest">Newest</option>
        <option value="price-low-high">Price low-high</option>
        <option value="price-high-low">Price high-low</option>
      </Select>
    </div>
  );
}
