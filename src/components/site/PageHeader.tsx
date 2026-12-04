export function PageHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <section className="hero-surface border-b border-border">
      <div className="container-site py-16 md:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold md:text-6xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{text}</p>}
      </div>
    </section>
  );
}
