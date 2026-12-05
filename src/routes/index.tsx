import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CalendarDays, Sparkles } from "lucide-react";
import { CommitteeIcon } from "@/components/site/CommitteeIcon";
import { EventCard } from "@/components/site/EventCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { committees, events, news } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "Home",
      "E club — the tech & innovation student club at Borg El Arab Technological University.",
    ),
  component: Index,
});

const stats = [
  { value: "250+", label: "Active members" },
  { value: "40+", label: "Events a year" },
  { value: "5", label: "Committees" },
  { value: "12", label: "Awards earned" },
];

function Index() {
  return (
    <>
      <section className="hero-surface border-b border-border">
        <div className="container-site grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div className="min-w-0">
            <p className="badge-site gap-2 px-3 py-1.5">
              <Sparkles size={14} aria-hidden="true" /> Borg El Arab Technological University
            </p>
            <h1 className="mt-6 max-w-2xl text-balance font-display text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
              Build. Learn. <span className="text-primary">Innovate.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Turn your curiosity into real projects through practical workshops, team hackathons,
              and a community that helps you ship.
            </p>
            <div className="mt-8 grid gap-3 min-[420px]:flex">
              <Link to="/register" className="btn-accent">
                Join the next event <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/about" className="btn-outline">
                Discover E club
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
              <span className="flex -space-x-2" aria-hidden="true">
                {["MA", "MB", "MQ"].map((initials) => (
                  <span
                    key={initials}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-secondary font-display text-[10px] font-bold text-primary"
                  >
                    {initials}
                  </span>
                ))}
              </span>
              <span>
                <strong className="text-foreground">250+ students</strong> are already building with
                us
              </span>
            </div>
          </div>

          <div className="relative min-w-0 lg:pl-6">
            <div className="card-site overflow-hidden rounded-3xl p-2">
              <img
                src="https://images.unsplash.com/photo-1758270705518-b61b40527e76?auto=format&fit=crop&w=1200&q=75"
                alt="E club members collaborating around laptops on a shared project"
                width={900}
                height={650}
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
            <div className="card-site absolute -bottom-5 left-4 right-4 flex items-center gap-3 p-4 sm:left-auto sm:right-6 sm:w-72">
              <span className="icon-box">
                <CalendarDays size={21} aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold text-muted-foreground">Next up</p>
                <p className="mt-0.5 text-sm font-bold">React from Zero · Dec 14</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Club statistics" className="border-b border-border bg-card">
        <div className="container-site grid grid-cols-2 py-8 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`px-3 py-4 text-center sm:px-6 ${index > 0 ? "lg:border-l" : ""} ${index % 2 === 1 ? "border-l lg:border-l" : ""} ${index > 1 ? "border-t lg:border-t-0" : ""}`}
            >
              <p className="font-display text-3xl font-bold text-primary sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-semibold text-muted-foreground sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-site section-space">
        <SectionHeading
          eyebrow="Don't miss out"
          title="Upcoming events"
          text="Pick a session, bring your laptop, and leave with something you built."
          action={
            <Link to="/events" className="btn-outline">
              View all events <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          }
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {events.slice(0, 3).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      <section className="bg-ink text-ink-foreground">
        <div className="container-site section-space">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-accent">Five ways to belong</p>
              <h2 className="section-title">Find your committee.</h2>
            </div>
            <Link
              to="/committees"
              className="flex min-h-11 w-fit items-center gap-2 text-sm font-bold text-accent"
            >
              Explore every track <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {committees.map((committee) => (
              <Link
                key={committee.name}
                to="/committees"
                className="group rounded-2xl border border-ink-foreground/15 p-5 transition-colors hover:border-accent hover:bg-ink-foreground/5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-foreground/8 text-accent">
                  <CommitteeIcon name={committee.name} />
                </span>
                <p className="mt-5 font-bold">{committee.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-foreground/60">
                  {committee.roles.slice(0, 2).join(" · ")}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site section-space">
        <SectionHeading
          eyebrow="Club journal"
          title="Latest from E club"
          text="Small wins, new opportunities, and what our members have been building."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {news.map((item, index) => (
            <article key={item.title} className="card-site card-hover p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-xs font-bold text-primary">0{index + 1}</span>
                <p className="text-xs text-muted-foreground">{item.date}</p>
              </div>
              <h3 className="mt-5 text-lg font-bold leading-snug">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-site pb-12 md:pb-20">
        <div className="hero-surface rounded-3xl border border-border px-6 py-10 text-center sm:px-10 sm:py-14">
          <p className="eyebrow">Your next project starts here</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-balance font-display text-3xl font-bold sm:text-4xl">
            Ready to build something worth sharing?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Tell us what excites you and let AI match you with the right event, workshop, or
            committee.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/recommendations" className="btn-accent">
              Get my recommendations <Sparkles size={17} aria-hidden="true" />
            </Link>
            <Link to="/register" className="btn-outline">
              Register for an event <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
