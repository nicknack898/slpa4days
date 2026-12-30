import { Metadata } from 'next';
import { ContentPage } from '@/components/sections/content-page';
import { ContactForm } from '@/components/store/contact-form';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact SLPA4DAYS for order help, product questions, or collaboration ideas.'
};

export default function ContactPage() {
  return (
    <ContentPage title="Contact" intro="For order help, product questions, or collaboration ideas.">
      <ContactForm />
      <p className="text-sm text-foreground/65">For order issues, include your order email and what arrived so we can sort it out quickly.</p>
    </ContentPage>
  );
}
