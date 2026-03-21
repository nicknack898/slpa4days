'use client';

import Image from 'next/image';
import Link from 'next/link';
import { cartItemKey, useCart } from '@/components/store/cart-provider';
import { CheckoutButton } from '@/components/store/checkout-button';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const { items, subtotal, removeItem, updateQuantity } = useCart();

  return (
    <section className="container-shell space-y-8 py-14">
      <div className="max-w-2xl space-y-4">
        <p className="text-sm uppercase tracking-[0.2em] text-foreground/60">Cart</p>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Review your cart before checkout.</h1>
        <p className="text-lg leading-8 text-foreground/70">Edit quantities, remove items, and head to Stripe checkout when you&apos;re ready.</p>
      </div>

      {!items.length ? (
        <div className="card-surface space-y-4 p-8">
          <h2 className="text-2xl font-semibold">Your cart is empty.</h2>
          <p className="text-foreground/70">Start with best sellers, school-based favorites, or shop the full launch catalog.</p>
          <Button asChild className="w-fit"><Link href="/shop">Browse products</Link></Button>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            {items.map((item) => {
              const key = cartItemKey(item);
              return (
                <div key={key} className="card-surface flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                  <Image src={item.image} alt={item.title} width={112} height={112} className="h-28 w-28 rounded-2xl object-cover" />
                  <div className="flex-1 space-y-2">
                    <h2 className="text-lg font-semibold">{item.title}</h2>
                    <p className="text-sm text-foreground/70">{item.color} {item.size ? `• ${item.size}` : ''}</p>
                    <p className="text-sm font-medium">{formatPrice(item.price)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Select value={String(item.quantity)} onChange={(event) => updateQuantity(key, Number(event.target.value))}>
                      {[1,2,3,4,5].map((value) => <option key={value} value={String(value)}>{value}</option>)}
                    </Select>
                    <Button variant="ghost" onClick={() => removeItem(key)}>Remove</Button>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="card-surface h-fit space-y-5 p-6">
            <h2 className="text-2xl font-semibold">Order summary</h2>
            <div className="flex items-center justify-between text-sm">
              <span>Subtotal</span>
              <span className="font-semibold">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-sm text-foreground/70">Shipping is calculated at checkout. Separate packages may happen later if fulfillment providers differ.</p>
            <CheckoutButton />
          </aside>
        </div>
      )}
    </section>
  );
}
