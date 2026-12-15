import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SERVICES, SITE } from "@/lib/site";
import { Reveal, Stagger } from "@/components/site/editorial";
import { Container, Section } from "@/components/site/page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { service?: string | undefined } => ({
    service: typeof s["service"] === "string" ? (s["service"] as string) : undefined,
  }),
  head: () =>
    pageHead({
      title: "Contact — Swutch Tab",
      description: "Get in touch with Swutch Tab. WhatsApp or email us — we respond within one business day.",
      path: "/contact",
    }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(30).optional(),
  service: z.string().min(1, "Choose a service"),
  message: z.string().trim().min(10, "Tell us a bit more (10+ characters)").max(2000),
});

const field =
  "w-full border border-border bg-background px-4 py-3.5 text-[15px] text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-foreground";
const labelCls = "mb-2 block font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase";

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
    const text = `Hi ${SITE.name}, I'm ${d.name} (${d.email}${d.phone ? `, ${d.phone}` : ""}).\nService: ${d.service}\n\n${d.message}`;
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
    toast.success("WhatsApp opened with your message ready to send.");
    setSent(true);
    e.currentTarget.reset();
  }

  const Err = ({ k }: { k: string }) =>
    errors[k] ? <p role="alert" className="mt-2 text-[12px] text-foreground">{errors[k]}</p> : null;

  return (
    <>
      <Section className="bg-background border-b border-border py-20 md:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-8">
              <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">Contact</p>
              <h1 className="mt-6 font-display text-[clamp(2.8rem,7vw,5.8rem)] leading-[0.9] tracking-[-0.05em] text-foreground">
                Start your next build.
              </h1>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-4">
              <p className="text-[1.0625rem] leading-relaxed text-muted-foreground">
                One quick conversation is all it takes. We&apos;ll scope your project and give you a clear next step.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="bg-background py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">Direct contact</p>
              <h2 className="mt-5 font-display text-[2.2rem] leading-[1] tracking-[-0.03em]">Talk to us directly.</h2>
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                Harare-based, working with businesses across Zimbabwe. Reach out on the channel you already use.
              </p>

              <Stagger className="mt-10 space-y-0 border-t border-border">
                {[
                  { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
                  { icon: Phone, label: "Phone", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` },
                  { icon: MessageCircle, label: "WhatsApp", value: "WhatsApp us", href: `https://wa.me/${SITE.whatsapp}` },
                  { icon: MapPin, label: "Location", value: `${SITE.city} (Hybrid operation, worldwide delivery)`, href: null },
                ].map((row) => (
                  <div key={row.label} className="flex items-start gap-4 border-b border-border py-5">
                    <row.icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">{row.label}</p>
                      {row.href ? (
                        <a href={row.href} target={row.href.startsWith("http") ? "_blank" : undefined} rel={row.href.startsWith("http") ? "noreferrer" : undefined} className="mt-1 block text-[15px] text-foreground hover:underline">
                          {row.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-[15px] text-foreground">{row.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </Stagger>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-7">
              <form onSubmit={submit} noValidate className="border border-border bg-surface p-6 md:p-10">
                <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">Project enquiry</p>
                <h2 className="mt-4 font-display text-[2rem] leading-[1] tracking-[-0.03em]">Tell us what you&apos;re building.</h2>

                {sent && (
                  <div role="status" className="mt-6 border border-border bg-background px-4 py-3 text-sm text-foreground">
                    Thanks — WhatsApp opened with your message ready to send.
                  </div>
                )}

                <div className="mt-8 grid gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelCls}>Name</label>
                    <input id="name" name="name" className={field} placeholder="Your full name" />
                    <Err k="name" />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelCls}>Email</label>
                    <input id="email" name="email" type="email" className={field} placeholder="you@company.co.zw" />
                    <Err k="email" />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelCls}>Phone (optional)</label>
                    <input id="phone" name="phone" className={field} placeholder="+263 ..." />
                  </div>
                  <div>
                    <label htmlFor="service" className={labelCls}>Service</label>
                    <select id="service" name="service" defaultValue={SERVICES.find((s) => s.slug === service)?.title ?? ""} className={field}>
                      <option value="">Select...</option>
                      {SERVICES.map((s) => <option key={s.slug}>{s.title}</option>)}
                    </select>
                    <Err k="service" />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="message" className={labelCls}>Project details</label>
                  <textarea id="message" name="message" rows={6} className={field} placeholder="Tell us what you're building and what success looks like." />
                  <Err k="message" />
                </div>

                <button type="submit" className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-foreground px-6 py-4 text-sm font-medium text-background transition-colors hover:bg-foreground/88">
                  Send Inquiry <ArrowUpRight className="size-4" />
                </button>
                <p className="mt-3 text-center text-[12px] text-muted-foreground">Opens WhatsApp with your message ready to send.</p>
              </form>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
