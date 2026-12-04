export function PageHeader({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <section className="hero-surface border-b border-border">
      <div className="container-site relative py-12 sm:py-16 md:py-20">
        <div className="max-w-4xl">
          <p className="eyebrow flex items-center gap-2 before:h-px before:w-8 before:bg-primary">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-balance font-display text-4xl font-bold leading-[1.08] sm:text-5xl md:text-6xl">
            {title}
          </h1>
          {text && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {text}
            </p>
          )}
        </div>
        <p
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 right-6 hidden font-display text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground/50 lg:block"
        >
          E club / BATU
        </p>
      </div>
    </section>
  );
}
