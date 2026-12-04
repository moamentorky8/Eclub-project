import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Crown, Search, UserRound, UsersRound } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { members } from "@/lib/data";
import { seo } from "@/lib/seo";
import { getInitials } from "@/lib/utils";

export const Route = createFileRoute("/members")({
  head: () => seo("Members", "Meet E club's leadership and members."),
  component: Members,
});

const groups = ["All", "Leadership", "Member"] as const;

function Members() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<(typeof groups)[number]>("All");
  const normalizedQuery = query.trim().toLowerCase();
  const list = members.filter(
    (member) =>
      (group === "All" || member.group === group) &&
      `${member.name} ${member.role}`.toLowerCase().includes(normalizedQuery),
  );

  return (
    <>
      <PageHeader
        eyebrow="Our members"
        title="The people behind E club."
        text="A small team with a shared goal: make it easier for every student to learn, experiment, and belong."
      />
      <section className="container-site section-space">
        <div className="card-site flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
          <label className="relative block md:w-80">
            <span className="sr-only">Search members by name or role</span>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
              size={18}
              aria-hidden="true"
            />
            <input
              type="search"
              className="field pl-11"
              placeholder="Search by name or role…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <div className="flex flex-wrap gap-2" aria-label="Member groups">
            {groups.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setGroup(item)}
                aria-pressed={group === item}
                className={`chip ${group === item ? "chip-active" : ""}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          Showing {list.length} {list.length === 1 ? "member" : "members"}
        </p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((member) => (
            <article key={member.name} className="card-site card-hover p-6 text-center sm:p-7">
              <div
                className={`mx-auto flex h-20 w-20 items-center justify-center rounded-2xl font-display text-xl font-bold ${member.group === "Leadership" ? "bg-primary text-primary-foreground" : "bg-secondary text-primary"}`}
              >
                {getInitials(member.name)}
              </div>
              <h2 className="mt-5 text-lg font-bold">{member.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{member.role}</p>
              <span className="badge-site mx-auto mt-4 gap-1.5">
                {member.group === "Leadership" ? (
                  <Crown size={13} aria-hidden="true" />
                ) : (
                  <UserRound size={13} aria-hidden="true" />
                )}
                {member.group}
              </span>
            </article>
          ))}
        </div>
        {list.length === 0 && (
          <div className="card-site mt-4 p-10 text-center">
            <UsersRound className="mx-auto text-muted-foreground" size={36} aria-hidden="true" />
            <h2 className="mt-4 text-xl font-bold">No members found</h2>
            <p className="mt-2 text-muted-foreground">Try a different name or member group.</p>
            <button
              type="button"
              className="btn-outline mt-5"
              onClick={() => {
                setQuery("");
                setGroup("All");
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
