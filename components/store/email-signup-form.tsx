'use client';

import { FormEvent, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function EmailSignupForm({ source = 'homepage' }: { source?: string }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('loading');

    const response = await fetch('/api/email-signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, source })
    });

    const data = await response.json();

    if (response.ok) {
      setStatus('success');
      setMessage(data.message);
      setEmail('');
      return;
    }

    setStatus('error');
    setMessage(data.message ?? 'Something went wrong. Please try again.');
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          required
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email for launch notes + new drops"
          aria-label="Email address"
        />
        <Button type="submit" disabled={status === 'loading'} className="sm:min-w-36">
          {status === 'loading' ? 'Saving...' : 'Join the list'}
        </Button>
      </div>
      {message ? <p className="text-sm text-foreground/70">{message}</p> : null}
    </form>
  );
}
