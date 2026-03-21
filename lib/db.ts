import postgres from 'postgres';
import { env } from '@/lib/env';

const sql = env.databaseUrl ? postgres(env.databaseUrl, { ssl: 'prefer' }) : null;

export async function ensureTables() {
  if (!sql) return;

  await sql`
    create table if not exists email_signups (
      id uuid primary key default gen_random_uuid(),
      email text unique not null,
      source text,
      created_at timestamptz default now()
    )
  `;

  await sql`
    create table if not exists orders (
      id uuid primary key default gen_random_uuid(),
      stripe_session_id text unique,
      customer_name text,
      customer_email text,
      shipping_summary text,
      line_items jsonb not null,
      totals jsonb not null,
      status text not null default 'paid',
      fulfillment_status text not null default 'pending',
      created_at timestamptz default now(),
      updated_at timestamptz default now()
    )
  `;
}

export async function insertEmailSignup(email: string, source: string) {
  if (!sql) return { ok: false, reason: 'DATABASE_URL is not configured.' };
  await ensureTables();
  await sql`insert into email_signups (email, source) values (${email}, ${source}) on conflict (email) do nothing`;
  return { ok: true };
}

export async function insertOrder(order: {
  stripeSessionId: string;
  customerName: string | null;
  customerEmail: string | null;
  shippingSummary: string | null;
  lineItems: unknown;
  totals: unknown;
  status: string;
}) {
  if (!sql) return { ok: false, reason: 'DATABASE_URL is not configured.' };
  await ensureTables();
  await sql`
    insert into orders (stripe_session_id, customer_name, customer_email, shipping_summary, line_items, totals, status)
    values (${order.stripeSessionId}, ${order.customerName}, ${order.customerEmail}, ${order.shippingSummary}, ${order.lineItems as never}, ${order.totals as never}, ${order.status})
    on conflict (stripe_session_id) do nothing
  `;
  return { ok: true };
}
