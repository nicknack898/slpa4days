export default function Loading() {
  return (
    <section className="container-shell py-20">
      <div className="card-surface flex min-h-64 items-center justify-center p-10 text-center">
        <div className="space-y-3">
          <div className="mx-auto h-10 w-10 animate-pulse rounded-full bg-brand-lavender/70" />
          <p className="text-sm text-foreground/70">Loading the SLPA4DAYS storefront...</p>
        </div>
      </div>
    </section>
  );
}
