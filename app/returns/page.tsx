import { Metadata } from 'next';
import { ContentPage } from '@/components/sections/content-page';

export const metadata: Metadata = {
  title: 'Returns',
  description: 'Read the SLPA4DAYS return policy for made-to-order products, damaged items, and sizing notes.'
};

export default function ReturnsPage() {
  return (
    <ContentPage title="Returns" intro="Launch policies that support a lean, made-to-order catalog.">
      <ul className="list-disc space-y-3 pl-5">
        <li>Because many products are made to order, SLPA4DAYS does not accept returns or exchanges for buyer&apos;s remorse.</li>
        <li>If an item arrives damaged, misprinted, or clearly wrong, please reach out so a replacement or refund can be reviewed.</li>
        <li>Apparel sizing can vary by style, so customers should review the size chart before ordering.</li>
        <li>Questions about order issues can be sent through the contact page.</li>
      </ul>
    </ContentPage>
  );
}
