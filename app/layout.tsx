import type { Metadata } from 'next';
import './globals.css';
import { Analytics } from '@vercel/analytics/react';
import { SiteHeader } from '@/components/store/site-header';
import { SiteFooter } from '@/components/store/site-footer';
import { AnnouncementBar } from '@/components/store/announcement-bar';
import { CartProvider } from '@/components/store/cart-provider';
import { brand } from '@/lib/brand';

export const metadata: Metadata = {
  metadataBase: new URL('https://slpa4days.com'),
  title: {
    default: `${brand.name} | ${brand.tagline}`,
    template: `%s | ${brand.name}`
  },
  description: 'Original merch and workday essentials made specifically for SLPAs, students, school teams, clinic teams, and proud supporters.',
  openGraph: {
    title: `${brand.name} | ${brand.tagline}`,
    description: 'Community-first SLPA merch, gifts, and simple tools designed for a niche audience.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <AnnouncementBar />
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </CartProvider>
        <Analytics />
      </body>
    </html>
  );
}
