import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { members } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/members")({ head: () => seo("Members", "Meet E club's leadership, mentors and members."), component: Members });

const groups = ["All", "Leadership", "Mentor", "Member"] as const;

function Members() {
  const [q, setQ] = useState("");
  const [g, setG] = useState<(typeof groups)[number]>("All");
  const list = members.filter((m) => (g === "All" || m.group === g) && (m.name + m.role).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHeader eyebrow="Members" title="The people behind E club." />
      <section className="container-site py-12">
        <div className="flex flex-col gap-4 md:flex-row md:justify-between">
          <input className="field md:w-80" placeholder="Search by name or role…" value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="flex flex-wrap gap-2">{groups.map((x) => <button key={x} onClick={() => setG(x)} className={`chip ${g === x ? "chip-active" : ""}`}>{x}</button>)}</div>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((m) => (
            <div key={m.name} className="card-site card-hover p-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary font-display text-xl font-bold text-primary">{m.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</div>
              <p className="mt-4 font-bold">{m.name}</p><p className="text-sm text-muted-foreground">{m.role}</p>
              <span className="badge-site mt-3">{m.group}</span>
            </div>
          ))}
          {list.length === 0 && <p className="text-muted-foreground">No members found.</p>}
        </div>
      </section>
    </>
  );
}
