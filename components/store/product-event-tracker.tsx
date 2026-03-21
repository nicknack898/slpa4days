'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/analytics';

export function ProductEventTracker({ productId, slug, price }: { productId: string; slug: string; price: number }) {
  useEffect(() => {
    trackEvent('view_product', { productId, slug, price });
  }, [price, productId, slug]);

  return null;
}
