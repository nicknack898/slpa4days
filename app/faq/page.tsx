import { Metadata } from 'next';
import { ContentPage } from '@/components/sections/content-page';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers about shipping times, made-to-order items, digital tools, and checkout.'
};

export default function FAQPage() {
  return (
    <ContentPage title="FAQ" intro="Quick answers to the questions we hear most.">
      <div>
        <h2 className="text-xl font-semibold">Are you shipping internationally?</h2>
        <p className="mt-2">Not yet. SLPA4DAYS currently ships within the U.S. only so fulfillment and support stay simple and reliable.</p>
      </div>
      <div>
        <h2 className="text-xl font-semibold">Are products made to order?</h2>
        <p className="mt-2">Many apparel and accessory items are made to order. Most of those orders ship in about 2–7 business days before transit time.</p>
      </div>
      <div>
        <h2 className="text-xl font-semibold">Do digital tools ship physically?</h2>
        <p className="mt-2">No. Digital tools are downloadable files, so nothing is mailed. They are marked Coming Soon while we finish them — join the email list to hear when they are available.</p>
      </div>
      <div>
        <h2 className="text-xl font-semibold">Is checkout secure?</h2>
        <p className="mt-2">Yes. Checkout is handled through Stripe&apos;s hosted checkout flow so payment details are processed securely.</p>
      </div>
      <div>
        <h2 className="text-xl font-semibold">Can items arrive separately?</h2>
        <p className="mt-2">Yes. Items in the same order are sometimes produced in different facilities, so they may arrive in separate packages.</p>
      </div>
    </ContentPage>
  );
}
