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
      <p>Instead of trying to do everything at once, we keep the focus narrow: original designs, easy-to-shop collections, and simple, clearly written policies.</p>
      <p>Most items are made to order, which keeps waste low and lets us add new designs as the community asks for them. If there is something you wish existed for SLPAs, tell us through the contact page.</p>
    </ContentPage>
  );
}
