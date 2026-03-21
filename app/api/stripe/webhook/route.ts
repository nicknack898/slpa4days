import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { env } from '@/lib/env';
import { insertOrder } from '@/lib/db';
import { getStripe } from '@/lib/stripe';

export async function POST(request: Request) {
  if (!env.stripeSecretKey || !env.stripeWebhookSecret) {
    return NextResponse.json({ message: 'Stripe webhook is not configured yet.' }, { status: 503 });
  }

  const stripe = getStripe();
  const body = await request.text();
  const signature = headers().get('stripe-signature');

  if (!signature) {
    return NextResponse.json({ message: 'Missing Stripe signature.' }, { status: 400 });
  }

  const event = stripe.webhooks.constructEvent(body, signature, env.stripeWebhookSecret);

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    await insertOrder({
      stripeSessionId: session.id,
      customerName: session.customer_details?.name ?? null,
      customerEmail: session.customer_details?.email ?? null,
      shippingSummary: session.customer_details?.address ? `${session.customer_details.address.city ?? ''}, ${session.customer_details.address.state ?? ''}` : null,
      lineItems: session.metadata,
      totals: { amountTotal: session.amount_total, currency: session.currency },
      status: session.payment_status
    });
  }

  if (event.type === 'checkout.session.completed' || event.type === 'payment_intent.succeeded') {
    console.log('printify_submission_placeholder', { type: event.type, id: event.id });
  }

  return NextResponse.json({ received: true });
}
