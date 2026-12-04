import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { ArrowRight, CheckCircle2, ClipboardCheck, ListChecks, UserRound } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { committees, events } from "@/lib/data";
import { fieldErrors, registerSchema } from "@/lib/validation";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/register")({
  validateSearch: z.object({ event: z.string().optional() }),
  head: () => seo("Event Registration", "Register for an upcoming E club event."),
  component: Register,
});

const steps = [
  { icon: UserRound, title: "Tell us about you", text: "Add your university and contact details." },
  {
    icon: ListChecks,
    title: "Choose your track",
    text: "Pick the event and committee you’re interested in.",
  },
  {
    icon: ClipboardCheck,
    title: "Check your details",
    text: "The form checks that everything is complete and valid.",
  },
];

function Register() {
  const { event } = Route.useSearch();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const result = registerSchema.safeParse(data);
    if (!result.success) {
      setDone(null);
      setErrors(fieldErrors(result.error));
      return;
    }
    setErrors({});
    setDone(result.data.fullName);
  }

  return (
    <>
      <PageHeader
        eyebrow="Registration"
        title="Save your seat."
        text="Choose an event, tell us where to reach you, and take the first step into the E club community."
      />
      <section className="container-site grid max-w-6xl gap-7 section-space lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="min-w-0">
          {done ? (
            <div className="card-site p-6 text-center sm:p-10" role="status">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
                <CheckCircle2 size={36} aria-hidden="true" />
              </span>
              <p className="eyebrow mt-5">Details checked</p>
              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">You’re all set, {done}!</h2>
              <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted-foreground">
                Your registration details are valid. This demo doesn’t save registrations or send
                confirmation emails yet.
              </p>
              <div className="mt-7 grid gap-3 sm:flex sm:justify-center">
                <Link to="/events" className="btn-outline">
                  Explore more events
                </Link>
                <button type="button" onClick={() => setDone(null)} className="btn-primary">
                  Check another registration
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              noValidate
              className="card-site grid gap-5 p-5 sm:grid-cols-2 sm:p-8"
            >
              <div className="sm:col-span-2">
                <p className="eyebrow">Event registration</p>
                <h2 className="mt-2 text-2xl font-bold">Your details</h2>
                <p className="mt-2 text-sm text-muted-foreground">Fields marked * are required.</p>
              </div>
              <Field
                label="Full name"
                name="fullName"
                error={errors["fullName"]}
                autoComplete="name"
                full
              />
              <Field
                label="University ID"
                name="universityId"
                error={errors["universityId"]}
                inputMode="numeric"
              />
              <Field
                label="Phone"
                name="phone"
                type="tel"
                error={errors["phone"]}
                autoComplete="tel"
                inputMode="tel"
              />
              <Field
                label="Email"
                name="email"
                type="email"
                error={errors["email"]}
                autoComplete="email"
                full
              />
              <SelectField
                label="Selected event"
                name="event"
                error={errors["event"]}
                defaultValue={event}
                options={events.map((item) => [item.id, item.title])}
              />
              <SelectField
                label="Committee / track"
                name="committee"
                error={errors["committee"]}
                options={committees.map((item) => [item.name, item.name])}
              />
              <button className="btn-accent mt-2 w-full sm:col-span-2" type="submit">
                Submit registration <ArrowRight size={17} aria-hidden="true" />
              </button>
            </form>
          )}
        </div>

        <aside className="card-site h-fit p-6">
          <p className="eyebrow">Three simple steps</p>
          <div className="mt-6 space-y-6">
            {steps.map((step, index) => (
              <div key={step.title} className="flex gap-3">
                <span className="icon-box h-10 w-10 rounded-xl">
                  <step.icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold text-muted-foreground">Step 0{index + 1}</p>
                  <h2 className="mt-0.5 text-sm font-bold">{step.title}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  error?: string | undefined;
  autoComplete?: string;
  inputMode?: "numeric" | "tel";
  full?: boolean;
};

function Field({ label, name, type = "text", error, autoComplete, inputMode, full }: FieldProps) {
  const errorId = `${name}-error`;
  return (
    <label className={full ? "min-w-0 sm:col-span-2" : "min-w-0"}>
      <span className="text-sm font-bold">{label} *</span>
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        className={`field mt-2 ${error ? "border-destructive" : ""}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />
      {error && (
        <span id={errorId} className="mt-1.5 block text-sm font-medium text-destructive">
          {error}
        </span>
      )}
    </label>
  );
}

type SelectFieldProps = {
  label: string;
  name: string;
  error?: string | undefined;
  options: string[][];
  defaultValue?: string | undefined;
};

function SelectField({ label, name, error, options, defaultValue }: SelectFieldProps) {
  const errorId = `${name}-error`;
  return (
    <label className="min-w-0">
      <span className="text-sm font-bold">{label} *</span>
      <select
        name={name}
        defaultValue={defaultValue ?? ""}
        className={`field mt-2 ${error ? "border-destructive" : ""}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      >
        <option value="">Choose…</option>
        {options.map(([value, optionLabel]) => (
          <option key={value} value={value}>
            {optionLabel}
          </option>
        ))}
      </select>
      {error && (
        <span id={errorId} className="mt-1.5 block text-sm font-medium text-destructive">
          {error}
        </span>
      )}
    </label>
  );
}
