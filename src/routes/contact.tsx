import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SERVICES, SITE, whatsappLink } from "@/lib/site";
import { Reveal, Stagger } from "@/components/site/editorial";
import { Container, PageHeader, Section } from "@/components/site/page";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";
import FoldSend from "@/components/site/FoldSend";

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { service?: string | undefined } => ({
    service: typeof s["service"] === "string" ? (s["service"] as string) : undefined,
  }),
  head: () =>
    pageHead({
      title: "Contact - Swutch Tab",
      description:
        "Start a project with Swutch Tab. Share your brief, chat on WhatsApp, or email us - we reply within one business day.",
      path: "/contact",
    }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  company: z.string().trim().max(100).optional().or(z.literal("")),
  service: z.string().min(1, "Choose a service"),
  timeline: z.string().min(1, "Choose a timeline"),
  goal: z.string().trim().min(10, "Tell us a bit more (10+ characters)").max(2000),
  website: z.string().trim().max(200).optional().or(z.literal("")),
});

type FormDataShape = z.infer<typeof schema>;

const TIMELINES = [
  "As soon as possible",
  "In the next 2–4 weeks",
  "In 1–3 months",
  "Just exploring / not sure yet",
];

const START_POINTS = [
  "I have a clear idea",
  "I have an existing website/app to improve",
  "I need domain, hosting or business email setup",
  "I need help defining the scope",
];

const field =
  "w-full rounded-xl border border-black/[0.1] bg-white px-4 py-3.5 text-[15px] text-[#1D1D1F] outline-none transition-all placeholder:text-[#6E6E73]/60 focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/10";
const labelCls = "mb-2 block text-[12px] font-semibold tracking-[0.02em] text-[#1D1D1F]";

function buildBrief(data: FormDataShape & { startPoint: string; features: string[] }) {
  const lines = [
    `Hi ${SITE.name}, I'd like to discuss a project.`,
    "",
    `Name: ${data.name}`,
    data.company ? `Business: ${data.company}` : null,
    `Email: ${data.email}`,
    data.phone ? `Phone: ${data.phone}` : null,
    `Service: ${data.service}`,
    `Timeline: ${data.timeline}`,
    `Starting point: ${data.startPoint}`,
    data.website ? `Current website: ${data.website}` : null,
    data.features.length ? `Needs: ${data.features.join(", ")}` : null,
    "",
    "Project goal:",
    data.goal,
  ].filter(Boolean);
  return lines.join("\n");
}

function Contact() {
  const { service } = Route.useSearch();
  const preselected = SERVICES.find((s) => s.slug === service)?.title ?? "";
  const formRef = useRef<HTMLFormElement>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<"whatsapp" | "email" | "copy" | null>(null);
  const [startPoint, setStartPoint] = useState<string>(START_POINTS[0] ?? "I have a clear idea");
  const [features, setFeatures] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [serviceChoice, setServiceChoice] = useState(preselected);
  const [timeline, setTimeline] = useState("");
  const [goal, setGoal] = useState("");
  const [website, setWebsite] = useState("");
  const [showDetails, setShowDetails] = useState(Boolean(preselected));

  // Keep the service selection in sync when arriving from a service page.
  useEffect(() => {
    if (!preselected) return;
    setServiceChoice(preselected);
    setShowDetails(true);
  }, [preselected]);

  const featureOptions = useMemo(() => {
    const selected = SERVICES.find((s) => s.title === serviceChoice) ?? SERVICES.find((s) => s.slug === service);
    if (selected) return selected.items;
    return ["Website or landing page", "Mobile app", "Payments integration", "Business system", "SEO / marketing", "Training / support"];
  }, [serviceChoice, service]);

  const preview = useMemo(() => {
    return buildBrief({
      name: name || "Your name",
      email: email || "your@email.com",
      phone: phone || "",
      company: company || "",
      service: serviceChoice || "Service to be confirmed",
      timeline: timeline || "Timeline to be confirmed",
      goal: goal || "Tell us what you want to achieve...",
      website: website || "",
      startPoint,
      features,
    });
  }, [name, email, phone, company, serviceChoice, timeline, goal, website, startPoint, features]);

  function getValidated() {
    const form = formRef.current;
    if (!form) return null;
    const fd = new FormData(form);
    const data = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      company: String(fd.get("company") ?? ""),
      service: String(fd.get("service") ?? ""),
      timeline: String(fd.get("timeline") ?? ""),
      goal: String(fd.get("goal") ?? ""),
      website: String(fd.get("website") ?? ""),
    };
    const r = schema.safeParse(data);
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs);
      const firstKey = Object.keys(errs)[0];
      if (firstKey) form.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      return null;
    }
    setErrors({});
    return r.data;
  }

  function getValidatedOrPreview() {
    return getValidated() ?? {
      name: name || "Your name",
      email: email || "hello@example.com",
      phone,
      company,
      service: serviceChoice || "Not sure yet",
      timeline: timeline || "Just exploring / not sure yet",
      goal: goal || "I'd like to discuss a project.",
      website,
    };
  }

  async function handleWhatsApp() {
    const data = getValidated();
    if (!data) return false;
    const brief = buildBrief({ ...data, startPoint, features });
    window.open(whatsappLink(brief), "_blank", "noopener,noreferrer");
    toast.success("WhatsApp opened with your project brief.");
    setSent("whatsapp");
    return true;
  }

  async function handleEmail() {
    const data = getValidated();
    if (!data) return false;
    const brief = buildBrief({ ...data, startPoint, features });
    const subject = `Project inquiry - ${data.service}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
    toast.success("Your email app opened with the brief.");
    setSent("email");
    return true;
  }

  async function handleCopy() {
    const data = getValidated();
    if (!data) return false;
    const brief = buildBrief({ ...data, startPoint, features });
    try {
      await navigator.clipboard.writeText(brief);
      toast.success("Project brief copied.");
      setSent("copy");
      return true;
    } catch {
      toast.error("Could not copy automatically. Please select and copy manually.");
      throw new Error("copy failed");
    }
  }

  function toggleFeature(item: string) {
    setFeatures((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));
  }

  const Err = ({ k }: { k: string }) =>
    errors[k] ? <p role="alert" className="mt-2 text-[12px] font-medium text-[#D93025]">{errors[k]}</p> : null;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's plan your next build."
        lede="Share a few details and get a clear next step. No commitment, just a practical conversation."
        crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
        actions={
          <>
            <a href={whatsappLink(`Hi ${SITE.name}, I'd like to discuss a project.`)} target="_blank" rel="noreferrer" className="btn-hero-light">
              <MessageCircle className="size-4" aria-hidden />
              Chat on WhatsApp
            </a>
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="btn-glass">
              <Phone className="size-4" aria-hidden />
              Call us
            </a>
          </>
        }
        meta={
          <>
            <span>Replies within 1 business day</span>
            <span>Harare-based, worldwide delivery</span>
          </>
        }
      />

      <Section className="py-14 md:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <Reveal>
                <span className="pill-eyebrow">What happens next</span>
                <h2 className="mt-5 font-display text-[clamp(1.9rem,3.5vw,3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#1D1D1F]">
                  Simple from the first message.
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#6E6E73]">
                  No perfect brief needed. Send what you know and the rest can be shaped from there.
                </p>
              </Reveal>

              <Stagger className="mt-8 space-y-4">
                {[
                  ["1", "Share the goal", "What is being built, who it is for, and what success looks like."],
                  ["2", "Get the next step", "The brief is reviewed and the right scope, timeline, and approach are recommended."],
                  ["3", "Leave with a plan", "Expect practical follow-up questions or a written proposal. No pressure."],
                ].map(([n, title, text]) => (
                  <div key={n} className="rounded-2xl border border-black/[0.06] bg-white p-5 shadow-apple">
                    <div className="flex items-start gap-4">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#0071E3]/10 font-mono text-xs font-semibold text-[#0071E3]">{n}</span>
                      <div>
                        <p className="font-display text-[1.05rem] font-semibold tracking-[-0.01em] text-[#1D1D1F]">{title}</p>
                        <p className="mt-1.5 text-[14px] leading-relaxed text-[#6E6E73]">{text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </Stagger>

              <Reveal delay={80} className="mt-6 rounded-2xl border border-black/[0.06] bg-[#F5F5F7] p-6">
                <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1D1D1F] uppercase">Direct contact</p>
                <div className="mt-4 space-y-4">
                  {[
                    { icon: MessageCircle, label: "WhatsApp", value: "Chat on WhatsApp", href: whatsappLink(`Hi ${SITE.name}, I'd like to discuss a project.`), external: true },
                    {
                      icon: MessageCircle,
                      label: "WhatsApp 2",
                      value: SITE.phoneSecondary,
                      href: whatsappLink(
                        `Hi ${SITE.name}, I'd like to discuss a project.`,
                        SITE.whatsappSecondary,
                      ),
                      external: true,
                    },
                    { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}`, external: false },
                    { icon: Phone, label: "Phone", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}`, external: false },
                    {
                      icon: Phone,
                      label: "Phone 2",
                      value: SITE.phoneSecondary,
                      href: `tel:${SITE.phoneSecondary.replace(/\s/g, "")}`,
                      external: false,
                    },
                    { icon: MapPin, label: "Location", value: `${SITE.city} (hybrid, worldwide delivery)`, href: null, external: false },
                  ].map((row) => (
                    <div key={row.label} className="flex items-start gap-3">
                      <row.icon className="mt-0.5 size-4 shrink-0 text-[#6E6E73]" />
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#6E6E73]">{row.label}</p>
                        {row.href ? (
                          <a href={row.href} target={row.external ? "_blank" : undefined} rel={row.external ? "noreferrer" : undefined} className="mt-0.5 block text-[14px] font-medium text-[#1D1D1F] hover:text-[#0071E3]">
                            {row.value}
                          </a>
                        ) : (
                          <p className="mt-0.5 text-[14px] text-[#1D1D1F]">{row.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={120} className="mt-6 rounded-2xl border border-[#0071E3]/15 bg-[#0071E3]/[0.04] p-6">
                <p className="font-display text-[1rem] font-semibold text-[#1D1D1F]">Prefer a quick message?</p>
                <p className="mt-2 text-[14px] leading-relaxed text-[#6E6E73]">
                  WhatsApp is fastest. A simple "Hi" is enough to get started.
                </p>
                <a
                  href={whatsappLink(`Hi ${SITE.name}, I'd like to discuss a project.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#0071E3] hover:text-[#005BB5]"
                >
                  <MessageCircle className="size-4" aria-hidden />
                  Open WhatsApp
                </a>
              </Reveal>
            </div>

            <Reveal delay={100} className="lg:col-span-8">
              <form ref={formRef} noValidate className="rounded-3xl border border-black/[0.06] bg-white p-6 shadow-apple md:p-10">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-[12px] font-semibold tracking-[0.06em] text-[#0071E3] uppercase">Project brief</p>
                    <h2 className="mt-3 font-display text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-[#1D1D1F]">Tell us about the project.</h2>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#6E6E73]">A little context helps define the right next step faster.</p>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-3 py-1.5 text-[12px] font-medium text-[#6E6E73]">
                    <Clock className="size-3.5" aria-hidden />
                    Takes about 1 minute
                  </div>
                </div>

                {sent && (
                  <div role="status" className="mt-6 rounded-2xl border border-[#34C759]/20 bg-[#34C759]/[0.06] p-5">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-[#34C759]/15 text-[#1f7a3a]">
                        <CheckCircle2 className="size-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-medium text-[#1D1D1F]">Your brief is ready.</p>
                        <p className="mt-1 text-[14px] leading-relaxed text-[#6E6E73]">
                          {sent === "whatsapp" && "WhatsApp opened with your message. If it didn't open, use email or copy below."}
                          {sent === "email" && "Your email app opened with the brief. If it didn't open, copy it and send it manually."}
                          {sent === "copy" && "Brief copied. Paste it into WhatsApp, email, or any message."}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <a href={whatsappLink(preview)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[12px] font-medium text-[#1D1D1F] ring-1 ring-black/10 transition-colors hover:bg-[#F5F5F7]">
                            <MessageCircle className="size-3.5 text-[#25D366]" aria-hidden /> Open WhatsApp
                          </a>
                          <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Project inquiry - ${serviceChoice || "New project"}`)}&body=${encodeURIComponent(preview)}`} className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[12px] font-medium text-[#1D1D1F] ring-1 ring-black/10 transition-colors hover:bg-[#F5F5F7]">
                            <Mail className="size-3.5" aria-hidden /> Send email
                          </a>
                          <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(preview); toast.success("Project brief copied."); } catch { toast.error("Could not copy automatically."); } }} className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[12px] font-medium text-[#1D1D1F] ring-1 ring-black/10 transition-colors hover:bg-[#F5F5F7]">
                            <Copy className="size-3.5" aria-hidden /> Copy brief
                          </button>
                        </div>
                        <p className="mt-3 text-[12px] text-[#6E6E73]">Replies usually land within 1 business day. On WhatsApp, you can attach screenshots after the message opens.</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-8">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-7 items-center justify-center rounded-full bg-[#1D1D1F] font-mono text-[11px] font-semibold text-white">01</span>
                    <p className="text-[13px] font-semibold text-[#1D1D1F]">Your details</p>
                  </div>
                  <div className="mt-4 grid gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="name" className={labelCls}>Your name *</label>
                      <input id="name" name="name" autoComplete="name" className={field} placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} />
                      <Err k="name" />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelCls}>Email *</label>
                      <input id="email" name="email" type="email" autoComplete="email" className={field} placeholder="you@company.co.zw" value={email} onChange={(e) => setEmail(e.target.value)} />
                      <Err k="email" />
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-black/[0.06] pt-7">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-7 items-center justify-center rounded-full bg-[#1D1D1F] font-mono text-[11px] font-semibold text-white">02</span>
                    <p className="text-[13px] font-semibold text-[#1D1D1F]">Project details</p>
                  </div>
                  <div className="mt-4 grid gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="service" className={labelCls}>What do you need? *</label>
                      <select id="service" name="service" value={serviceChoice} onChange={(e) => setServiceChoice(e.target.value)} className={field}>
                        <option value="">Select a service...</option>
                        {SERVICES.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
                        <option value="Not sure yet">Not sure yet</option>
                      </select>
                      <Err k="service" />
                    </div>
                    <div>
                      <label htmlFor="timeline" className={labelCls}>Ideal timeline *</label>
                      <select id="timeline" name="timeline" value={timeline} onChange={(e) => setTimeline(e.target.value)} className={field}>
                        <option value="">Select a timeline...</option>
                        {TIMELINES.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                      <Err k="timeline" />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowDetails((v) => !v)}
                    className="mt-5 inline-flex items-center gap-2 text-[13px] font-medium text-[#0071E3] transition-colors hover:text-[#005BB5]"
                    aria-expanded={showDetails}
                  >
                    <span className="grid size-5 place-items-center rounded-full border border-[#0071E3]/25 bg-[#0071E3]/[0.06] text-[12px] leading-none">{showDetails ? "?" : "+"}</span>
                    {showDetails ? "Hide optional details" : "Add more details (optional)"}
                  </button>

                  {showDetails && (
                    <div className="mt-5 rounded-2xl border border-black/[0.06] bg-[#FAFAFC] p-5">
                      <div className="grid gap-5 md:grid-cols-2">
                        <div>
                          <label htmlFor="company" className={labelCls}>Business / organisation <span className="font-normal text-[#6E6E73]">(optional)</span></label>
                          <input id="company" name="company" autoComplete="organization" className={field} placeholder="Company name" value={company} onChange={(e) => setCompany(e.target.value)} />
                        </div>
                        <div>
                          <label htmlFor="phone" className={labelCls}>Phone / WhatsApp <span className="font-normal text-[#6E6E73]">(optional)</span></label>
                          <input id="phone" name="phone" autoComplete="tel" className={field} placeholder="+263 ..." value={phone} onChange={(e) => setPhone(e.target.value)} />
                        </div>
                      </div>
                      <div className="mt-5">
                        <label htmlFor="website" className={labelCls}>Current website / link <span className="font-normal text-[#6E6E73]">(optional)</span></label>
                        <input id="website" name="website" className={field} placeholder="https://... or social page" value={website} onChange={(e) => setWebsite(e.target.value)} />
                      </div>
                      <div className="mt-6">
                        <p className={labelCls}>Where are you starting from?</p>
                        <div className="flex flex-wrap gap-2">
                          {START_POINTS.map((p) => (
                            <button
                              key={p}
                              type="button"
                              onClick={() => setStartPoint(p)}
                              className={cn(
                                "rounded-full border px-4 py-2 text-[13px] font-medium transition-all",
                                startPoint === p
                                  ? "border-[#0071E3] bg-[#0071E3]/[0.06] text-[#0071E3]"
                                  : "border-black/[0.1] bg-white text-[#6E6E73] hover:border-black/20 hover:text-[#1D1D1F]",
                              )}
                            >
                              {p}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="mt-6">
                        <p className={labelCls}>What might the project include? <span className="font-normal text-[#6E6E73]">(optional)</span></p>
                        <div className="flex flex-wrap gap-2">
                          {featureOptions.map((item) => {
                            const active = features.includes(item);
                            return (
                              <button
                                key={item}
                                type="button"
                                onClick={() => toggleFeature(item)}
                                className={cn(
                                  "rounded-full border px-3.5 py-2 text-[12px] font-medium transition-all",
                                  active
                                    ? "border-[#1D1D1F] bg-[#1D1D1F] text-white"
                                    : "border-black/[0.1] bg-white text-[#6E6E73] hover:border-black/20 hover:text-[#1D1D1F]",
                                )}
                              >
                                {item}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-8 border-t border-black/[0.06] pt-7">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-7 items-center justify-center rounded-full bg-[#1D1D1F] font-mono text-[11px] font-semibold text-white">03</span>
                    <p className="text-[13px] font-semibold text-[#1D1D1F]">Your goal</p>
                  </div>
                  <div className="mt-4">
                    <label htmlFor="goal" className={labelCls}>What do you want to achieve? *</label>
                    <textarea
                      id="goal"
                      name="goal"
                      rows={6}
                      className={field}
                      placeholder="Example: We need a new website for our logistics company so customers can request quotes and find us on Google. We also want WhatsApp enquiries and a clean mobile experience."
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                    />
                    <div className="mt-2 flex items-start justify-between gap-4">
                      <Err k="goal" />
                      <p className="ml-auto text-[12px] text-[#6E6E73]">The clearer the goal, the faster we can help.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 rounded-2xl border border-black/[0.06] bg-[#FAFAFC] p-4 md:p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1D1D1F] uppercase">Brief preview</p>
                      <p className="mt-1 text-[12px] text-[#6E6E73]">This is the message that will be sent.</p>
                    </div>
                    <span className="hidden rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#6E6E73] ring-1 ring-black/[0.06] sm:inline-flex">Live preview</span>
                  </div>
                  <pre className="mt-4 max-h-56 overflow-auto whitespace-pre-wrap rounded-xl border border-black/[0.06] bg-white p-4 text-[12px] leading-relaxed text-[#1D1D1F]">{preview}</pre>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <FoldSend
                    onSend={handleWhatsApp}
                    onError={(error) => console.error(error)}
                    label="Send via WhatsApp"
                    pendingLabel="Opening WhatsApp"
                    successLabel="WhatsApp opened"
                    retryLabel="Try again"
                    background="#1D1D1F"
                    color="#FFFFFF"
                    width={196}
                    height={52}
                    radius={999}
                  />
                  <FoldSend
                    onSend={handleEmail}
                    onError={(error) => console.error(error)}
                    label="Send by Email"
                    pendingLabel="Opening email"
                    successLabel="Email ready"
                    retryLabel="Try again"
                    background="#FFFFFF"
                    color="#1D1D1F"
                    width={176}
                    height={52}
                    radius={999}
                    className="ring-1 ring-black/12"
                  />
                  <FoldSend
                    onSend={handleCopy}
                    onError={(error) => console.error(error)}
                    label="Copy brief"
                    pendingLabel="Copying"
                    successLabel="Copied"
                    retryLabel="Try again"
                    background="#F5F5F7"
                    color="#1D1D1F"
                    width={150}
                    height={52}
                    radius={999}
                    className="ring-1 ring-black/10"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-[#6E6E73]">
                  <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="size-3.5 text-[#34C759]" aria-hidden />No spam. No obligation.</span>
                  <span className="inline-flex items-center gap-1.5"><Clock className="size-3.5" aria-hidden />Replies within 1 business day</span>
                  <span>After WhatsApp opens, you can attach files/screenshots.</span>
                </div>
              </form>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="pb-8 md:pb-12">
        <Container>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { icon: MessageCircle, title: "Not sure what you need?", text: "That's normal. Pick the closest service and describe your goal - we'll help you shape the scope." },
              { icon: Clock, title: "Need a quick response?", text: "WhatsApp is the fastest option. We usually reply within one business day." },
              { icon: CheckCircle2, title: "What you'll get", text: "A practical next step: clarifying questions, a recommended approach, or a clear project plan." },
            ].map((item) => (
              <Reveal key={item.title} className="rounded-2xl border border-black/[0.06] bg-white p-6 shadow-apple">
                <div className="inline-flex size-10 items-center justify-center rounded-xl bg-[#0071E3]/10 text-[#0071E3]">
                  <item.icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-4 font-display text-[1.15rem] font-semibold tracking-[-0.02em] text-[#1D1D1F]">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#6E6E73]">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
