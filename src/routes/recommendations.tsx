import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Lightbulb,
  LoaderCircle,
  Presentation,
  ShieldCheck,
  Sparkles,
  UsersRound,
  WandSparkles,
} from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import {
  buildRecommendations,
  recommendationInputSchema,
  type HydratedRecommendation,
  type HydratedRecommendations,
  type RecommendationInput,
} from "@/lib/recommendations";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/recommendations")({
  head: () =>
    seo(
      "Activity Recommendations",
      "Tell E club your interests and get event, workshop, and committee recommendations.",
    ),
  component: Recommendations,
});

const interestExamples = [
  "Web development",
  "AI & machine learning",
  "Robotics & IoT",
  "UI/UX design",
  "Public speaking",
];

function Recommendations() {
  const [interests, setInterests] = useState("");
  const [experience, setExperience] = useState<RecommendationInput["experience"]>("beginner");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<HydratedRecommendations | null>(null);
  const resultsRef = useRef<HTMLElement | null>(null);

  // Bring the shortlist (or a loading/error state) into view after submitting.
  useEffect(() => {
    if (result) resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [result]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = recommendationInputSchema.safeParse({ interests, experience });
    if (!input.success) {
      setError(input.error.issues[0]?.message ?? "Please check your interests.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);
    try {
      const next = buildRecommendations(input.data);
      // A short pause so the visitor sees that their request was received.
      await new Promise((resolve) => setTimeout(resolve, 450));
      setResult(next);
    } catch {
      setError("Something went wrong while building your shortlist. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function addInterest(interest: string) {
    setInterests((current) =>
      current.toLowerCase().includes(interest.toLowerCase())
        ? current
        : current.trim()
          ? `${current.trim()}, ${interest}`
          : interest,
    );
    setError("");
  }

  return (
    <>
      <PageHeader
        eyebrow="Personalized for you"
        title="Find your next thing at E club."
        text="Tell us what you’re curious about and get three personalized recommendations from our real events, workshops, and committees."
      />

      <section className="container-site grid gap-7 section-space lg:grid-cols-[minmax(0,1fr)_19rem]">
        <form onSubmit={onSubmit} noValidate className="card-site h-fit p-5 sm:p-8">
          <span className="icon-box">
            <WandSparkles size={22} aria-hidden="true" />
          </span>
          <h2 className="mt-5 text-2xl font-bold">What do you want to explore?</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Share topics, skills, or the kind of activity you enjoy. No personal details needed.
          </p>

          <div className="mt-6 flex flex-wrap gap-2" aria-label="Example interests">
            {interestExamples.map((interest) => (
              <button
                key={interest}
                type="button"
                className="chip"
                onClick={() => addInterest(interest)}
                disabled={loading}
              >
                + {interest}
              </button>
            ))}
          </div>

          <label className="mt-6 block">
            <span className="text-sm font-bold">Your interests *</span>
            <textarea
              name="interests"
              rows={5}
              maxLength={800}
              value={interests}
              onChange={(event) => {
                setInterests(event.target.value);
                setError("");
              }}
              placeholder="For example: I enjoy designing websites, solving problems with code, and working in a team…"
              className={`field mt-2 resize-y ${error ? "border-destructive" : ""}`}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "recommendations-error" : "interests-help"}
              disabled={loading}
            />
            <span id="interests-help" className="mt-2 block text-xs text-muted-foreground">
              {interests.length}/800 characters
            </span>
          </label>

          <label className="mt-5 block sm:max-w-xs">
            <span className="text-sm font-bold">Your experience level</span>
            <select
              className="field mt-2"
              value={experience}
              onChange={(event) =>
                setExperience(event.target.value as RecommendationInput["experience"])
              }
              disabled={loading}
            >
              <option value="beginner">Beginner — I’m just starting</option>
              <option value="intermediate">Intermediate — I know the basics</option>
              <option value="advanced">Advanced — I want a challenge</option>
            </select>
          </label>

          {error && (
            <p
              id="recommendations-error"
              role="alert"
              className="mt-5 rounded-xl border border-destructive/25 bg-destructive/10 p-4 text-sm font-semibold text-destructive"
            >
              {error}
            </p>
          )}

          <button type="submit" className="btn-accent mt-6 w-full sm:w-auto" disabled={loading}>
            {loading ? (
              <LoaderCircle className="animate-spin" size={18} aria-hidden="true" />
            ) : (
              <Sparkles size={18} aria-hidden="true" />
            )}
            {loading ? "Finding your matches…" : "Recommend activities for me"}
          </button>
        </form>

        <aside className="space-y-5">
          <div className="card-site p-6">
            <p className="eyebrow">How it works</p>
            <div className="mt-5 space-y-5">
              {[
                "Share what excites you",
                "We match you with club activities",
                "Choose your favorite next step",
              ].map((step, index) => (
                <div key={step} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-xs font-bold text-primary">
                    0{index + 1}
                  </span>
                  <p className="text-sm font-semibold">{step}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-secondary p-5">
            <ShieldCheck size={20} className="text-primary" aria-hidden="true" />
            <p className="mt-3 text-sm font-bold">Your interests stay yours</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              We don’t save your interests in the club database.
            </p>
          </div>
        </aside>
      </section>

      {loading && (
        <section className="container-site pb-16" role="status">
          <div className="card-site flex flex-col items-center p-10 text-center">
            <LoaderCircle className="animate-spin text-primary" size={36} aria-hidden="true" />
            <h2 className="mt-4 text-xl font-bold">Building your personal shortlist</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              We’re comparing your interests with the club catalog. This can take a moment.
            </p>
          </div>
        </section>
      )}

      {result && (
        <section
          ref={resultsRef}
          className="scroll-mt-24 border-t border-border bg-card"
          aria-labelledby="recommendations-title"
        >
          <div className="container-site section-space">
            <div className="max-w-3xl">
              <p className="eyebrow flex items-center gap-2">
                <CheckCircle2 size={16} aria-hidden="true" /> Your personalized shortlist
              </p>
              <h2 id="recommendations-title" className="section-title">
                Three ways to get started.
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{result.summary}</p>
            </div>
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {result.recommendations.map((recommendation, index) => (
                <RecommendationCard
                  key={recommendation.catalogId}
                  recommendation={recommendation}
                  index={index}
                />
              ))}
            </div>
            <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <Lightbulb size={16} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              These suggestions are a starting point. Check the event details and choose what feels
              right for you.
            </p>
          </div>
        </section>
      )}
    </>
  );
}

function RecommendationCard({
  recommendation,
  index,
}: {
  recommendation: HydratedRecommendation;
  index: number;
}) {
  const Icon =
    recommendation.kind === "event"
      ? CalendarDays
      : recommendation.kind === "workshop"
        ? Presentation
        : UsersRound;
  return (
    <article className="card-site card-hover flex flex-col p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="icon-box">
          <Icon size={22} aria-hidden="true" />
        </span>
        <span className="font-display text-sm font-bold text-muted-foreground">0{index + 1}</span>
      </div>
      <span className="badge-site mt-5 capitalize">{recommendation.kind}</span>
      <h3 className="mt-3 text-xl font-bold">{recommendation.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{recommendation.reason}</p>
      <div className="mt-5 rounded-xl bg-secondary p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-primary">Your next step</p>
        <p className="mt-1.5 text-sm leading-relaxed">{recommendation.nextStep}</p>
      </div>
      <RecommendationLink recommendation={recommendation} />
    </article>
  );
}

function RecommendationLink({ recommendation }: { recommendation: HydratedRecommendation }) {
  if (recommendation.kind === "event") {
    return (
      <Link
        to="/events/$eventId"
        params={{ eventId: recommendation.referenceId }}
        className="btn-outline mt-6 w-full"
      >
        View event <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    );
  }
  if (recommendation.kind === "workshop") {
    return (
      <Link to="/register" className="btn-outline mt-6 w-full">
        Register interest <ArrowRight size={16} aria-hidden="true" />
      </Link>
    );
  }
  return (
    <Link to="/committees" className="btn-outline mt-6 w-full">
      Explore committee <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  );
}
