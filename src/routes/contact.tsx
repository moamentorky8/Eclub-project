import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { contactSchema, fieldErrors } from "@/lib/validation";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    seo("Contact Us", "Get in touch with E club at Borg El Arab Technological University."),
  component: Contact,
});

function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = contactSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    if (!result.success) {
      setChecked(false);
      setErrors(fieldErrors(result.error));
      return;
    }
    setErrors({});
    setChecked(true);
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let’s build a conversation."
        text="Have a question about events, membership, or working together? Reach out — we’d love to hear from you."
      />
      <section className="container-site grid gap-7 section-space lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
        <form onSubmit={onSubmit} noValidate className="card-site p-5 sm:p-8">
          <p className="eyebrow">Send a message</p>
          <h2 className="mt-2 text-2xl font-bold">What’s on your mind?</h2>
          <p className="mt-2 text-sm text-muted-foreground">Fields marked * are required.</p>
          {checked && (
            <p
              role="status"
              className="mt-5 rounded-xl border border-success/25 bg-success/10 p-4 text-sm font-semibold text-success"
            >
              Your message is valid. This demo doesn’t send or store messages yet; please use the
              email link to contact us.
            </p>
          )}
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <ContactField label="Name" name="name" error={errors["name"]} autoComplete="name" />
            <ContactField
              label="Email"
              name="email"
              type="email"
              error={errors["email"]}
              autoComplete="email"
            />
          </div>
          <label className="mt-5 block">
            <span className="text-sm font-bold">Message *</span>
            <textarea
              name="message"
              rows={6}
              placeholder="Tell us how we can help…"
              className={`field mt-2 resize-y ${errors["message"] ? "border-destructive" : ""}`}
              aria-invalid={Boolean(errors["message"])}
              aria-describedby={errors["message"] ? "message-error" : undefined}
            />
            {errors["message"] && (
              <span
                id="message-error"
                className="mt-1.5 block text-sm font-medium text-destructive"
              >
                {errors["message"]}
              </span>
            )}
          </label>
          <button className="btn-primary mt-6 w-full sm:w-auto" type="submit">
            Check message <Send size={16} aria-hidden="true" />
          </button>
        </form>

        <aside className="space-y-5">
          <div className="card-site p-6">
            <span className="icon-box">
              <MessageCircle size={22} aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-xl font-bold">Talk to the team</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              For the fastest response, email us with your name and the event or committee you’re
              asking about.
            </p>
            <div className="mt-6 space-y-3">
              <a
                href="mailto:amigomomen@gmail.com"
                className="grid min-h-14 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-secondary p-3 text-sm transition-colors hover:text-primary"
              >
                <Mail size={18} className="shrink-0 text-primary" aria-hidden="true" />
                <span className="min-w-0 break-all">amigomomen@gmail.com</span>
                <ArrowUpRight size={15} className="shrink-0" aria-hidden="true" />
              </a>
              <a
                href="tel:+201030886476"
                className="grid min-h-14 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-secondary p-3 text-sm transition-colors hover:text-primary"
              >
                <Phone size={18} className="shrink-0 text-primary" aria-hidden="true" />
                <span className="min-w-0">+20 1030886476</span>
                <ArrowUpRight size={15} className="shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="card-site p-6">
            <MapPin size={22} className="text-primary" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-bold">Find us on campus</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Borg El Arab Technological University, Alexandria
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}

function ContactField({
  label,
  name,
  type = "text",
  error,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string | undefined;
  autoComplete: string;
}) {
  const errorId = `${name}-error`;
  return (
    <label className="block min-w-0">
      <span className="text-sm font-bold">{label} *</span>
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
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
