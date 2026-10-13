import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SERVICES, SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>) => ({ service: typeof s.service === "string" ? s.service : undefined }),
  head: () => ({
    meta: [
      { title: "Contact — Tabline Studio" },
      { name: "description", content: "Tell us about your project and get a free quote within one business day." },
      { property: "og:title", content: "Contact — Tabline Studio" },
      { property: "og:description", content: "Start a project with our Harare team." },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(30).optional(),
  service: z.string().min(1, "Choose a service"),
  budget: z.string().optional(),
  message: z.string().trim().min(10, "Tell us a bit more (10+ characters)").max(2000),
});

const field = "w-full rounded-xl border bg-card px-4 py-3 outline-none focus:ring-2 focus:ring-ring";

function Contact() {
  const { service } = Route.useSearch();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const r = schema.safeParse(data);
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    const d = r.data;
    const text = `Hi ${SITE.name}, I'm ${d.name} (${d.email}${d.phone ? `, ${d.phone}` : ""}).\nService: ${d.service}\nBudget: ${d.budget || "n/a"}\n\n${d.message}`;
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
    toast.success("Thanks! Your enquiry is ready to send on WhatsApp.");
    setSent(true);
    e.currentTarget.reset();
  }

  const Err = ({ k }: { k: string }) => (errors[k] ? <p className="mt-1 text-sm text-destructive">{errors[k]}</p> : null);

  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-5">
      <div className="md:col-span-2">
        <div className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Contact</div>
        <h1 className="text-5xl font-extrabold md:text-6xl">Let's build something.</h1>
        <p className="mt-6 text-muted-foreground">Share a few details and we'll reply within one business day with next steps.</p>
        <ul className="mt-10 space-y-4">
          <li className="flex gap-3"><Mail className="size-5" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
          <li className="flex gap-3"><Phone className="size-5" />{SITE.phone}</li>
          <li className="flex gap-3"><MessageCircle className="size-5" /><a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp us</a></li>
          <li className="flex gap-3"><MapPin className="size-5" />{SITE.city}</li>
        </ul>
      </div>
      <form onSubmit={submit} noValidate className="space-y-5 rounded-3xl border bg-secondary p-8 md:col-span-3">
        {sent && <div className="rounded-xl bg-accent/20 p-4 text-sm">Thanks — we've opened WhatsApp with your message. Hit send there and we'll be in touch.</div>}
        <div className="grid gap-5 md:grid-cols-2">
          <div><label className="mb-1 block text-sm font-medium">Name</label><input name="name" className={field} /><Err k="name" /></div>
          <div><label className="mb-1 block text-sm font-medium">Email</label><input name="email" type="email" className={field} /><Err k="email" /></div>
          <div><label className="mb-1 block text-sm font-medium">Phone (optional)</label><input name="phone" className={field} /></div>
          <div>
            <label className="mb-1 block text-sm font-medium">Service</label>
            <select name="service" defaultValue={SERVICES.find((s) => s.slug === service)?.title ?? ""} className={field}>
              <option value="">Select…</option>
              {SERVICES.map((s) => <option key={s.slug}>{s.title}</option>)}
            </select>
            <Err k="service" />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Budget</label>
          <select name="budget" className={field}>
            <option value="">Not sure yet</option><option>Under $500</option><option>$500 – $2,000</option><option>$2,000 – $5,000</option><option>$5,000+</option>
          </select>
        </div>
        <div><label className="mb-1 block text-sm font-medium">Project details</label><textarea name="message" rows={5} className={field} /><Err k="message" /></div>
        <button className="w-full rounded-full bg-primary py-4 font-semibold text-primary-foreground hover:opacity-90">Send enquiry</button>
      </form>
    </section>
  );
}
