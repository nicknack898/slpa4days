'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCart } from '@/components/store/cart-provider';
import { Button } from '@/components/ui/button';
import { trackEvent } from '@/lib/analytics';

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const { clearCart } = useCart();
  const [message, setMessage] = useState('We are confirming your payment and logging the order details now.');

  useEffect(() => {
    clearCart();
    if (!sessionId) return;

    fetch('/api/orders/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId })
    })
      .then((response) => response.json())
      .then((data) => {
        setMessage(data.message ?? 'Your order was received.');
        trackEvent('purchase', { sessionId });
      })
      .catch(() => setMessage('Your order was received. We could not refresh the order summary in-browser, but the payment flow completed.'));
  }, [clearCart, sessionId]);

  return (
    <section className="container-shell py-20">
      <div className="card-surface mx-auto max-w-2xl space-y-5 p-10 text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-foreground/60">Checkout success</p>
        <h1 className="text-4xl font-semibold tracking-tight">Thanks for shopping SLPA4DAYS.</h1>
        <p className="text-lg leading-8 text-foreground/70">{message}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild><Link href="/shop">Keep shopping</Link></Button>
          <Button asChild variant="outline"><Link href="/shipping">Review shipping details</Link></Button>
        </div>
      </div>
    </section>
  );
}
