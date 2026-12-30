import { NextResponse } from 'next/server';
import { z } from 'zod';
import { insertContactMessage } from '@/lib/db';

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(1).max(4000)
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ message: 'Please add your name, a valid email, and a message.' }, { status: 400 });
  }

  const result = await insertContactMessage(parsed.data);
  if (!result.ok) {
    console.error('contact_message_unavailable', result.reason);
    return NextResponse.json({ message: 'The contact form is not open just yet. Please check back soon.' }, { status: 503 });
  }

  return NextResponse.json({ message: 'Thanks — your message was received. We will reply by email.' });
}
