import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CommitteeIcon } from "@/components/site/CommitteeIcon";
import { PageHeader } from "@/components/site/PageHeader";
import { committees } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/committees")({
  head: () => seo("Committees", "E club committees and tracks: Web, AI, IoT, Media and PR."),
  component: Committees,
});

function Committees() {
  return (
    <>
      <PageHeader
        eyebrow="Committees & tracks"
        title="Find your track. Build your strengths."
        text="Every member joins a committee to learn, contribute, and lead. You can start with the basics and grow at your own pace."
      />
      <section className="container-site section-space">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {committees.map((committee, index) => (
            <article key={committee.name} className="card-site card-hover flex flex-col p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <span className="icon-box">
                  <CommitteeIcon name={committee.name} />
                </span>
                <span className="font-display text-sm font-bold text-muted-foreground/60">
                  0{index + 1}
                </span>
              </div>
              <h2 className="mt-5 text-2xl font-bold">{committee.name}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{committee.desc}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {committee.roles.map((role) => (
                  <span key={role} className="badge-site">
                    {role}
                  </span>
                ))}
              </div>
              <Link
                to="/register"
                className="mt-6 flex min-h-11 items-center gap-2 border-t border-border pt-4 text-sm font-bold text-primary"
              >
                Join this track <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
          <article className="card-site flex flex-col justify-between bg-secondary p-6 sm:p-7">
            <div>
              <p className="eyebrow">Not sure yet?</p>
              <h2 className="mt-3 text-2xl font-bold">Start with what excites you.</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                You don’t need experience to join. Pick a track and we’ll help you find your first
                step.
              </p>
            </div>
            <Link to="/contact" className="btn-primary mt-7 w-fit">
              Talk to the team <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
