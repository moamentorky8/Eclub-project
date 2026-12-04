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
        <div className="flex flex-wrap gap-2">{cats.map((x) => <button key={x} onClick={() => setC(x)} className={`chip ${c === x ? "chip-active" : ""}`}>{x}</button>)}</div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {list.map((p) => (
            <figure key={p.title} className="card-site card-hover overflow-hidden">
              <img src={`https://loremflickr.com/600/600/${p.tag}?lock=${gallery.indexOf(p) + 1}`} alt={p.title} loading="lazy" className="aspect-square w-full object-cover" />
              <figcaption className="p-3"><p className="font-semibold">{p.title}</p><p className="text-xs text-muted-foreground">{p.cat}</p></figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
