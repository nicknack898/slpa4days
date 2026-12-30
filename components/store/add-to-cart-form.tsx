'use client';

import { useMemo, useState } from 'react';
import { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { useCart } from '@/components/store/cart-provider';

export function AddToCartForm({ product }: { product: Product }) {
  const colorOptions = product.variants.colors ?? [];
  const sizeOptions = product.variants.sizes ?? [];
  const [color, setColor] = useState(colorOptions[0]?.value ?? '');
  const [size, setSize] = useState(sizeOptions[0]?.value ?? '');
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const selectedImage = useMemo(() => product.images[0], [product.images]);

  if (!product.available) {
    return (
      <div className="space-y-3">
        <Button className="w-full" disabled>Coming soon</Button>
        <p className="text-sm text-foreground/70">This item is not available to order yet. Join the email list below to hear when it launches.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {colorOptions.length ? (
        <div className="space-y-2">
          <label className="text-sm font-medium">Color</label>
          <div className="flex flex-wrap gap-2">
            {colorOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setColor(option.value)}
                className={`focus-ring rounded-full border px-4 py-2 text-sm ${color === option.value ? 'border-foreground bg-brand-lavender/40' : 'bg-white'}`}
              >
                {option.value}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {sizeOptions.length ? (
        <div className="space-y-2">
          <label htmlFor="size" className="text-sm font-medium">Size</label>
          <Select id="size" value={size} onChange={(event) => setSize(event.target.value)}>
            {sizeOptions.map((option) => <option key={option.id} value={option.value}>{option.value}</option>)}
          </Select>
        </div>
      ) : null}

      <div className="space-y-2">
        <label htmlFor="quantity" className="text-sm font-medium">Quantity</label>
        <Select id="quantity" value={String(quantity)} onChange={(event) => setQuantity(Number(event.target.value))}>
          {[1,2,3,4,5].map((value) => <option key={value} value={String(value)}>{value}</option>)}
        </Select>
      </div>

      <div className="flex flex-wrap gap-3 text-sm text-foreground/70">
        <button type="button" className="focus-ring rounded-full underline underline-offset-4">View size chart</button>
        <button type="button" className="focus-ring rounded-full underline underline-offset-4">Care instructions</button>
      </div>

      <Button
        className="w-full"
        onClick={() => addItem({ productId: product.id, slug: product.slug, title: product.title, image: selectedImage, price: product.price, color, size, quantity })}
      >
        Add to cart
      </Button>
    </div>
  );
}
