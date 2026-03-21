import { NextResponse } from 'next/server';
import { z } from 'zod';
import { insertEmailSignup } from '@/lib/db';

const schema = z.object({
  email: z.string().email(),
  source: z.string().default('homepage')
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ message: 'Please enter a valid email address.' }, { status: 400 });
  }

  const result = await insertEmailSignup(parsed.data.email, parsed.data.source);
  if (!result.ok) {
    return NextResponse.json({ message: result.reason }, { status: 503 });
  }

  return NextResponse.json({ message: 'You are on the list — thanks for joining SLPA4DAYS.' });
}
