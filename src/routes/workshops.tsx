import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { workshops } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/workshops")({ head: () => seo("Workshops & Activities", "Hands-on workshops, bootcamps and initiatives by E club."), component: Workshops });

const groups = [{ k: "upcoming", t: "Upcoming" }, { k: "past", t: "Past" }, { k: "initiative", t: "Initiatives" }];

function Workshops() {
  return (
    <>
      <PageHeader eyebrow="Workshops & activities" title="Learn with your hands." />
      {groups.map((g) => (
        <section key={g.k} className="container-site py-10">
          <h2 className="text-2xl font-bold">{g.t}</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {workshops.filter((w) => w.status === g.k).map((w) => (
              <div key={w.title} className="card-site card-hover p-6"><p className="text-sm font-semibold text-primary">{w.when}</p><h3 className="mt-2 text-lg font-bold">{w.title}</h3><p className="mt-1 text-muted-foreground">{w.desc}</p></div>
            ))}
          </div>
        </section>
      ))}
      <div className="pb-10" />
    </>
  );
}
