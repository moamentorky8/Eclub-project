import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, CalendarClock, CheckCircle2, HeartHandshake } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { workshops } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/workshops")({
  head: () =>
    seo("Workshops & Activities", "Hands-on workshops, bootcamps and initiatives by E club."),
  component: Workshops,
});

const groups = [
  {
    key: "upcoming",
    title: "Upcoming workshops",
    text: "Book a seat and build your next skill with us.",
    icon: CalendarClock,
  },
  {
    key: "past",
    title: "Past workshops",
    text: "A look back at what members have already learned.",
    icon: CheckCircle2,
  },
  {
    key: "initiative",
    title: "Community initiatives",
    text: "Using what we know to make a difference beyond campus.",
    icon: HeartHandshake,
  },
] as const;

function Workshops() {
  return (
    <>
      <PageHeader
        eyebrow="Workshops & activities"
        title="Learn by making, not just watching."
        text="Short, practical sessions led by students and mentors — with time to ask questions and try everything yourself."
      />
      <div className="container-site section-space space-y-12 md:space-y-16">
        {groups.map((group) => {
          const items = workshops.filter((workshop) => workshop.status === group.key);
          return (
            <section key={group.key} aria-labelledby={`workshops-${group.key}`}>
              <div className="flex items-start gap-4">
                <span className="icon-box">
                  <group.icon size={22} aria-hidden="true" />
                </span>
                <div>
                  <h2 id={`workshops-${group.key}`} className="text-2xl font-bold sm:text-3xl">
                    {group.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground sm:text-base">{group.text}</p>
                </div>
              </div>
              <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {items.map((workshop) => (
                  <article key={workshop.title} className="card-site card-hover flex flex-col p-6">
                    <p className="text-xs font-bold uppercase tracking-wide text-primary">
                      {workshop.when}
                    </p>
                    <h3 className="mt-4 text-xl font-bold">{workshop.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {workshop.desc}
                    </p>
                    {group.key === "upcoming" && (
                      <Link
                        to="/register"
                        className="mt-5 flex min-h-11 items-center gap-2 pt-2 text-sm font-bold text-primary"
                      >
                        Register interest <ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    )}
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
