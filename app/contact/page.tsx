import { Metadata } from 'next';
import { ContentPage } from '@/components/sections/content-page';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact SLPA4DAYS for order issues, launch questions, or wholesale-style requests.'
};

export default function ContactPage() {
  return (
    <ContentPage title="Contact" intro="For launch questions, order help, or future collaboration ideas.">
      <form className="grid gap-4 md:grid-cols-2">
        <Input placeholder="Name" aria-label="Name" />
        <Input type="email" placeholder="Email" aria-label="Email" />
        <textarea className="focus-ring min-h-40 rounded-3xl border border-border p-4 md:col-span-2" placeholder="How can we help?" aria-label="Message" />
        <Button type="button" className="md:col-span-2 md:w-fit">Send message</Button>
      </form>
      <p className="text-sm text-foreground/65">This MVP includes a ready-for-real-use contact page UI. Connect it to your preferred support inbox or form service in the next iteration.</p>
    </ContentPage>
  );
}
