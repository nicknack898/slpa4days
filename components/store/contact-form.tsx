'use client';

import { FormEvent, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('loading');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });
      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setFeedback(data.message);
        setName('');
        setEmail('');
        setMessage('');
        return;
      }

      setStatus('error');
      setFeedback(data.message ?? 'Something went wrong. Please try again.');
    } catch {
      setStatus('error');
      setFeedback('Something went wrong. Please try again.');
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
      <Input required maxLength={120} value={name} onChange={(event) => setName(event.target.value)} placeholder="Name" aria-label="Name" />
      <Input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" aria-label="Email" />
      <textarea
        required
        maxLength={4000}
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        className="focus-ring min-h-40 rounded-3xl border border-border p-4 md:col-span-2"
        placeholder="How can we help?"
        aria-label="Message"
      />
      <Button type="submit" disabled={status === 'loading'} className="md:col-span-2 md:w-fit">
        {status === 'loading' ? 'Sending...' : 'Send message'}
      </Button>
      {feedback ? (
        <p role="status" className={`text-sm md:col-span-2 ${status === 'error' ? 'text-red-600' : 'text-foreground/70'}`}>{feedback}</p>
      ) : null}
    </form>
  );
}
