import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { committees } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/committees")({ head: () => seo("Committees", "E club committees and tracks: Web, AI, IoT, Media and PR."), component: Committees });

function Committees() {
  return (
    <>
      <PageHeader eyebrow="Committees & tracks" title="Find your track." text="Every member joins a committee to learn, contribute, and lead." />
      <section className="container-site grid gap-5 py-16 md:grid-cols-2 lg:grid-cols-3">
        {committees.map((c) => (
          <div key={c.name} className="card-site card-hover p-7">
            <p className="font-display text-3xl text-primary">{c.icon}</p>
            <h2 className="mt-3 text-2xl font-bold">{c.name}</h2>
            <p className="mt-2 text-muted-foreground">{c.desc}</p>
            <div className="mt-4 flex flex-wrap gap-2">{c.roles.map((r) => <span key={r} className="badge-site">{r}</span>)}</div>
          </div>
        ))}
      </section>
    </>
  );
}
