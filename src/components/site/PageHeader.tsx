export function PageHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <section className="hero-surface border-b border-border">
      <div className="container-site py-10 sm:py-16 md:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-balance font-display text-3xl font-bold leading-tight sm:text-4xl md:text-6xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{text}</p>}
      </div>
    </section>
  );
}
