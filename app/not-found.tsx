import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <section className="container-shell py-20">
      <div className="card-surface mx-auto max-w-2xl space-y-5 p-10 text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-foreground/60">Not found</p>
        <h1 className="text-4xl font-semibold">We could not find that page.</h1>
        <p className="text-foreground/70">Try shopping the launch catalog or head back to the homepage.</p>
        <div className="flex justify-center gap-3">
          <Button asChild><Link href="/">Home</Link></Button>
          <Button asChild variant="outline"><Link href="/shop">Shop all</Link></Button>
        </div>
      </div>
    </section>
  );
}
