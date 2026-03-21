import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, HeartHandshake, PackageCheck, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { EmailSignupForm } from '@/components/store/email-signup-form';
import { ProductGrid } from '@/components/store/product-grid';
import { getAllProducts } from '@/lib/catalog';

const featuredCollections = [
  { title: 'Best Sellers', href: '/collections/best-sellers', description: 'The styles and tools the niche keeps reaching for.' },
  { title: 'School-Based Favorites', href: '/collections/school-based-favorites', description: 'Built around campus life, schedule changes, and practical daily use.' },
  { title: 'Retro Collection', href: '/collections/retro-collection', description: 'Soft throwback color with modern, easy-to-gift polish.' },
  { title: 'Coffee & Chaos', href: '/collections/coffee-chaos', description: 'A lightly playful lane for fast mornings and fuller caseloads.' }
];

const roles = [
  { title: 'SLPA Students', href: '/collections/gifts-students', description: 'Encouraging gifts and practical tools for future clinicians.' },
  { title: 'School-Based SLPAs', href: '/collections/gifts-school-based', description: 'Merch and workday essentials shaped by real school routines.' },
  { title: 'Clinic / Medical SLPAs', href: '/collections/gifts-clinic-medical', description: 'Polished pieces that feel right for clinics and healthcare settings.' },
  { title: 'Proud Family', href: '/collections/proud-family-gifts', description: 'Giftable support-system favorites for the people cheering them on.' }
];

export default function HomePage() {
  const bestSellers = getAllProducts().filter((product) => product.collectionTags.includes('best-sellers')).slice(0, 6);

  return (
    <div className="space-y-20 pb-20">
      <section className="container-shell grid gap-8 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <Badge className="bg-brand-sage/60">Original niche merch for SLPAs</Badge>
          <div className="space-y-4">
            <h1 className="max-w-2xl font-display text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
              Merch and workday essentials created for the SLPA crowd.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-foreground/70">
              SLPA4DAYS is a warm, curated storefront for speech-language pathology assistants, students, school teams, clinic teams, and proud supporters who want products that feel specific, polished, and easy to gift.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/shop">Shop the launch <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            <Button asChild variant="outline" size="lg"><Link href="/about">Meet the mission</Link></Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="card-surface p-4"><p className="text-sm font-semibold">18 seeded products</p><p className="mt-1 text-sm text-foreground/65">Ready to demo and easy to expand.</p></div>
            <div className="card-surface p-4"><p className="text-sm font-semibold">U.S. launch ready</p><p className="mt-1 text-sm text-foreground/65">Simple policies, Stripe checkout, no extra complexity.</p></div>
            <div className="card-surface p-4"><p className="text-sm font-semibold">Printify-prepared</p><p className="mt-1 text-sm text-foreground/65">Catalog fields are ready for fulfillment mapping later.</p></div>
          </div>
        </div>
        <div className="card-surface overflow-hidden bg-gradient-to-br from-brand-lavender/50 via-white to-brand-sage/40 p-5">
          <Image src="/placeholders/hero-collage.svg" alt="SLPA4DAYS hero collage with apparel, tote, badge reel, and digital tools" width={1200} height={960} className="w-full rounded-[1.25rem]" priority />
        </div>
      </section>

      <section className="container-shell space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-foreground/60">Best sellers</p>
            <h2 className="mt-2 text-3xl font-semibold">A fast first look at the launch lineup.</h2>
          </div>
          <Link href="/collections/best-sellers" className="text-sm font-medium underline-offset-4 hover:underline">View all</Link>
        </div>
        <ProductGrid products={bestSellers} />
      </section>

      <section className="container-shell space-y-6">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-foreground/60">Featured collections</p>
          <h2 className="mt-2 text-3xl font-semibold">Shop by mood, role, or workday rhythm.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredCollections.map((collection, index) => (
            <Link key={collection.href} href={collection.href} className="card-surface group p-6">
              <div className={`mb-6 rounded-2xl p-8 ${['bg-brand-lavender/50','bg-brand-sage/50','bg-brand-denim/50','bg-brand-blush/40'][index]}`}>
                <p className="text-sm uppercase tracking-[0.24em] text-foreground/60">Curated</p>
              </div>
              <h3 className="text-xl font-semibold">{collection.title}</h3>
              <p className="mt-2 text-sm leading-6 text-foreground/70">{collection.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-shell space-y-6">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-foreground/60">Shop by role</p>
          <h2 className="mt-2 text-3xl font-semibold">The quick way to find the right gift or daily staple.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {roles.map((role) => (
            <Link key={role.href} href={role.href} className="card-surface p-6 hover:-translate-y-0.5">
              <h3 className="text-xl font-semibold">{role.title}</h3>
              <p className="mt-3 text-sm leading-6 text-foreground/70">{role.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-shell grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="card-surface bg-brand-cream/70 p-8">
          <p className="text-sm uppercase tracking-[0.2em] text-foreground/60">Founder-led mission</p>
          <h2 className="mt-2 text-3xl font-semibold">Built for a small but real community.</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-foreground/75">
            SLPA4DAYS exists to make merch and workday essentials specifically for SLPAs — a small but real community that deserves products made for them. The goal is simple: create originals that feel supportive, useful, giftable, and easy to wear into real life.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="card-surface p-6"><HeartHandshake className="h-6 w-6" /><h3 className="mt-4 font-semibold">Community-first</h3><p className="mt-2 text-sm text-foreground/70">Written and merchandised around SLPA realities, not generic therapy tropes.</p></div>
          <div className="card-surface p-6"><ShieldCheck className="h-6 w-6" /><h3 className="mt-4 font-semibold">Secure checkout</h3><p className="mt-2 text-sm text-foreground/70">Hosted Stripe checkout keeps payment handling simple and trustworthy.</p></div>
          <div className="card-surface p-6"><PackageCheck className="h-6 w-6" /><h3 className="mt-4 font-semibold">Made-to-order aware</h3><p className="mt-2 text-sm text-foreground/70">Most apparel and accessories are positioned for a lean, low-inventory launch.</p></div>
        </div>
      </section>

      <section className="container-shell">
        <div className="card-surface grid gap-6 bg-white p-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-foreground/60">Email list</p>
            <h2 className="mt-2 text-3xl font-semibold">Get the launch notes and next restock first.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-foreground/70">We keep it simple in v1: new arrivals, useful updates, and first access to future SLPA-specific drops.</p>
          </div>
          <EmailSignupForm source="homepage" />
        </div>
      </section>
    </div>
  );
}
