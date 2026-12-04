import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, SearchX } from "lucide-react";
import { EventCard } from "@/components/site/EventCard";
import { PageHeader } from "@/components/site/PageHeader";
import { events } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/events/")({
  head: () => seo("Events", "Upcoming E club events: workshops, talks, hackathons and socials."),
  component: Events,
});

const categories = ["All", "Workshop", "Talk", "Hackathon", "Social"] as const;

function Events() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const normalizedQuery = query.trim().toLowerCase();
  const list = events.filter(
    (event) =>
      (category === "All" || event.category === category) &&
      `${event.title} ${event.summary}`.toLowerCase().includes(normalizedQuery),
  );

  return (
    <>
      <PageHeader
        eyebrow="Events"
        title="What’s coming up."
        text="Workshops, talks, hackathons, and social nights — there’s always something new to try."
      />
      <section className="container-site section-space">
        <div className="card-site flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
          <label className="relative block md:w-80">
            <span className="sr-only">Search events</span>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
              size={18}
              aria-hidden="true"
            />
            <input
              type="search"
              className="field pl-11"
              placeholder="Search events…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <div
            className="flex min-w-0 gap-2 overflow-x-auto pb-1 md:flex-wrap md:pb-0"
            aria-label="Event categories"
          >
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className={`chip shrink-0 ${category === item ? "chip-active" : ""}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          Showing {list.length} {list.length === 1 ? "event" : "events"}
        </p>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {list.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
        {list.length === 0 && (
          <div className="card-site mt-4 p-10 text-center">
            <SearchX className="mx-auto text-muted-foreground" size={36} aria-hidden="true" />
            <h2 className="mt-4 text-xl font-bold">No events found</h2>
            <p className="mt-2 text-muted-foreground">
              Try another keyword or choose a different category.
            </p>
            <button
              type="button"
              className="btn-outline mt-5"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </>
  );
}
