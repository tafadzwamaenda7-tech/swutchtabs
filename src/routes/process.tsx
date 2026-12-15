import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { PROCESS_PHASES } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { CtaBand } from "@/components/site/Footer";
import { CTALink, Meta, Reveal } from "@/components/site/editorial";
import { Container, PageHeader, Section } from "@/components/site/page";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/process")({
  head: () =>
    pageHead({
      title: "Process — Swutch Tab",
      description:
        "How a Swutch Tab engagement runs: discovery, proposal, design, build, launch and support.",
      path: "/process",
    }),
  component: Process,
});

const PRINCIPLES: [string, string][] = [
  ["A senior engineer leads", "The person who scopes your project is the person who builds it."],
  [
    "You see progress weekly",
    "A live preview link from the first sprint, not a big reveal at the end.",
  ],
  [
    "No surprises at launch",
    "Scope, timeline and price are agreed before we write a line of code.",
  ],
];

/** Asymmetric inner spans per phase — the row rhythm shifts, the frame never does. */
const PHASE_LAYOUT = [
  { title: "md:col-span-5", body: "md:col-span-5" },
  { title: "md:col-span-4", body: "md:col-span-6" },
  { title: "md:col-span-5", body: "md:col-span-5" },
  { title: "md:col-span-4", body: "md:col-span-6" },
  { title: "md:col-span-5", body: "md:col-span-5" },
  { title: "md:col-span-6", body: "md:col-span-4" },
] as const;

const PRINCIPLE_SPANS = ["md:col-span-5 md:row-span-2", "md:col-span-7", "md:col-span-7"] as const;

function Process() {
  return (
    <>
      <PageHeader
        variant="media"
        title="How an engagement runs."
        lede="Six phases carry a project from first conversation to long-term support. Here is exactly what happens, and what you get at each step."
        meta={
          <>
            <Meta>Fixed scope · fixed price</Meta>
            <Meta>
              <span className="tabular-nums">06</span> phases
            </Meta>
          </>
        }
        actions={
          <CTALink to="/contact" variant="brand" arrow>
            Book a discovery call
          </CTALink>
        }
      />

      {/* Phases — numbered border border-border bg-background rows */}
      <Section className="bg-background py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <Meta className="text-foreground">Phases</Meta>
              <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)] text-foreground">
                From first call to launch.
              </h2>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-4 lg:col-start-9">
              <p className="text-lg leading-relaxed text-muted-foreground">
                Fixed scope, fixed price and a named deliverable list at every step — so you always
                know what lands next.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 flex flex-col gap-4">
            {PROCESS_PHASES.map((phase, n) => {
              const layout = PHASE_LAYOUT[n] ?? { title: "md:col-span-5", body: "md:col-span-5" };
              return (
                <Reveal
                  key={phase.n}
                  delay={n * 60}
                  className={cn(
                    "card-hover group border border-border bg-background overflow-hidden",
                    n % 2 === 1 && "bg-surface",
                  )}
                >
                  <div className="grid md:grid-cols-12">
                    {/* Phase number — the ink spine of every row */}
                    <div className="flex items-baseline justify-between gap-4 border-b border-border bg-foreground p-6 text-background md:col-span-2 md:flex-col md:items-start md:justify-between md:gap-8 md:border-b-0 md:border-r md:border-white/12 md:p-7">
                      <span className="font-mono tabular-nums text-4xl leading-none text-background md:text-5xl">
                        {phase.n}
                      </span>
                      <span className="eyebrow">{phase.duration}</span>
                    </div>

                    {/* Title + summary */}
                    <div
                      className={cn(
                        "border-b border-border p-6 md:border-b-0 md:border-r md:p-8",
                        layout.title,
                      )}
                    >
                      <h3 className="text-2xl text-foreground md:text-3xl">{phase.title}</h3>
                      <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
                        {phase.summary}
                      </p>
                    </div>

                    {/* Deliverables */}
                    <div className={cn("p-6 md:p-8", layout.body)}>
                      <Meta className="text-foreground">Deliverables</Meta>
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
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Principles — ink band, border border-border bg-background cells */}
      <Section className="bg-foreground py-20 text-background md:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <Meta>Principles</Meta>
              <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)] text-background">
                What stays true all the way.
              </h2>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-4 lg:col-start-9">
              <p className="text-lg leading-relaxed text-background/65">
                Three commitments that hold from the first workshop through to the support desk.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-12">
            {PRINCIPLES.map(([title, copy], n) => {
              const feature = n === 0;
              return (
                <Reveal
                  key={title}
                  delay={n * 80}
                  className={cn("border border-white/10 bg-foreground text-background flex flex-col p-6 md:p-8", PRINCIPLE_SPANS[n] ?? "")}
                >
                  <span
                    className={cn(
                      "font-mono tabular-nums leading-none text-background",
                      feature ? "text-6xl md:text-7xl" : "text-5xl",
                    )}
                  >
                    {String(n + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className={cn(
                      "mt-8 font-semibold text-background",
                      feature ? "text-2xl md:text-3xl" : "text-xl md:text-2xl",
                    )}
                  >
                    {title}
                  </h3>
                  <p className="mt-4 max-w-xl leading-relaxed text-background/65">{copy}</p>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-white/12 pt-10">
            <CTALink to="/pricing" variant="brand" arrow>
              See packages
            </CTALink>
            <CTALink
              to="/work"
              variant="outline"
              className="border-white/25 text-background hover:bg-background/10"
            >
              Read case studies
            </CTALink>
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}


