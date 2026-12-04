import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({ head: () => seo("About Us", "E club's vision, mission, goals, and story."), component: About });

const blocks = [
  { t: "Vision", d: "A campus where every student can build technology that matters." },
  { t: "Mission", d: "Bridge classroom knowledge and industry practice through hands-on learning and teamwork." },
  { t: "Goals", d: "Run 40+ events a year, launch student projects, and connect members with mentors and employers." },
];

function About() {
  return (
    <>
      <PageHeader eyebrow="About us" title="Students who learn by building." text="Founded in 2023 by a handful of curious students, E club has grown into one of the university's most active communities." />
      <section className="container-site grid gap-5 py-16 md:grid-cols-3">
        {blocks.map((b) => <div key={b.t} className="card-site p-7"><p className="eyebrow">{b.t}</p><p className="mt-3 text-lg">{b.d}</p></div>)}
      </section>
      <section className="container-site max-w-3xl pb-20">
        <h2 className="text-3xl font-bold">Our story</h2>
        <p className="mt-4 text-muted-foreground">It started with a weekend coding session in an empty lab. Today we run bootcamps, hackathons, and community initiatives — organized by five committees and supported by faculty mentors.</p>
      </section>
    </>
  );
}
