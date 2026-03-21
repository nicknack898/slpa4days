export function ContentPage({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <section className="container-shell space-y-8 py-14">
      <div className="max-w-3xl space-y-4">
        <p className="text-sm uppercase tracking-[0.2em] text-foreground/60">SLPA4DAYS</p>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
        <p className="text-lg leading-8 text-foreground/70">{intro}</p>
      </div>
      <div className="card-surface max-w-4xl space-y-6 p-8 leading-7 text-foreground/80">{children}</div>
    </section>
  );
}
