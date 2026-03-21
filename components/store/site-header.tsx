import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { brand } from '@/lib/brand';
import { HeaderCartCount } from '@/components/store/site-header-client';

const navItems = [
  { href: '/shop', label: 'Shop All' },
  { href: '/collections/best-sellers', label: 'Best Sellers' },
  { href: '/collections/new-arrivals', label: 'New Arrivals' },
  { href: '/collections/apparel', label: 'Apparel' },
  { href: '/collections/stickers', label: 'Stickers' },
  { href: '/collections/badge-reels', label: 'Badge Reels' },
  { href: '/collections/drinkware', label: 'Drinkware' },
  { href: '/collections/totes', label: 'Totes' },
  { href: '/collections/digital-tools', label: 'Digital Tools' }
];

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background/95 backdrop-blur">
      <div className="container-shell flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <Link href="/" className="focus-ring inline-flex rounded-md text-2xl font-semibold tracking-[0.08em]">
            {brand.name}
          </Link>
          <p className="text-sm text-foreground/70">{brand.tagline}</p>
        </div>
        <nav className="flex flex-wrap gap-4 text-sm text-foreground/80">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="focus-ring rounded-md hover:text-foreground">
              {item.label}
            </Link>
          ))}
          <Link href="/about" className="focus-ring rounded-md hover:text-foreground">About</Link>
          <Link href="/faq" className="focus-ring rounded-md hover:text-foreground">FAQ</Link>
          <Link href="/contact" className="focus-ring rounded-md hover:text-foreground">Contact</Link>
        </nav>
        <Link href="/cart" className="focus-ring inline-flex items-center gap-2 self-start rounded-full border border-border bg-white px-4 py-2 text-sm font-medium lg:self-auto">
          <ShoppingBag className="h-4 w-4" />
          Cart
          <HeaderCartCount />
        </Link>
      </div>
    </header>
  );
}
