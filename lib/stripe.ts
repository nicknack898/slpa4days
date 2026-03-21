import Stripe from 'stripe';
import { env } from '@/lib/env';

export function getStripe() {
  if (!env.stripeSecretKey) {
    throw new Error('STRIPE_SECRET_KEY is not configured.');
  }

  return new Stripe(env.stripeSecretKey, {
    apiVersion: '2025-02-24.acacia'
  });
}
