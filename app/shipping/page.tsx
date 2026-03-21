import { Metadata } from 'next';
import { ContentPage } from '@/components/sections/content-page';

export const metadata: Metadata = {
  title: 'Shipping',
  description: 'SLPA4DAYS shipping policy for made-to-order items, U.S.-only launch timing, and checkout notes.'
};

export default function ShippingPage() {
  return (
    <ContentPage title="Shipping" intro="Simple launch-era expectations for fulfillment and delivery.">
      <ul className="list-disc space-y-3 pl-5">
        <li>SLPA4DAYS is launching in the U.S. only.</li>
        <li>Most made-to-order items ship in 2–7 business days.</li>
        <li>Shipping cost is calculated at Stripe checkout based on the final order.</li>
        <li>As the fulfillment stack expands, separate packages may happen if items come from different providers.</li>
        <li>Digital tools are intended for future file delivery and do not require physical shipping.</li>
      </ul>
    </ContentPage>
  );
}
