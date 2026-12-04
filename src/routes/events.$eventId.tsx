import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { events } from "@/lib/data";

export const Route = createFileRoute("/events/$eventId")({
  loader: ({ params }) => { const event = events.find((e) => e.id === params.eventId); if (!event) throw notFound(); return { event }; },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.event.title} | E club` : "Event not found | E club";
    const d = loaderData?.event.summary ?? "This event does not exist.";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }] };
  },
  notFoundComponent: () => <div className="container-site py-24 text-center"><h1 className="text-3xl font-bold">Event not found</h1><Link to="/events" className="btn-primary mt-6">Back to events</Link></div>,
  component: EventDetails,
});

function EventDetails() {
  const { event: e } = Route.useLoaderData();
  return (
    <>
      <section className="hero-surface border-b border-border">
        <div className="container-site py-10 sm:py-16 md:py-20">
          <Link to="/events" className="text-sm font-semibold text-primary">← All events</Link>
          <span className="badge-site ml-3">{e.category}</span>
          <h1 className="mt-4 max-w-3xl text-balance font-display text-3xl font-bold sm:text-4xl md:text-6xl">{e.title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{e.summary}</p>
          <Link to="/register" search={{ event: e.id }} className="btn-accent mt-6 w-full sm:mt-8 sm:w-auto">Register Now</Link>
        </div>
      </section>
      <section className="container-site grid gap-8 py-16 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold">Agenda</h2>
          <ol className="mt-6 space-y-3">
            {e.agenda.map((a) => <li key={a.time} className="card-site grid grid-cols-[auto_minmax(0,1fr)] gap-4 p-4"><span className="shrink-0 font-display font-bold text-primary">{a.time}</span><span className="min-w-0">{a.item}</span></li>)}
          </ol>
          <h2 className="mt-12 text-2xl font-bold">Speakers</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {e.speakers.map((s) => <div key={s.name} className="card-site grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 p-4"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">{s.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</div><div className="min-w-0"><p className="font-bold">{s.name}</p><p className="text-sm text-muted-foreground">{s.role}</p></div></div>)}
          </div>
        </div>
        <aside className="card-site h-fit space-y-3 p-6">
          <h2 className="text-xl font-bold">Venue & time</h2>
          <p className="flex items-center gap-2"><CalendarDays size={16} />{e.date}</p>
          <p className="flex items-center gap-2"><Clock size={16} />{e.time}</p>
          <p className="flex items-center gap-2"><MapPin size={16} />{e.location}, BATU campus</p>
          <Link to="/register" search={{ event: e.id }} className="btn-primary w-full">Register Now</Link>
        </aside>
      </section>
    </>
  );
}
