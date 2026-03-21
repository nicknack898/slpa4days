'use client';

import { useCart } from '@/components/store/cart-provider';

export function HeaderCartCount() {
  const { items } = useCart();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return <span className="inline-flex min-w-6 items-center justify-center rounded-full bg-brand-lavender px-2 py-0.5 text-xs">{count}</span>;
}
