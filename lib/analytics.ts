'use client';

import { track } from '@vercel/analytics';

type AnalyticsPayload = Record<string, string | number | boolean | null>;

export function trackEvent(event: 'view_product' | 'add_to_cart' | 'begin_checkout' | 'purchase', payload: AnalyticsPayload) {
  track(event, payload);

  fetch('/api/analytics', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event, payload })
  }).catch(() => {
    // no-op in MVP fallback path
  });
}
