import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { pageHead } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { CtaBand } from "@/components/site/Footer";
import { Reveal, Stagger } from "@/components/site/editorial";
import { Container, Section } from "@/components/site/page";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: "About — Swutch Tab",
      description: "Senior-led web agency founded in Harare in 2025. We build the digital infrastructure Zimbabwe needs to lead.",
      path: "/about",
    }),
  component: About,
});

const VALUES = [
  { title: "Local First", desc: "We build for Zimbabwean context — payments, connectivity, and user behavior. Solutions that work locally." },
  { title: "Senior Led", desc: "Experienced engineers on every project. No junior learning curve, no hand-offs after the sale." },
  { title: "Built to Last", desc: "We build scalable systems that grow with your business. Infrastructure that lasts years, not months." },
  { title: "Real Partnership", desc: "We don't disappear after launch. Support, training, and honest advice when you need it." },
];

const TEAM = [
  { name: "Tasaranago", initials: "TA", color: "#04070f", textColor: "#fcfcfc" },
  { name: "Rufaro", initials: "RU", color: "#e3e5e8", textColor: "#04070f" },
  { name: "Tanaka", initials: "TN", color: "#535861", textColor: "#fcfcfc" },
];

function About() {
  return (
    <>
      <Section className="bg-background border-b border-border py-20 md:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-8">
              <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">About Swutch Tab</p>
              <h1 className="mt-6 font-display text-[clamp(2.8rem,7vw,5.8rem)] leading-[0.9] tracking-[-0.05em] text-foreground">
                Built in Harare.
                <span className="block text-muted-foreground/35">Built to last.</span>
              </h1>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-4">
              <p className="text-[1.0625rem] leading-relaxed text-muted-foreground">
                Senior-led web agency founded in Harare in 2025. We build the digital infrastructure Zimbabwe needs to lead.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="bg-background py-20 md:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">Our values</p>
              <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.5rem)] leading-[0.95] tracking-[-0.04em]">How we think.</h2>
            </Reveal>
            <div className="lg:col-span-8">
              <Stagger className="grid gap-px border border-border bg-border sm:grid-cols-2">
                {VALUES.map((v, i) => (
                  <div key={v.title} className="bg-background p-8">
                    <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground">0{i + 1}</p>
                    <h3 className="mt-4 font-display text-[1.8rem] leading-none tracking-[-0.02em]">{v.title}</h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{v.desc}</p>
                  </div>
                ))}
              </Stagger>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-surface py-20 md:py-28 border-y border-border">
        <Container>
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">The team</p>
            <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.5rem)] leading-[0.95] tracking-[-0.04em]">Small team. Senior hands.</h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-8 sm:grid-cols-3">
            {TEAM.map((t) => (
              <div key={t.name} className="border border-border bg-background p-8">
                <div className="grid size-16 place-items-center rounded-full font-display text-lg font-semibold" style={{ backgroundColor: t.color, color: t.textColor }}>
                  {t.initials}
                </div>
                <p className="mt-6 font-display text-[1.5rem] tracking-[-0.02em] text-foreground">{t.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{SITE.name}</p>
              </div>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Section className="bg-background py-20 md:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">Get in touch</p>
              <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.8rem)] leading-[0.95] tracking-[-0.04em]">Let’s build something useful.</h2>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-5 flex flex-wrap gap-4 lg:justify-end">
              <a href={`https://wa.me/${SITE.whatsapp}?text=Hi%20Swutch%20Tab,%20I'm%20interested%20in%20your%20services`} target="_blank" rel="noreferrer" className="btn-solid">
                WhatsApp Us <ArrowUpRight className="size-4" />
              </a>
              <a href={`mailto:${SITE.email}?subject=Project%20Inquiry`} className="btn-outline">
                Send Email <ArrowUpRight className="size-4" />
              </a>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
