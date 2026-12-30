# SLPA4DAYS MVP

A production-minded ecommerce MVP for **SLPA4DAYS.com**, built with the Next.js App Router, TypeScript, Tailwind CSS, Stripe Checkout, and a local JSON-like TypeScript catalog for a fast niche launch.

## What is included

- Brand-ready storefront pages: Home, Shop All, collection pages, product pages, About, FAQ, Shipping, Returns, Contact, Cart, and Checkout Success.
- 18 seeded products with original copy, collection tagging, role tagging, price ranges, badges, 4-image gallery support, and Printify-ready placeholders.
- Hosted Stripe Checkout redirect flow with a webhook-ready route and order logging route.
- Postgres-ready email capture and order logging using `DATABASE_URL`.
- Simple analytics support for page-adjacent ecommerce events: `view_product`, `add_to_cart`, `begin_checkout`, and `purchase`.
- Placeholder product visuals stored locally in `public/placeholders` for immediate demos.

## Tech stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui-style component primitives in `components/ui`
- Stripe Checkout
- Postgres / Supabase-compatible `DATABASE_URL`
- Vercel Analytics
- Vercel deployment ready

## Environment variables

Create a `.env.local` file with the values you need:

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
DATABASE_URL=postgres://...
```

### Notes

- `DATABASE_URL` can point to Supabase Postgres, Neon, Railway Postgres, or another standard Postgres instance.
- If Stripe keys are missing, checkout routes stay present but return a friendly configuration warning.
- If `DATABASE_URL` is missing, email signup and order logging routes explain that the database is not configured yet.

## Local setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000`.

## Stripe setup

1. Create a Stripe account and get your publishable + secret API keys.
2. Add the keys to `.env.local`.
3. For local webhook testing, install the Stripe CLI and forward events:
   ```bash
   stripe listen --forward-to localhost:3000/api/stripe/webhook
   ```
4. Copy the webhook signing secret into `STRIPE_WEBHOOK_SECRET`.
5. The store uses a hosted redirect flow from `/api/checkout` and sends customers to `/checkout/success` after payment.

## Supabase / Postgres setup

1. Create a Postgres database.
2. Add the connection string as `DATABASE_URL`.
3. The app auto-creates these tables on first write attempt:
   - `email_signups`
   - `orders`
   - `contact_messages`
4. Recommended extension for UUID generation:
   ```sql
   create extension if not exists pgcrypto;
   ```

## Vercel deployment

1. Push the repository to GitHub.
2. Import the project into Vercel.
3. Add the environment variables listed above in the Vercel project settings.
4. Deploy.
5. Update `NEXT_PUBLIC_APP_URL` to your production domain, such as `https://slpa4days.com`.
6. Add your production Stripe webhook endpoint to Stripe:
   - `https://your-domain.com/api/stripe/webhook`

## Where to replace placeholder branding

- Main brand copy: `lib/brand.ts`
- Homepage messaging: `app/page.tsx`
- Navigation and footer: `components/store/site-header.tsx`, `components/store/site-footer.tsx`
- Placeholder visuals: `public/placeholders/*`
- Seed catalog copy and prices: `lib/data/products.ts`

## Where to connect real Printify IDs later

Each product record in `lib/data/products.ts` already includes fields for:

- `stripePriceId`
- `printifyProductId`
- `printifyVariantMap`
- `madeToOrder`
- `estimatedFulfillmentText`

Recommended next step:

1. Replace placeholder images with final mockups or product photography.
2. Add real Printify product IDs and variant IDs to each product record.
3. Expand `/api/stripe/webhook` to call a future Printify submission function after successful payment.
4. Replace local pricing with Stripe Price IDs if you want Stripe-managed catalog pricing.

## Folder structure

```text
app/
  (store)/
  about/
  api/
  cart/
  checkout/success/
  contact/
  faq/
  returns/
  shipping/
components/
  sections/
  store/
  ui/
lib/
  data/
public/placeholders/
```

## Launch-minded roadmap

- Send contact form messages (stored in the `contact_messages` table) to a support inbox.
- Add real digital download delivery.
- Add transactional email.
- Replace placeholder SVGs with final branded mockups.
- Add Printify order submission and fulfillment status syncing.
