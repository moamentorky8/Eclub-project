import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CalendarDays, Clock, MapPin } from "lucide-react";
import { events } from "@/lib/data";
import { formatEventDate, getInitials } from "@/lib/utils";

export const Route = createFileRoute("/events/$eventId")({
  loader: ({ params }) => {
    const event = events.find((item) => item.id === params.eventId);
    if (!event) throw notFound();
    return { event };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.event.title} | E club` : "Event not found | E club";
    const description = loaderData?.event.summary ?? "This event does not exist.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-site section-space text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-3xl font-bold">Event not found</h1>
      <p className="mt-3 text-muted-foreground">
        This event may have moved or is no longer available.
      </p>
      <Link to="/events" className="btn-primary mt-6">
        Back to events
      </Link>
    </div>
  ),
  component: EventDetails,
});

function EventDetails() {
  const { event } = Route.useLoaderData();

  return (
    <>
      <section className="hero-surface border-b border-border">
        <div className="container-site py-10 sm:py-14 md:py-20">
          <Link
            to="/events"
            className="flex min-h-11 w-fit items-center gap-2 text-sm font-bold text-primary"
          >
            <ArrowLeft size={16} aria-hidden="true" /> All events
          </Link>
          <span className="badge-site mt-5">{event.category}</span>
          <h1 className="mt-4 max-w-4xl text-balance font-display text-4xl font-bold leading-[1.08] sm:text-5xl md:text-6xl">
            {event.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {event.summary}
          </p>
          <div className="mt-7 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap">
            <span className="badge-site gap-2 bg-card px-3 py-2 text-foreground">
              <CalendarDays size={16} className="text-primary" aria-hidden="true" />
              {formatEventDate(event.date)}
            </span>
            <span className="badge-site gap-2 bg-card px-3 py-2 text-foreground">
              <Clock size={16} className="text-primary" aria-hidden="true" />
              {event.time}
            </span>
            <span className="badge-site gap-2 bg-card px-3 py-2 text-foreground">
              <MapPin size={16} className="text-primary" aria-hidden="true" />
              {event.location}
            </span>
          </div>
          <Link
            to="/register"
            search={{ event: event.id }}
            className="btn-accent mt-8 w-full sm:w-auto"
          >
            Register now <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="container-site grid gap-10 section-space lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          <p className="eyebrow">Your day, planned</p>
          <h2 className="section-title">Event agenda</h2>
          <ol className="mt-7 space-y-3">
            {event.agenda.map((item, index) => (
              <li
                key={item.time}
                className="card-site grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-4 p-4 sm:grid-cols-[5rem_minmax(0,1fr)] sm:p-5"
              >
                <span className="font-display text-sm font-bold text-primary sm:text-base">
                  {item.time}
                </span>
                <span className="min-w-0 border-l border-border pl-4 font-medium sm:pl-5">
                  <span className="mr-2 text-xs text-muted-foreground">0{index + 1}</span>
                  {item.item}
                </span>
              </li>
            ))}
          </ol>

          <p className="eyebrow mt-12">Meet your guides</p>
          <h2 className="section-title">Speakers & mentors</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {event.speakers.map((speaker) => (
              <article key={speaker.name} className="card-site flex items-center gap-4 p-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-secondary font-display font-bold text-primary">
                  {getInitials(speaker.name)}
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold">{speaker.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{speaker.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="card-site h-fit p-6 lg:sticky lg:top-28">
          <p className="eyebrow">Event details</p>
          <h2 className="mt-3 text-2xl font-bold">Save your seat</h2>
          <div className="mt-6 space-y-4 text-sm">
            <p className="flex items-start gap-3">
              <CalendarDays size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <span>{formatEventDate(event.date)}</span>
            </p>
            <p className="flex items-start gap-3">
              <Clock size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <span>{event.time}</span>
            </p>
            <p className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <span>{event.location}, BATU campus</span>
            </p>
          </div>
          <Link to="/register" search={{ event: event.id }} className="btn-primary mt-7 w-full">
            Register now
          </Link>
          <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
            Choose this event on the registration form and complete your details.
          </p>
        </aside>
      </section>
    </>
  );
}
