import { Metadata } from 'next';
import { ContentPage } from '@/components/sections/content-page';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers about product timing, made-to-order details, digital tools, checkout, and launch limitations.'
};

export default function FAQPage() {
  return (
    <ContentPage title="FAQ" intro="Quick answers for a clean launch experience.">
      <div>
        <h2 className="text-xl font-semibold">Are you shipping internationally?</h2>
        <p className="mt-2">Not at launch. SLPA4DAYS is U.S. only for the MVP so fulfillment and support can stay simple and reliable.</p>
      </div>
      <div>
        <h2 className="text-xl font-semibold">Are products made to order?</h2>
        <p className="mt-2">Many apparel and accessory items are made to order. Most of those orders ship in about 2–7 business days before transit time.</p>
      </div>
      <div>
        <h2 className="text-xl font-semibold">Do digital tools ship physically?</h2>
        <p className="mt-2">No. Digital tools are set up as future-ready download products. The MVP catalog is prepared for that delivery flow later.</p>
      </div>
      <div>
        <h2 className="text-xl font-semibold">Is checkout secure?</h2>
        <p className="mt-2">Yes. Checkout is handled through Stripe&apos;s hosted checkout flow so payment details are processed securely.</p>
      </div>
      <div>
        <h2 className="text-xl font-semibold">Can items arrive separately?</h2>
        <p className="mt-2">Yes. As fulfillment expands, separate packages may happen when different providers or production paths are involved.</p>
      </div>
    </ContentPage>
  );
}
