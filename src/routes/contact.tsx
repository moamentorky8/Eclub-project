import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { contactSchema, fieldErrors } from "@/lib/validation";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({ head: () => seo("Contact Us", "Get in touch with E club at Borg El Arab Technological University."), component: Contact });

function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const r = contactSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!r.success) { setSent(false); return setErrors(fieldErrors(r.error)); }
    setErrors({}); setSent(true); form.reset();
  }
  return (
    <>
      <PageHeader eyebrow="Contact" title="Let's talk." />
      <section className="container-site grid gap-8 py-12 lg:grid-cols-5">
        <form onSubmit={onSubmit} noValidate className="card-site space-y-4 p-5 sm:p-8 lg:col-span-3">
          {sent && <p role="status" className="rounded-lg bg-success/10 p-3 font-semibold text-success">Thanks! Your message was sent — we'll reply within 2 days.</p>}
          {(["name", "email"] as const).map((n) => (
            <label key={n} className="block"><span className="text-sm font-semibold capitalize">{n} *</span>
              <input name={n} type={n === "email" ? "email" : "text"} className={`field mt-1 ${errors[n] ? "border-destructive" : ""}`} />
              {errors[n] && <span className="text-sm text-destructive">{errors[n]}</span>}</label>
          ))}
          <label className="block"><span className="text-sm font-semibold">Message *</span>
            <textarea name="message" rows={5} className={`field mt-1 ${errors["message"] ? "border-destructive" : ""}`} />
            {errors["message"] && <span className="text-sm text-destructive">{errors["message"]}</span>}</label>
          <button className="btn-primary w-full sm:w-auto" type="submit">Send message</button>
        </form>
        <aside className="space-y-4 lg:col-span-2">
          <div className="card-site space-y-3 p-6">
            <p className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3"><Mail size={18} className="shrink-0 text-primary" /><span className="min-w-0 break-words">amigomomen@gmail.com</span></p>
            <p className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3"><Phone size={18} className="shrink-0 text-primary" /><span className="min-w-0">+20 1030886476</span></p>
            <p className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3"><MapPin size={18} className="mt-1 shrink-0 text-primary" /><span className="min-w-0">Borg El Arab Technological University, Alexandria</span></p>
          </div>
          <div className="card-site flex gap-3 p-6">
            {[Facebook, Instagram, Linkedin].map((I, i) => <a key={i} href="#" aria-label="Social link" className="chip hover:text-primary"><I size={18} /></a>)}
          </div>
        </aside>
      </section>
    </>
  );
}
