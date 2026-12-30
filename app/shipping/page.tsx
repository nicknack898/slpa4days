import { Metadata } from 'next';
import { ContentPage } from '@/components/sections/content-page';

export const metadata: Metadata = {
  title: 'Shipping',
  description: 'SLPA4DAYS shipping policy: U.S.-only delivery, made-to-order timing, and checkout notes.'
};

export default function ShippingPage() {
  return (
    <ContentPage title="Shipping" intro="What to expect for production and delivery.">
      <ul className="list-disc space-y-3 pl-5">
        <li>SLPA4DAYS currently ships within the U.S. only.</li>
        <li>Most made-to-order items ship in 2–7 business days, plus carrier transit time.</li>
        <li>Shipping cost is calculated at Stripe checkout based on the final order.</li>
        <li>Items produced in different facilities may arrive in separate packages.</li>
        <li>Digital tools are downloads and do not ship physically.</li>
      </ul>
    </ContentPage>
  );
}
