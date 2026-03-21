import Link from 'next/link';
import { EmailSignupForm } from '@/components/store/email-signup-form';

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-white">
      <div className="container-shell grid gap-10 py-14 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Stay close to the next drop.</h2>
          <p className="max-w-xl text-sm leading-6 text-foreground/70">
            Join the SLPA4DAYS list for launch notes, restocks, and new niche essentials created for a small-but-mighty community.
          </p>
          <EmailSignupForm source="footer" />
        </div>
        <div className="space-y-3 text-sm text-foreground/70">
          <p className="font-semibold text-foreground">Shop</p>
          <Link href="/shop">Shop All</Link>
          <Link href="/collections/best-sellers">Best Sellers</Link>
          <Link href="/collections/school-based-favorites">School-Based Favorites</Link>
          <Link href="/collections/retro-collection">Retro Collection</Link>
        </div>
        <div className="space-y-3 text-sm text-foreground/70">
          <p className="font-semibold text-foreground">Help</p>
          <Link href="/faq">FAQ</Link>
          <Link href="/shipping">Shipping</Link>
          <Link href="/returns">Returns</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
