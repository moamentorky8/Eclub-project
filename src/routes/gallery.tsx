import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { gallery } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/gallery")({ head: () => seo("Gallery", "Photos from E club events, sessions and activities."), component: Gallery });

const cats = ["All", "Hackathons", "Workshops", "Talks", "Social"];

function Gallery() {
  const [c, setC] = useState("All");
  const list = gallery.filter((p) => c === "All" || p.cat === c);
  return (
    <>
      <PageHeader eyebrow="Gallery" title="Moments from the club." />
      <section className="container-site py-12">
        <div className="flex gap-2 overflow-x-auto pb-2 sm:flex-wrap" aria-label="Gallery categories">{cats.map((x) => <button key={x} onClick={() => setC(x)} aria-pressed={c === x} className={`chip shrink-0 ${c === x ? "chip-active" : ""}`}>{x}</button>)}</div>
        <div className="mt-5 grid grid-cols-1 gap-4 min-[400px]:grid-cols-2 sm:mt-8 md:grid-cols-4">
          {list.map((p) => (
            <figure key={p.title} className="card-site card-hover overflow-hidden">
              <img src={`https://loremflickr.com/600/600/${p.tag}?lock=${gallery.indexOf(p) + 1}`} alt={p.title} loading="lazy" className="aspect-square w-full object-cover" />
              <figcaption className="p-4"><p className="text-sm font-semibold leading-relaxed sm:text-base">{p.title}</p><p className="mt-1 text-xs text-muted-foreground">{p.cat}</p></figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
