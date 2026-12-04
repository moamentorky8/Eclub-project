import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarDays, Clock, MapPin, Search } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { events } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/events/")({ head: () => seo("Events", "Upcoming E club events: workshops, talks, hackathons and socials."), component: Events });

const cats = ["All", "Workshop", "Talk", "Hackathon", "Social"] as const;

function Events() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const list = events.filter((e) => (cat === "All" || e.category === cat) && e.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHeader eyebrow="Events" title="What's coming up." />
      <section className="container-site py-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative md:w-80"><Search className="absolute left-3 top-3 text-muted-foreground" size={18} /><input className="field pl-10" placeholder="Search events…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <div className="flex min-w-0 gap-2 overflow-x-auto pb-2 sm:flex-wrap">{cats.map((c) => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`chip shrink-0 ${cat === c ? "chip-active" : ""}`}>{c}</button>)}</div>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {list.map((e) => (
            <div key={e.id} className="card-site card-hover flex flex-col p-6">
              <span className="badge-site self-start">{e.category}</span>
              <h2 className="mt-3 text-xl font-bold">{e.title}</h2>
              <p className="mt-2 text-muted-foreground">{e.summary}</p>
              <div className="mt-4 space-y-1 text-sm text-muted-foreground">
                <p className="flex items-center gap-2"><CalendarDays size={15} />{e.date}</p>
                <p className="flex items-center gap-2"><Clock size={15} />{e.time}</p>
                <p className="flex items-center gap-2"><MapPin size={15} />{e.location}</p>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:flex">
                <Link to="/events/$eventId" params={{ eventId: e.id }} className="btn-outline">Details</Link>
                <Link to="/register" search={{ event: e.id }} className="btn-primary">Register</Link>
              </div>
            </div>
          ))}
          {list.length === 0 && <p className="text-muted-foreground">No events match your search.</p>}
        </div>
      </section>
    </>
  );
}
