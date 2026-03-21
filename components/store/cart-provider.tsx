'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem } from '@/lib/types';
import { trackEvent } from '@/lib/analytics';

type CartContextValue = {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

const storageKey = 'slpa4days-cart';

function getItemKey(item: Pick<CartItem, 'productId' | 'color' | 'size'>) {
  return `${item.productId}:${item.color ?? 'default'}:${item.size ?? 'default'}`;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    if (stored) {
      setItems(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items]);

  const value = useMemo(() => ({
    items,
    addItem: (item: CartItem) => {
      setItems((current) => {
        const key = getItemKey(item);
        const existing = current.find((entry) => getItemKey(entry) === key);
        if (existing) {
          return current.map((entry) => getItemKey(entry) === key ? { ...entry, quantity: entry.quantity + item.quantity } : entry);
        }
        return [...current, item];
      });
      trackEvent('add_to_cart', { productId: item.productId, quantity: item.quantity, price: item.price });
    },
    removeItem: (key: string) => setItems((current) => current.filter((entry) => getItemKey(entry) !== key)),
    updateQuantity: (key: string, quantity: number) => setItems((current) => current.map((entry) => getItemKey(entry) === key ? { ...entry, quantity: Math.max(1, quantity) } : entry)),
    clearCart: () => setItems([]),
    subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider.');
  return context;
}

export function cartItemKey(item: Pick<CartItem, 'productId' | 'color' | 'size'>) {
  return getItemKey(item);
}
