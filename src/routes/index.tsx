import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SERVICES } from "@/lib/site";
import { CtaBand } from "@/components/site/Footer";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tabline Studio — Software & websites built in Harare" },
      { name: "description", content: "Custom websites, mobile apps, AI and IT support for Zimbabwean businesses." },
      { property: "og:title", content: "Tabline Studio — Software & websites built in Harare" },
      { property: "og:description", content: "Custom websites, mobile apps, AI and IT support for Zimbabwean businesses." },
    ],
  }),
  component: Index,
});

const SLIDES = [
  { img: hero1, title: ["Make", "It", "Digital"], sub: "Websites, software and AI built around how Zimbabwean businesses work.", cta: "Get a Free Quote" },
  { img: hero2, title: ["Senior", "Engineers", "Only"], sub: "Experienced developers writing production-ready code from day one.", cta: "See Our Work" },
  { img: hero3, title: ["Grow", "With", "Us"], sub: "Training, operations and support that keep your business moving.", cta: "Talk to Us" },
];

function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % SLIDES.length), 6000);
    return () => clearTimeout(t);
  }, [i, paused]);
  const s = SLIDES[i];
  return (
    <section className="relative h-[calc(100vh-5rem)] min-h-[640px] overflow-hidden bg-ink text-ink-foreground">
      {SLIDES.map((sl, n) => (
        <img key={n} src={sl.img} alt="" width={1920} height={1088} className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${n === i ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div className="absolute inset-0 bg-hero-overlay" />
      <div key={i} className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-6">
        <span className="inline-flex w-fit animate-rise items-center gap-2 rounded-full border border-ink-foreground/30 px-4 py-1.5 text-xs">
          <span className="size-1.5 rounded-full bg-accent" /> Harare-based web agency
        </span>
        <h1 className="mt-6 animate-rise text-6xl font-extrabold leading-[0.9] md:text-8xl lg:text-9xl">
          {s.title.map((w) => <span key={w} className="block">{w}</span>)}
        </h1>
        <p className="mt-8 max-w-md animate-rise text-lg opacity-80">{s.sub}</p>
        <div className="mt-8 flex animate-rise items-center gap-6">
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-ink-foreground px-7 py-4 font-semibold text-ink">{s.cta} <ArrowUpRight className="size-4" /></Link>
          <Link to="/services" className="text-sm opacity-70 hover:opacity-100">View all services ↗</Link>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-3">
        <button aria-label={paused ? "Play" : "Pause"} onClick={() => setPaused(!paused)} className="grid size-9 place-items-center rounded-full border border-ink-foreground/30">
          {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
        </button>
        {SLIDES.map((_, n) => (
          <button key={n} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} className={`relative h-2 overflow-hidden rounded-full bg-ink-foreground/30 transition-all ${n === i ? "w-12" : "w-2"}`}>
            {n === i && <span key={`${i}-${paused}`} className={`absolute inset-y-0 left-0 bg-ink-foreground ${paused ? "w-full" : "animate-progress"}`} />}
          </button>
        ))}
      </div>
    </section>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1200);
        setV(Math.round(to * p));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{v}{suffix}</span>;
}

const Eyebrow = ({ children }: { children: string }) => <div className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">{children}</div>;

const STEPS = [
  ["Discovery", "We learn your goals, customers and what a win looks like."],
  ["Proposal", "A fixed-scope plan with deliverables, timeline and milestones."],
  ["Design", "Early wireframes and mockups, with two rounds of revisions."],
  ["Build", "Short sprints and a live preview link from the first week."],
  ["Launch", "Hosting, domain, SSL, analytics and full testing before go-live."],
  ["Support", "Walkthrough video, documentation and ongoing care after launch."],
];

const QUOTES = [
  ["Our online orders doubled in the first two months. The team was quick, clear and easy to reach.", "Tendai M.", "Retail"],
  ["They took the time to understand our school's fee process before writing a line of code.", "Grace K.", "Education"],
  ["Our brand finally looks as serious as the work we do.", "Brian S.", "Logistics"],
  ["Support tickets get answered the same day. It's like having an IT team in-house.", "Nyasha P.", "Finance"],
];

const FAQS = [
  ["How long does a project take?", "Most projects take 1–4 weeks. A landing page can go live in about a week; a custom web app usually takes 3–4 weeks. You get a firm timeline before you commit."],
  ["Which payment methods do you accept?", "EcoCash, Paynow, bank transfer, USD and ZWG. Payments are split into milestones."],
  ["Do you help after launch?", "Yes. Every project includes a recorded walkthrough, documentation and a support window, with monthly care plans available."],
  ["What if I'm not happy with the result?", "Revision rounds are built into every scope, and you see progress on a preview link throughout — no surprises on launch day."],
];

function Index() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <Eyebrow>Why us</Eyebrow>
        <h2 className="max-w-3xl text-4xl font-bold md:text-6xl">Made for Zimbabwe.</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Senior engineering paired with local know-how — EcoCash, Paynow, ZWG and low-bandwidth users are part of every plan.</p>
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {[["Senior-led", "Experienced engineers on every project."], ["Custom-built", "No templates — code written for your needs."], ["Local", "Based in Harare, built for local realities."], ["Long-term", "We stay on after launch as your partner."]].map(([t, d]) => (
            <div key={t} className="rounded-2xl border bg-card p-6"><h3 className="text-lg font-bold">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></div>
          ))}
        </div>
        <div className="mt-12 grid grid-cols-2 gap-6 border-t pt-12 md:grid-cols-4">
          {[[<Counter key="a" to={5} suffix="+" />, "Projects delivered"], [<Counter key="b" to={2025} />, "Founded"], [<Counter key="c" to={8} />, "Service areas"], ["Harare", "Home base"]].map(([v, l], n) => (
            <div key={n}><div className="font-display text-4xl font-bold md:text-5xl">{v}</div><div className="mt-1 text-sm text-muted-foreground">{l}</div></div>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Eyebrow>What we do</Eyebrow>
          <h2 className="text-4xl font-bold md:text-6xl">Build it. Run it.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[["Build & Train", "Websites, apps, AI and business software — plus practical digital skills for your people.", "websites"], ["Run & Support", "Virtual assistants, IT helpdesk and managed operations that keep things running.", "operations"]].map(([t, d, slug]) => (
              <div key={t} className="rounded-3xl bg-card p-10">
                <h3 className="text-3xl font-bold">{t}</h3>
                <p className="mt-4 text-muted-foreground">{d}</p>
                <Link to="/services/$slug" params={{ slug }} className="mt-8 inline-flex items-center gap-1 font-semibold">Explore services <ArrowUpRight className="size-4" /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <Eyebrow>All services</Eyebrow>
        <h2 className="text-4xl font-bold md:text-6xl">Everything we offer.</h2>
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border bg-border md:grid-cols-4">
          {SERVICES.map((s, n) => (
            <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="group bg-card p-8 transition-colors hover:bg-ink hover:text-ink-foreground">
              <div className="text-xs opacity-50">0{n + 1}</div>
              <h3 className="mt-6 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm opacity-70">{s.short}</p>
              <ArrowUpRight className="mt-6 size-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-ink py-24 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] opacity-50">How we work</div>
          <h2 className="text-4xl font-bold md:text-6xl">From first call to launch.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map(([t, d], n) => (
              <div key={t} className="rounded-2xl border border-ink-foreground/15 p-8">
                <div className="font-display text-4xl font-bold text-accent">0{n + 1}</div>
                <h3 className="mt-4 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-sm opacity-70">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <Eyebrow>Testimonials</Eyebrow>
        <h2 className="text-4xl font-bold md:text-6xl">Clients who stay.</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {QUOTES.map(([q, n, c]) => (
            <figure key={n} className="rounded-3xl border bg-card p-8">
              <blockquote className="text-lg">“{q}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-secondary font-bold">{n[0]}</span>
                <span><span className="block font-semibold">{n}</span><span className="text-sm text-muted-foreground">{c}</span></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-12">
        <Eyebrow>FAQs</Eyebrow>
        <h2 className="text-4xl font-bold md:text-5xl">Common questions.</h2>
        <Accordion type="single" collapsible className="mt-8">
          {FAQS.map(([q, a]) => (
            <AccordionItem key={q} value={q}>
              <AccordionTrigger className="text-left text-lg font-semibold">{q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <CtaBand />
    </>
  );
}
