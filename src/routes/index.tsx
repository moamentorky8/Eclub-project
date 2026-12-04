import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays } from "lucide-react";
import { events, news, committees } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => seo("Home", "E club — the tech & innovation student club at Borg El Arab Technological University."),
  component: Index,
});

const stats = [{ n: "250+", l: "Members" }, { n: "40+", l: "Events a year" }, { n: "5", l: "Committees" }, { n: "12", l: "Awards" }];

function Index() {
  return (
    <>
      <section className="hero-surface">
        <div className="container-site grid items-center gap-8 py-10 sm:gap-12 sm:py-20 md:py-28 lg:grid-cols-2">
          <div className="min-w-0">
            <p className="eyebrow">Borg El Arab Technological University</p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.1] sm:text-5xl md:text-7xl">Build. Learn. <span className="text-primary">Innovate.</span></h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">E club is where students turn ideas into real projects — through workshops, hackathons, and a community that ships.</p>
            <div className="mt-6 grid gap-3 sm:mt-8 sm:flex">
              <Link to="/register" className="btn-accent">Join an event <ArrowRight size={18} /></Link>
              <Link to="/about" className="btn-outline">About the club</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.l} className="card-site card-hover p-4 sm:p-6">
                <p className="font-display text-3xl font-bold text-primary sm:text-4xl">{s.n}</p>
                <p className="mt-1 text-sm font-semibold text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-16">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:justify-between"><h2 className="min-w-0 text-2xl font-bold sm:text-3xl">Upcoming events</h2><Link to="/events" className="flex min-h-11 shrink-0 items-center font-semibold text-primary">See all →</Link></div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {events.slice(0, 3).map((e) => (
            <Link key={e.id} to="/events/$eventId" params={{ eventId: e.id }} className="card-site card-hover p-6">
              <span className="badge-site">{e.category}</span>
              <h3 className="mt-3 text-xl font-bold">{e.title}</h3>
              <p className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2 text-sm text-muted-foreground"><CalendarDays size={16} className="mt-0.5 shrink-0" /><span className="min-w-0">{e.date} · {e.location}</span></p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-ink text-ink-foreground">
        <div className="container-site py-16">
          <h2 className="text-3xl font-bold">Our committees</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {committees.map((c) => (
              <Link key={c.name} to="/committees" className="rounded-xl border border-ink-foreground/15 p-5 transition hover:border-accent">
                <p className="font-display text-2xl text-accent">{c.icon}</p><p className="mt-2 font-bold">{c.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-16">
        <h2 className="text-3xl font-bold">Latest news</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {news.map((n) => (
            <article key={n.title} className="card-site card-hover p-6"><p className="text-sm text-muted-foreground">{n.date}</p><h3 className="mt-2 text-lg font-bold">{n.title}</h3></article>
          ))}
        </div>
      </section>
    </>
  );
}
