import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { committees, events } from "@/lib/data";
import { fieldErrors, registerSchema } from "@/lib/validation";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/register")({
  validateSearch: z.object({ event: z.string().optional() }),
  head: () => seo("Event Registration", "Register for an upcoming E club event."),
  component: Register,
});

function Register() {
  const { event } = Route.useSearch();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const r = registerSchema.safeParse(data);
    if (!r.success) return setErrors(fieldErrors(r.error));
    setErrors({});
    setDone(r.data.fullName);
  }

  return (
    <>
      <PageHeader eyebrow="Registration" title="Save your seat." text="Fields marked * are required." />
      <section className="container-site max-w-2xl py-12">
        {done ? (
          <div className="card-site p-5 text-center sm:p-10" role="status">
            <CheckCircle2 className="mx-auto text-success" size={56} />
            <h2 className="mt-4 text-2xl font-bold">You're registered, {done}!</h2>
            <p className="mt-2 text-muted-foreground">A confirmation will be sent to your email. See you there.</p>
            <div className="mt-6 grid gap-3 sm:flex sm:justify-center"><Link to="/events" className="btn-outline">More events</Link><button onClick={() => setDone(null)} className="btn-primary">Register another</button></div>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="card-site grid gap-5 p-5 sm:grid-cols-2 sm:p-8">
            <F label="Full Name" name="fullName" err={errors["fullName"]} full />
            <F label="University ID" name="universityId" err={errors["universityId"]} />
            <F label="Phone" name="phone" type="tel" err={errors["phone"]} />
            <F label="Email" name="email" type="email" err={errors["email"]} full />
            <S label="Selected Event" name="event" err={errors["event"]} def={event} options={events.map((e) => [e.id, e.title])} />
            <S label="Committee / Track" name="committee" err={errors["committee"]} options={committees.map((c) => [c.name, c.name])} />
            <button className="btn-primary sm:col-span-2" type="submit">Submit registration</button>
          </form>
        )}
      </section>
    </>
  );
}

function F({ label, name, type = "text", err, full }: { label: string; name: string; type?: string; err?: string | undefined; full?: boolean }) {
  return (
    <label className={full ? "min-w-0 sm:col-span-2" : "min-w-0"}>
      <span className="text-sm font-semibold">{label} *</span>
      <input name={name} type={type} className={`field mt-1 ${err ? "border-destructive" : ""}`} aria-invalid={!!err} />
      {err && <span className="mt-1 block text-sm text-destructive">{err}</span>}
    </label>
  );
}

function S({ label, name, err, options, def }: { label: string; name: string; err?: string | undefined; options: string[][]; def?: string | undefined }) {
  return (
    <label className="min-w-0">
      <span className="text-sm font-semibold">{label} *</span>
      <select name={name} defaultValue={def ?? ""} className={`field mt-1 ${err ? "border-destructive" : ""}`} aria-invalid={!!err}>
        <option value="">Choose…</option>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
      {err && <span className="mt-1 block text-sm text-destructive">{err}</span>}
    </label>
  );
}
