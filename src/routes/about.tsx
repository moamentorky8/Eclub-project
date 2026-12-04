import { createFileRoute } from "@tanstack/react-router";
import { Eye, Rocket, Target, UsersRound } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { SectionHeading } from "@/components/site/SectionHeading";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => seo("About Us", "E club's vision, mission, goals, and story."),
  component: About,
});

const blocks = [
  {
    title: "Our vision",
    description: "A campus where every student can build technology that matters.",
    icon: Eye,
  },
  {
    title: "Our mission",
    description:
      "Bridge classroom knowledge and industry practice through hands-on learning and teamwork.",
    icon: Rocket,
  },
  {
    title: "Our goals",
    description:
      "Run 40+ events a year, launch student projects, and connect members with mentors and employers.",
    icon: Target,
  },
];

function About() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Students who learn by building."
        text="Founded in 2023 by a handful of curious students, E club has grown into one of the university's most active communities."
      />
      <section className="container-site section-space">
        <div className="grid gap-5 md:grid-cols-3">
          {blocks.map((block) => (
            <article key={block.title} className="card-site card-hover p-6 sm:p-7">
              <span className="icon-box">
                <block.icon size={22} aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-xl font-bold">{block.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{block.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="container-site grid gap-10 section-space lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Since 2023"
              title="From one empty lab to a growing community."
            />
            <div className="mt-7 flex items-center gap-3 rounded-2xl bg-secondary p-4">
              <span className="icon-box bg-card">
                <UsersRound size={22} aria-hidden="true" />
              </span>
              <p className="text-sm font-semibold">Run by students, open to every discipline.</p>
            </div>
          </div>
          <div className="space-y-5 leading-relaxed text-muted-foreground">
            <p>
              It started with a weekend coding session in an empty lab. A few students wanted a
              place to try ideas without worrying about getting everything right the first time.
            </p>
            <p>
              Today we run bootcamps, hackathons, and community initiatives — organized by five
              committees and supported by faculty mentors. Every activity is built around the same
              idea: you learn more when you make something real.
            </p>
            <blockquote className="border-l-2 border-accent pl-5 font-display text-xl font-semibold leading-relaxed text-foreground">
              “Bring the idea you have today. We’ll help you build the version you can be proud of
              tomorrow.”
            </blockquote>
          </div>
        </div>
      </section>
    </>
  );
}
