import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2, Code2, Globe2, Layers, Plus, ShieldCheck, Terminal, Users } from "lucide-react";
import { useEffect, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SERVICES } from "@/lib/site";
import { CASES, STUDIO_ASSETS } from "@/lib/content";
import { pageHead, organizationJsonLd } from "@/lib/seo";
import { CtaBand } from "@/components/site/Footer";
import { ArrowLink, CTALink, Reveal, Stagger } from "@/components/site/editorial";
import { Container, JsonLd, Section } from "@/components/site/page";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Swutch Tab — Web Agency & Digital Studio | Harare, Zimbabwe",
      description:
        "Swutch Tab is a senior-led web agency in Harare, Zimbabwe. We build custom websites, mobile apps, and business systems - plus digital skills training and managed support.",
      path: "/",
      image: STUDIO_ASSETS.studio,
    }),
  component: Index,
});

const WHY = [
  {
    icon: Users,
    title: "Senior-Led",
    text: "Experienced engineers on every project. No junior learning curve or silent hand-offs after signing.",
  },
  {
    icon: Code2,
    title: "Built From Scratch",
    text: "Every interface and workflow custom-engineered for your exact operations, never bloated templates.",
  },
  {
    icon: Globe2,
    title: "Harare Based",
    text: "Engineered for Zimbabwe — EcoCash, Paynow, USD & ZWG ledgers, and low-data mobile networks.",
  },
  {
    icon: ShieldCheck,
    title: "Long-Term Support",
    text: "We don't disappear after launch. Ongoing updates, team training, and a real engineering partner.",
  },
];

const PROCESS = [
  ["01", "Discovery", "A focused conversation about your business, goals, and what success looks like."],
  ["02", "Proposal", "Fixed-scope written proposal with deliverables, timeline, and milestones."],
  ["03", "Design", "Wireframes and mockups shared early — two revision rounds included."],
  ["04", "Build", "Short, visible iterations with a live staging link from week one."],
  ["05", "Launch", "Deployment, SSL, DNS, analytics — full QA before go-live."],
  ["06", "Support", "Recorded walkthrough, documentation, hosting/email care, and ongoing support."],
] as const;

const TESTIMONIALS = [
  {
    quote:
      "Swutch Tab transformed our online presence completely. Professional, fast, and very easy to work with.",
    name: "Anesu",
    company: "tiendesei",
  },
  { quote: "Finally a developer who understands local business needs. Our sales enquiries tripled within a month.", name: "Farai N.", company: "Hipvalley" },
  { quote: "Our new website looks better than companies 10x our size. Worth every cent.", name: "Mandla", company: "TravelAfrica" },
  { quote: "They don't just build software — they understand the business problem first.", name: "Rudo C.", company: "Tucky" },
];

const FAQS = [
  ["How long does a typical project take?", "Timeline depends on scope and complexity. Most websites take 2-4 weeks, while larger apps and systems are planned in clear milestones."],
  ["Do you set up domain, hosting, and business email?", "Yes. We can handle domain/DNS, hosting, SSL, deployment and professional business email setup so everything works together properly."],
  ["Can you build a WhatsApp chatbot or AI assistant?", "Yes. We build practical WhatsApp/website assistants for FAQs, lead capture and quote intake, with human handover when a person needs to step in."],
  ["Do you offer support after launch?", "Yes. Every project includes a post-launch support window, and we also offer ongoing maintenance, updates and technical support."],
];

function Hero() {
  return (
    <section className="mx-auto max-w-[1440px] px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="relative isolate flex min-h-[560px] flex-col justify-end overflow-hidden rounded-[28px] bg-[#0B0D12] px-6 py-12 text-white shadow-apple md:min-h-[640px] md:rounded-[36px] md:px-12 md:py-16 lg:px-16">
        <img
          src="/istockphoto-2251375869-612x612 (1).jpg"
          alt="Swutch Tab digital engineering studio workspace in Harare"
          className="absolute inset-0 -z-20 size-full scale-[1.02] object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-tr from-[#0B0D12]/96 via-[#0B0D12]/74 to-[#0B0D12]/36"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] ring-1 ring-inset ring-white/12"
        />

        <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <span className="pill-eyebrow-dark">Harare-Based Web Agency · Zimbabwe</span>
            </Reveal>
            <Reveal delay={60}>
              <h1 className="mt-6 font-display text-[clamp(2.85rem,7.2vw,5.75rem)] font-semibold leading-[1.01] tracking-[-0.04em] text-white">
                We Build Digital Products.
              </h1>
            </Reveal>
          </div>
          <Reveal delay={120} className="lg:col-span-4">
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-white/80">
              Senior-led engineering from Harare. Websites, apps, AI assistants, and business systems - built for local payments, real-world networks, and reliable day-to-day use.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <CTALink to="/work" variant="hero" arrow>
                View Our Work
              </CTALink>
              <CTALink to="/contact" variant="glass" arrow>
                Start a Project
              </CTALink>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {[
          ["Senior-Led Team", "Experienced engineers directly on every build from discovery to launch."],
          ["Built for Zimbabwe", "EcoCash, Paynow, USD/ZWG ledgers, WhatsApp flows, and low-data performance."],
          ["Launch & Support", "Domain, hosting, email, walkthroughs, and dependable support after go-live."],
        ].map(([title, text]) => (
          <div
            key={title}
            className="rounded-2xl border border-black/[0.06] bg-white p-6 shadow-apple transition-all duration-300 hover:-translate-y-0.5 hover:shadow-apple-hover"
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-2 rounded-full bg-[#0071E3]" aria-hidden />
              <p className="font-display text-[1.05rem] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                {title}
              </p>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73]">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function WhySection() {
  return (
    <Section className="py-16 md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-4 lg:sticky lg:top-24">
            <span className="pill-eyebrow">Why Swutch Tab</span>
            <h2 className="mt-5 font-display text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#1D1D1F]">
              Built for Zimbabwe.
            </h2>
            <p className="mt-5 max-w-sm text-[1.0625rem] leading-relaxed text-[#6E6E73]">
              We combine senior engineering craft with deep local context. EcoCash, Paynow, ZWG, offline resilience — we&apos;ve shipped it in production.
            </p>
            <div className="mt-7">
              <ArrowLink to="/about">More about our studio</ArrowLink>
            </div>
          </Reveal>
          <div className="lg:col-span-8">
            <Stagger className="grid gap-5 sm:grid-cols-2">
              {WHY.map((item) => (
                <div
                  key={item.title}
                  className="card-hover rounded-3xl border border-black/[0.06] bg-white p-7 shadow-apple md:p-8"
                >
                  <div className="inline-flex size-11 items-center justify-center rounded-xl bg-[#0071E3]/10 text-[#0071E3]">
                    <item.icon className="size-5" aria-hidden />
                  </div>
                  <h3 className="mt-6 font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.02em] text-[#1D1D1F]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#6E6E73]">{item.text}</p>
                </div>
              ))}
            </Stagger>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function Stats() {
  const stats = [
    { value: "5+", label: "Production systems delivered", note: "Websites, apps and business systems" },
    { value: "2025", label: "Founded in Harare", note: "Built for the Zimbabwean market" },
    { value: "8", label: "Core service practices", note: "From build to run and support" },
    { value: "100%", label: "Senior-led engineering", note: "Experienced hands on every project" },
  ];
  return (
    <section className="mx-auto max-w-[1440px] px-3 sm:px-5">
      <div
        className="overflow-hidden rounded-[28px] bg-[#0B0D12] bg-cover bg-center text-white shadow-apple md:rounded-[36px]"
        style={{
          backgroundImage:
            "url('/tanaka-malote-V3VKKSayZP0-unsplash%20%281%29.jpg')",
        }}
      >
        <div className="grid lg:grid-cols-12">
          <div className="border-b border-white/10 px-6 py-10 [text-shadow:0_1px_24px_rgba(0,0,0,0.45)] md:px-12 md:py-14 lg:col-span-4 lg:border-b-0 lg:border-r">
            <Reveal>
              <span className="pill-eyebrow-dark">Why teams trust us</span>
              <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-white">
                The numbers
                <span className="block text-white/45">speak plainly.</span>
              </h2>
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/68">
                Small studio, senior delivery, practical outcomes. Built to be the kind of partner you can actually reach.
              </p>
              <div className="mt-8 hidden items-center gap-3 lg:flex" aria-hidden>
                <span className="h-px w-10 bg-white/20" />
                <span className="font-mono text-[10px] tracking-[0.18em] text-white/35 uppercase">Proof points</span>
              </div>
            </Reveal>
          </div>
          <div className="px-6 py-8 md:px-10 md:py-10 lg:col-span-8">
            <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 60} className="p-6 [text-shadow:0_1px_24px_rgba(0,0,0,0.45)] md:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-display text-[2.75rem] font-semibold leading-none tracking-[-0.03em] text-white tabular-nums md:text-[3.5rem]">
                      {s.value}
                    </p>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-white/30">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-semibold text-white">{s.label}</p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-white/55">{s.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TwoSides() {
  return (
    <Section className="py-16 md:py-24">
      <Container>
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="pill-eyebrow">What we do</span>
            <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#1D1D1F]">
              Two sides of the same coin.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#6E6E73]">
            Build the product cleanly, then stick around to run, train, and support the team using it.
          </p>
        </Reveal>
        <Reveal delay={40} className="mt-6 flex flex-wrap gap-2">
          {["Websites & apps", "Mobile & systems", "EcoCash & Paynow", "AI & automation", "Training & support"].map((t) => (
            <span key={t} className="rounded-full border border-black/[0.08] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#6E6E73] shadow-apple">{t}</span>
          ))}
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal className="card-hover flex flex-col justify-between rounded-3xl border border-black/[0.06] bg-white p-8 shadow-apple md:p-10">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="pill-eyebrow">01 · Build &amp; Train</span>
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#0071E3]/10 text-[#0071E3]">
                  <Layers className="size-5" aria-hidden />
                </span>
              </div>
              <h3 className="mt-7 font-display text-[2rem] font-semibold leading-[1.06] tracking-[-0.03em] text-[#1D1D1F]">
                Build &amp; Train
              </h3>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#6E6E73]">
                Custom websites, mobile apps, WhatsApp/AI assistants, and business software - paired with practical digital skills workshops for your team.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-black/[0.06]">
              <ArrowLink to="/services">Explore build capabilities</ArrowLink>
            </div>
          </Reveal>

          <Reveal delay={80} className="card-hover flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0B0D12] p-8 text-white shadow-apple md:p-10">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="pill-eyebrow-dark">02 · Run &amp; Support</span>
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-white/10 text-white">
                  <Terminal className="size-5" aria-hidden />
                </span>
              </div>
              <h3 className="mt-7 font-display text-[2rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white">
                Run &amp; Support
              </h3>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/72">
                Domain, hosting and business email setup, website care, IT support, and managed operations - the practical foundation that keeps your systems reliable.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-white/12">
              <ArrowLink to="/engagement" tone="light">See how support continues</ArrowLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

function ServicesSection() {
  return (
    <Section className="py-12 md:py-20">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <span className="pill-eyebrow">All services</span>
            <h2 className="mt-5 font-display text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#1D1D1F]">
              Everything we offer.
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <CTALink to="/services" variant="outline" arrow>
              Explore all services
            </CTALink>
          </Reveal>
        </div>

        <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((s, idx) => (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              className="card-hover group flex min-h-[230px] flex-col rounded-2xl border border-black/[0.06] bg-white p-7 shadow-apple"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex rounded-full bg-[#F5F5F7] px-2.5 py-1 font-mono text-[11px] font-medium text-[#6E6E73] tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="grid size-8 place-items-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] transition-colors group-hover:bg-[#0071E3] group-hover:text-white">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </div>
              <h3 className="mt-5 font-display text-[1.35rem] font-semibold leading-[1.12] tracking-[-0.02em] text-[#1D1D1F]">
                {s.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[#6E6E73]">{s.short}</p>
              <span className="mt-auto pt-6 text-[13px] font-medium text-[#0071E3]">
                View details →
              </span>
            </Link>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}

function ProcessSection() {
  return (
    <Section className="py-16 md:py-24">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <span className="pill-eyebrow">How we work</span>
            <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#1D1D1F]">
              From discovery to launch.
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <CTALink to="/engagement" variant="outline" arrow>
              See how we work
            </CTALink>
          </Reveal>
        </div>

        <Stagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROCESS.map(([num, title, text]) => (
            <div
              key={num}
              className="card-hover rounded-2xl border border-black/[0.06] bg-white p-7 shadow-apple"
            >
              <span className="inline-flex rounded-full bg-[#0071E3]/10 px-3 py-1 font-mono text-xs font-semibold text-[#0071E3] tabular-nums">
                Phase {num}
              </span>
              <h3 className="mt-5 font-display text-[1.5rem] font-semibold leading-none tracking-[-0.02em] text-[#1D1D1F]">
                {title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#6E6E73]">{text}</p>
            </div>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}

function WorkSection() {
  const items = [CASES.find((c) => c.slug === "costbrands")!, CASES.find((c) => c.slug === "adlamlogistics")!];
  return (
    <Section className="py-16 md:py-24">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <span className="pill-eyebrow">Selected work</span>
            <h2 className="mt-5 font-display text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#1D1D1F]">
              Recent projects.
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <CTALink to="/work" variant="outline" arrow>
              View all case studies
            </CTALink>
          </Reveal>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {items.map((item) => (
            <Reveal key={item.slug}>
              <Link
                to="/work/$slug"
                params={{ slug: item.slug }}
                className="card-hover group flex h-full flex-col rounded-3xl border border-black/[0.06] bg-white p-4 shadow-apple md:p-5"
              >
                <div className="overflow-hidden rounded-2xl bg-[#EBEBF0]">
                  <img
                    src={item.cover}
                    alt={item.client}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 items-start justify-between gap-4 px-2 pb-2 pt-5">
                  <div>
                    <span className="pill-eyebrow">{item.category} · {item.year}</span>
                    <h3 className="mt-3 font-display text-[1.75rem] font-semibold leading-tight tracking-[-0.025em] text-[#1D1D1F]">
                      {item.client}
                    </h3>
                    <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[#6E6E73]">
                      {item.summary}
                    </p>
                  </div>
                  <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] transition-colors group-hover:bg-[#1D1D1F] group-hover:text-white">
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((current) => (current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, []);

  const total = TESTIMONIALS.length;
  const slot = (index: number) => {
    let d = index - active;
    if (d > total / 2) d -= total;
    if (d < -total / 2) d += total;
    return d; // -1 top, 0 center, 1 bottom
  };

  return (
    <Section className="py-16 md:py-24 overflow-hidden">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-4">
            <span className="pill-eyebrow">Testimonials</span>
            <h2 className="mt-5 font-display text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#1D1D1F]">
              Trusted by teams
              <span className="block text-[#6E6E73]">that value clarity.</span>
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[#6E6E73]">
              Real feedback from businesses we helped show up better online and run more smoothly.
            </p>

            <div className="mt-8 flex items-center gap-2.5">
              {TESTIMONIALS.map((t, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={t.name + t.company}
                    type="button"
                    aria-label={`Show testimonial ${i + 1}`}
                    aria-pressed={isActive}
                    onClick={() => setActive(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${isActive ? "w-7 bg-[#0071E3]" : "w-2 bg-black/15 hover:bg-black/30"}`}
                  />
                );
              })}
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <div className="relative h-[430px] sm:h-[360px] md:h-[340px]" aria-live="polite">
              {TESTIMONIALS.map((t, i) => {
                const d = slot(i);
                const isCenter = d === 0;
                const isVisible = Math.abs(d) <= 1;
                const translate =
                  d === -1 ? "-translate-y-[112%] scale-[0.96]" :
                  d === 0 ? "translate-y-0 scale-100" :
                  d === 1 ? "translate-y-[112%] scale-[0.96]" :
                  "translate-y-[220%] scale-[0.92]";

                return (
                  <article
                    key={t.name + t.company}
                    className={`absolute inset-x-0 top-1/2 origin-center rounded-2xl border bg-white p-6 shadow-apple transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:p-7 ${
                      isCenter ? "border-[#0071E3]/25 z-20" : "border-black/[0.06] z-10"
                    } ${translate}`}
                    style={{
                      opacity: isCenter ? 1 : isVisible ? 0.42 : 0,
                      filter: isCenter ? "none" : "saturate(0.7)",
                      pointerEvents: isCenter ? "auto" : "none",
                      marginTop: "-7.5rem",
                    }}
                    aria-hidden={!isCenter}
                  >
                    <div
                      className={`absolute left-0 top-6 bottom-6 w-1 rounded-full transition-colors duration-500 ${isCenter ? "bg-[#0071E3]" : "bg-black/10"}`}
                      aria-hidden
                    />
                    <div className="pl-5">
                      <div className="flex items-start justify-between gap-4">
                        <p className={`max-w-2xl text-[1rem] leading-relaxed md:text-[1.0625rem] ${isCenter ? "text-[#1D1D1F]" : "text-[#1D1D1F]/80"}`}>
                          &ldquo;{t.quote}&rdquo;
                        </p>
                        <span
                          className={`hidden shrink-0 font-display text-4xl leading-none md:block ${isCenter ? "text-[#0071E3]/25" : "text-black/[0.08]"}`}
                          aria-hidden
                        >
                          &rdquo;
                        </span>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-4 border-t border-black/[0.06] pt-5">
                        <div className="flex items-center gap-3.5">
                          <div className={`grid size-10 place-items-center rounded-full text-xs font-semibold text-white transition-colors duration-500 ${isCenter ? "bg-[#0071E3]" : "bg-[#1D1D1F]"}`}>
                            {t.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-[#1D1D1F]">{t.name}</p>
                            <p className="text-xs text-[#6E6E73]">{t.company}</p>
                          </div>
                        </div>
                        <span className="font-mono text-[10px] tracking-[0.16em] text-[#6E6E73]/60 uppercase">
                          0{i + 1}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function FaqSection() {
  return (
    <Section className="py-16 md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <span className="pill-eyebrow">FAQs</span>
            <h2 className="mt-5 font-display text-[clamp(2.1rem,4vw,3.25rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#1D1D1F]">
              Common questions.
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#6E6E73]">
              Everything teams usually ask before kicking off a build with us.
            </p>
            <div className="mt-7 flex items-center gap-2 text-sm font-medium text-[#1D1D1F]">
              <CheckCircle2 className="size-4 text-[#0071E3]" aria-hidden />
              <span>Transparent milestones &amp; fixed quotes</span>
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-8">
            <div className="rounded-3xl border border-black/[0.06] bg-white px-6 py-2 shadow-apple md:px-9">
              <Accordion type="single" collapsible>
                {FAQS.map(([q, a]) => (
                  <AccordionItem key={q ?? ""} value={q ?? ""} className="border-b border-black/[0.06] last:border-b-0">
                    <AccordionTrigger className="py-6 text-left font-display text-[1.15rem] font-semibold tracking-[-0.015em] text-[#1D1D1F] hover:no-underline md:text-[1.25rem] [&>svg]:hidden">
                      <span className="flex w-full items-center justify-between gap-6">
                        <span>{q}</span>
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#F5F5F7] text-[#1D1D1F]">
                          <Plus className="size-4" />
                        </span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-6 pr-10 text-[15px] leading-relaxed text-[#6E6E73]">
                      {a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

function Index() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <Hero />
      <WhySection />
      <Stats />
      <TwoSides />
      <ServicesSection />
      <ProcessSection />
      <WorkSection />
      <Testimonials />
      <FaqSection />
      <CtaBand />
    </>
  );
}
