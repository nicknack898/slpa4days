'use client';

import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Button } from '@/components/ui/button';
import { useCart } from '@/components/store/cart-provider';
import { trackEvent } from '@/lib/analytics';

const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  : null;

export function CheckoutButton() {
  const { items, subtotal } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    trackEvent('begin_checkout', { itemCount: items.length, subtotal });

    const response = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items })
    });

    const data = await response.json();
    if (!response.ok) {
      setError(data.message ?? 'Unable to start checkout right now.');
      setLoading(false);
      return;
    }

    if (data.url) {
      window.location.href = data.url;
      return;
    }

    const stripe = await stripePromise;
    if (!stripe || !data.sessionId) {
      setError('Checkout is not available just yet. Please check back soon.');
      setLoading(false);
      return;
    }

    await stripe.redirectToCheckout({ sessionId: data.sessionId });
    setLoading(false);
  }

  return (
    <div className="space-y-2">
      <Button onClick={handleCheckout} disabled={loading || items.length === 0} className="w-full">
        {loading ? 'Redirecting...' : 'Checkout with Stripe'}
      </Button>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
