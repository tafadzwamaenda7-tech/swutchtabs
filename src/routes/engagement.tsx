import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PROCESS_PHASES } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { CtaBand } from "@/components/site/Footer";
import { CTALink, Meta, Reveal, TextReveal } from "@/components/site/editorial";
import { Container, Section } from "@/components/site/page";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/engagement")({
  head: () =>
    pageHead({
      title: "How we work — Swutch Tab",
      description:
        "A senior-led, transparent process for strategy, design, engineering, launch and ongoing support.",
      path: "/engagement",
    }),
  component: Engagement,
});

const PRINCIPLES: [string, string][] = [
  ["Senior ownership", "The people shaping the solution remain accountable for the build."],
  ["Visible progress", "You see working software throughout delivery, not only at handover."],
  ["Clear decisions", "Scope, priorities and trade-offs are documented and agreed early."],
];

const FAQS: [string, string][] = [
  [
    "What kind of project should we start with?",
    "Start with the outcome you need, even if the technical scope is not yet clear. We will help define the right shape, sequence and deliverables.",
  ],
  [
    "Can the scope change during the project?",
    "Yes, when priorities change. Changes are reviewed openly, documented, and agreed before they affect the timeline or delivery plan.",
  ],
  [
    "Will we receive source files and documentation?",
    "Yes. Your project includes the source, a recorded walkthrough and written handover notes where applicable.",
  ],
  [
    "What happens after launch?",
    "We provide a post-launch support window, then can continue with maintenance, improvements and operational support tailored to the product.",
  ],
];

function Engagement() {
  return (
    <>
      <Section
        className="relative isolate overflow-hidden bg-[#0B0D12] bg-cover bg-center py-24 text-background [text-shadow:0_1px_30px_rgba(0,0,0,0.4)] md:py-36"
        style={{ backgroundImage: "url('/STARTUPS.png')" }}
      >
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />
        <Container className="relative z-10">
          <Reveal delay={60}>
            <div className="mx-auto max-w-4xl text-center">
              <Meta>How we work</Meta>
              <TextReveal as="h1" delay={80} className="mt-6 text-[clamp(2.5rem,6vw,4.75rem)]">
                <span className="text-background/50">One clear process.</span>{" "}
                <span className="text-background">Built around your outcome.</span>
              </TextReveal>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-background/65 md:text-xl">
                From the first decision to the final handover, you work with a senior team that stays close to the problem and transparent about the work.
              </p>
              <div className="mt-10">
                <CTALink to="/contact" variant="brand" arrow>
                  Start a project
                </CTALink>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-background py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <Meta className="text-foreground">The engagement</Meta>
              <h2 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] text-foreground">
                Calm, direct delivery.
              </h2>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-4 lg:col-start-9">
              <p className="text-lg leading-relaxed text-muted-foreground">
                No surprise hand-offs. You'll know what's happening, what comes next, and who owns each decision.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-12">
            {PRINCIPLES.map(([title, copy], index) => (
              <Reveal
                key={title}
                delay={index * 80}
                className={cn(
                  "flex flex-col border border-border bg-card p-7 md:p-8",
                  index === 0
                    ? "md:col-span-5 md:row-span-2"
                    : "md:col-span-7",
                )}
              >
                <span className="font-mono text-sm tabular-nums text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className={cn("mt-8 font-semibold text-foreground", index === 0 ? "text-2xl md:text-3xl" : "text-xl md:text-2xl")}>
                  {title}
                </h3>
                <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{copy}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-surface py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <Meta className="text-foreground">Six phases</Meta>
              <h2 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] text-foreground">
                From first conversation to launch.
              </h2>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-4 lg:col-start-9">
              <p className="text-lg leading-relaxed text-muted-foreground">
                Each phase has a clear purpose and a tangible output. The process stays rigorous without becoming rigid.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 flex flex-col gap-4">
            {PROCESS_PHASES.map((phase, n) => (
              <Reveal
                key={phase.n}
                delay={n * 60}
                className={cn(
                  "card-hover group overflow-hidden border border-border bg-background",
                  n % 2 === 1 && "bg-white",
                )}
              >
                <div className="grid md:grid-cols-12">
                  <div className="flex items-baseline justify-between gap-4 border-b border-border bg-foreground p-6 text-background md:col-span-2 md:flex-col md:items-start md:justify-between md:gap-8 md:border-b-0 md:border-r md:border-white/12 md:p-7">
                    <span className="font-mono text-4xl leading-none tabular-nums text-background md:text-5xl">
                      {phase.n}
                    </span>
                    <span className="eyebrow text-background/70">{phase.duration}</span>
                  </div>
                  <div
                    className={cn(
                      "border-b border-border p-6 md:border-b-0 md:border-r md:p-8",
                      n % 2 === 0 ? "md:col-span-5" : "md:col-span-4",
                    )}
                  >
                    <h3 className="text-2xl text-foreground md:text-3xl">{phase.title}</h3>
                    <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
                      {phase.summary}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "p-6 md:p-8",
                      n % 2 === 0 ? "md:col-span-5" : "md:col-span-6",
                    )}
                  >
                    <Meta className="text-foreground">Outputs</Meta>
                    <ul className="mt-4 space-y-2.5">
                      {phase.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[0.9375rem] text-foreground/80"
                        >
                          <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-foreground" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-foreground py-20 text-background md:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <Meta>After launch</Meta>
              <h2 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] text-background">
                The work continues, if you need it.
              </h2>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-4 lg:col-start-9">
              <p className="text-lg leading-relaxed text-background/65">
                We help teams launch confidently, then keep systems secure, useful and ready to evolve.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
            {[
              ["01", "Launch readiness", "QA, deployment, DNS, analytics and a complete team handover."],
              ["02", "Ongoing maintenance", "Updates, monitoring, fixes and practical improvements as needed."],
              ["03", "Future development", "New features and integrations planned against the product roadmap."],
            ].map(([number, title, copy]) => (
              <div key={title} className="bg-foreground p-7 md:p-8">
                <span className="font-mono text-sm tabular-nums text-background/45">{number}</span>
                <h3 className="mt-8 text-xl font-semibold text-background md:text-2xl">{title}</h3>
                <p className="mt-4 leading-relaxed text-background/65">{copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-surface py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <Meta>Questions</Meta>
                <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)]">Before we begin.</h2>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Accordion type="single" collapsible className="border-t border-border">
                {FAQS.map(([question, answer]) => (
                  <AccordionItem key={question} value={question} className="border-b border-border">
                    <AccordionTrigger className="gap-6 py-6 text-left font-display text-lg font-semibold leading-snug text-foreground transition-colors hover:text-foreground/70 hover:no-underline md:text-xl">
                      {question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-7 text-[1.0625rem] leading-relaxed text-muted-foreground">
                      {answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
