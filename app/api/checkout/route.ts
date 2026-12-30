import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getProductBySlug } from '@/lib/catalog';
import { env } from '@/lib/env';
import { getStripe } from '@/lib/stripe';

const itemSchema = z.object({
  slug: z.string(),
  quantity: z.number().int().min(1).max(10),
  color: z.string().optional(),
  size: z.string().optional()
});

export async function POST(request: Request) {
  const payload = z.object({ items: z.array(itemSchema).min(1) }).safeParse(await request.json());
  if (!payload.success) {
    return NextResponse.json({ message: 'Cart data is missing or invalid.' }, { status: 400 });
  }

  if (!env.stripeSecretKey) {
    return NextResponse.json({ message: 'Checkout is not available just yet. Please check back soon.' }, { status: 503 });
  }

  const lineItems = payload.data.items.map((item) => {
    const product = getProductBySlug(item.slug);
    if (!product) throw new Error(`Product not found for slug ${item.slug}`);
    if (!product.available) throw new Error(`Product is not available: ${item.slug}`);

    return {
      quantity: item.quantity,
      price_data: {
        currency: 'usd',
        unit_amount: product.price,
        product_data: {
          name: product.title,
          description: [product.subtitle, item.color, item.size].filter(Boolean).join(' • '),
          images: [`${env.appUrl}${product.images[0]}`],
          metadata: {
            productId: product.id,
            slug: product.slug,
            color: item.color ?? '',
            size: item.size ?? ''
          }
        }
      }
    };
  });

  const stripe = getStripe();
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    shipping_address_collection: { allowed_countries: ['US'] },
    success_url: `${env.appUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${env.appUrl}/cart`,
    line_items: lineItems,
    metadata: {
      source: 'slpa4days-store'
    },
    phone_number_collection: { enabled: false },
    allow_promotion_codes: false
  });

  return NextResponse.json({ url: session.url, sessionId: session.id });
}
