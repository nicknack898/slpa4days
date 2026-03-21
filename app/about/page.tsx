import { Metadata } from 'next';
import { ContentPage } from '@/components/sections/content-page';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn the founder-led mission behind SLPA4DAYS and why the store focuses specifically on SLPAs.'
};

export default function AboutPage() {
  return (
    <ContentPage
      title="About SLPA4DAYS"
      intro="A warm, founder-led store built around a small-but-real community that deserves original products made with them in mind."
    >
      <p>SLPA4DAYS exists to make merch and workday essentials specifically for SLPAs — a small but real community that deserves products made for them.</p>
      <p>The store was imagined for the people doing meaningful, often fast-moving support work: SLPAs in schools, SLPAs in clinics and medical spaces, students getting ready for the role, and families who want a gift that feels genuinely specific.</p>
      <p>Instead of trying to do everything at launch, this MVP keeps the focus narrow: original products, easy-to-shop collections, simple policies, and a flexible catalog structure that can grow into Printify fulfillment and a richer backend later.</p>
      <p>Every product in the v1 catalog uses original copy and placeholder visuals so the brand can move quickly now and swap in final production assets later without rebuilding the whole storefront.</p>
    </ContentPage>
  );
}
