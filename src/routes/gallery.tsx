import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Camera } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { gallery } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/gallery")({
  head: () => seo("Gallery", "Photos from E club events, sessions and activities."),
  component: Gallery,
});

const categories = ["All", "Hackathons", "Workshops", "Talks", "Social"];

function Gallery() {
  const [category, setCategory] = useState("All");
  const list = gallery.filter((photo) => category === "All" || photo.cat === category);

  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Moments worth remembering."
        text="A snapshot of the workshops, late-night ideas, and people that make E club what it is."
      />
      <section className="container-site section-space">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex min-w-0 gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0"
            aria-label="Gallery categories"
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
          <p
            className="flex shrink-0 items-center gap-2 text-sm font-semibold text-muted-foreground"
            aria-live="polite"
          >
            <Camera size={17} aria-hidden="true" /> {list.length} photos
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 min-[440px]:grid-cols-2 lg:grid-cols-3">
          {list.map((photo) => (
            <figure key={photo.title} className="card-site card-hover group overflow-hidden">
              <div className="relative overflow-hidden bg-secondary">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  width={700}
                  height={520}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="badge-site absolute left-3 top-3 bg-card/90 backdrop-blur-sm">
                  {photo.cat}
                </span>
              </div>
              <figcaption className="flex items-center justify-between gap-3 p-4">
                <p className="font-display font-bold">{photo.title}</p>
                <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
