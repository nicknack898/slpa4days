import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  console.log('analytics_event', body);
  return NextResponse.json({ ok: true });
}
