import { NextResponse } from 'next/server';
import { z } from 'zod';
import { insertOrder } from '@/lib/db';
import { env } from '@/lib/env';
import { getStripe } from '@/lib/stripe';

const schema = z.object({ sessionId: z.string() });

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ message: 'Missing checkout session ID.' }, { status: 400 });
  }

  if (!env.stripeSecretKey) {
    return NextResponse.json({ message: 'Order logging is ready, but Stripe is not configured in this environment.' }, { status: 503 });
  }

  const stripe = getStripe();
  const session = await stripe.checkout.sessions.retrieve(parsed.data.sessionId, {
    expand: ['line_items', 'customer_details']
  });

  const lineItems = session.line_items?.data.map((item) => ({
    description: item.description,
    quantity: item.quantity,
    amount_total: item.amount_total
  })) ?? [];

  const shippingSummary = [
    session.customer_details?.address?.line1,
    session.customer_details?.address?.city,
    session.customer_details?.address?.state,
    session.customer_details?.address?.postal_code
  ].filter(Boolean).join(', ');

  const result = await insertOrder({
    stripeSessionId: session.id,
    customerName: session.customer_details?.name ?? null,
    customerEmail: session.customer_details?.email ?? null,
    shippingSummary: shippingSummary || null,
    lineItems,
    totals: {
      amountSubtotal: session.amount_subtotal,
      amountTotal: session.amount_total,
      currency: session.currency
    },
    status: session.payment_status
  });

  return NextResponse.json({
    message: result.ok ? 'Your order was received and logged successfully.' : `Payment succeeded. ${result.reason}`
  });
}
