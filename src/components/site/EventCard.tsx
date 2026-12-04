import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import type { Event as ClubEvent } from "@/lib/data";
import { formatEventDate } from "@/lib/utils";

export function EventCard({ event }: { event: ClubEvent }) {
  return (
    <article className="card-site card-hover flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="badge-site">{event.category}</span>
        <span className="font-display text-xs font-semibold text-muted-foreground">
          {formatEventDate(event.date)}
        </span>
      </div>
      <h3 className="mt-5 text-xl font-bold leading-snug">{event.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{event.summary}</p>
      <div className="mt-5 space-y-2 text-sm text-muted-foreground">
        <p className="flex items-center gap-2">
          <Clock size={16} className="shrink-0 text-primary" aria-hidden="true" />
          {event.time}
        </p>
        <p className="flex items-center gap-2">
          <MapPin size={16} className="shrink-0 text-primary" aria-hidden="true" />
          {event.location}
        </p>
      </div>
      <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
        <Link
          to="/events/$eventId"
          params={{ eventId: event.id }}
          className="btn-outline"
          aria-label={`View details for ${event.title}`}
        >
          Details <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <Link to="/register" search={{ event: event.id }} className="btn-primary">
          Register
        </Link>
      </div>
    </article>
  );
}
