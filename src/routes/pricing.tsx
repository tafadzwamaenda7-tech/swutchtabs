import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CARE_PLANS, COMPARISON, PRICING, type PricingPlan } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { CtaBand } from "@/components/site/Footer";
import { CTALink, Meta, Reveal, TextReveal } from "@/components/site/editorial";
import { Container, Section } from "@/components/site/page";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pricing")({
  head: () =>
    pageHead({
      title: "Pricing — Swutch Tab",
      description:
        "Fixed-scope packages for websites, booking flows and custom systems, plus monthly care plans.",
      path: "/pricing",
    }),
  component: Pricing,
});

const FAQS: [string, string][] = [
  [
    "Are these prices fixed?",
    "The Launch and Grow packages are fixed once we agree the scope. Scale projects are quoted after a discovery session so the price matches the work, not a guess.",
  ],
  [
    "How do payments work?",
    "Projects are split into milestones. We accept EcoCash, Paynow, bank transfer, USD and ZWG, and you always see what a payment covers.",
  ],
  [
    "Do I need a care plan?",
    "No — every project includes a support window. Care plans are for teams who want hosting, edits and a named contact handled month to month.",
  ],
  [
    "What if I only need a small change?",
    "Small updates can be picked up under a care plan or quoted as a one-off. Either way, you get an honest estimate before we start.",
  ],
];

/** Index of the emphasised plan — used to invert its column in the comparison table. */
const HIGHLIGHTED_INDEX = PRICING.findIndex((plan) => plan.highlighted === true);

/** Bento placement of the three plan cells on the 12-column grid. */
const PLAN_PLACEMENT = [
  "lg:col-span-4 lg:col-start-1 lg:row-start-1",
  "lg:col-span-8 lg:col-start-5 lg:row-start-1",
  "lg:col-span-7 lg:col-start-1 lg:row-start-2",
] as const;

/** Bento placement of the care-plan cells on the 12-column grid. */
const CARE_PLACEMENT = [
  "lg:col-span-4 lg:col-start-1",
  "lg:col-span-5 lg:col-start-5",
  "lg:col-span-3 lg:col-start-10",
] as const;

/** Shipped with every package, whatever the scope. */
const INCLUDED = [
  "Recorded walkthrough",
  "Written documentation",
  "Fixed scope agreed before we start",
  "Replies within one business day",
  "Payments split across milestones",
] as const;

function PlanCard({
  plan,
  index,
  className,
}: {
  plan: PricingPlan;
  index: number;
  className?: string | undefined;
}) {
  const highlighted = plan.highlighted === true;

  return (
    <Reveal delay={index * 80} className={cn("flex", className)}>
      <div
        className={cn(
          "flex w-full flex-col rounded-none border p-7 md:p-8",
          highlighted
            ? "border-white/15 bg-foreground text-background"
            : "card-hover border-border bg-card text-foreground",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            {highlighted ? <Meta>Most popular</Meta> : null}
            <h3
              className={cn(
                "font-display text-[1.75rem] font-semibold tracking-[-0.025em]",
                highlighted ? "mt-3 text-background" : "mt-0 text-foreground",
              )}
            >
              {plan.name}
            </h3>
          </div>
          <span
            className={cn(
              "font-mono tabular-nums text-sm",
              highlighted ? "text-background/50" : "text-muted-foreground/70",
            )}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <p
          className={cn(
            "mt-4 max-w-md text-[0.9375rem] leading-relaxed",
            highlighted ? "text-background/70" : "text-muted-foreground",
          )}
        >
          {plan.blurb}
        </p>

        <div
          className={cn(
            "mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-y py-5",
            highlighted ? "border-white/12" : "border-border",
          )}
        >
          <span className="text-foreground font-display text-[clamp(2.25rem,4vw,3rem)] font-semibold tracking-[-0.035em]">
            {plan.price}
          </span>
          <span
            className={cn(
              "text-[0.8125rem]",
              highlighted ? "text-background/60" : "text-muted-foreground",
            )}
          >
            {plan.cadence}
          </span>
        </div>

        <div className="mt-6">
          <p className="eyebrow">Best for</p>
          <p
            className={cn(
              "mt-1.5 text-[0.9375rem]",
              highlighted ? "text-background/85" : "text-foreground/80",
            )}
          >
            {plan.bestFor}
          </p>
        </div>

        <ul
          className={cn(
            "mt-7 flex-1 space-y-3",
            highlighted ? "text-background/80" : "text-foreground/80",
          )}
        >
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-[0.9375rem]">
              <Check
                aria-hidden
                className={cn(
                  "mt-0.5 size-4 shrink-0",
                  highlighted ? "text-background" : "text-foreground",
                )}
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {highlighted ? (
          <Link
            to="/contact"
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-background px-6 py-3.5 text-[0.9375rem] font-medium text-ink transition-colors duration-300 hover:bg-background/85"
          >
            Start with {plan.name}
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        ) : (
          <CTALink
            to="/contact"
            variant="outline"
            arrow
            className="mt-8 w-full rounded-[4px] px-6 py-3.5"
          >
            Start with {plan.name}
          </CTALink>
        )}
      </div>
    </Reveal>
  );
}

function Pricing() {
  return (
    <>
      {/* Dark hero — monochrome grid texture, no orbs */}
      <Section className="relative isolate overflow-hidden bg-foreground py-24 text-background md:py-36">
        <div aria-hidden className="pointer-events-none absolute inset-0" />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />
        <Container className="relative z-10">
          <Reveal delay={60}>
            <div className="mx-auto max-w-3xl text-center">
              <Meta>Pricing</Meta>
              <TextReveal as="h1" delay={80} className="mt-6 text-[clamp(2.5rem,6vw,4.5rem)]">
                <span className="text-background/50">Clear scope,</span>{" "}
                <span className="text-foreground">clear price.</span>
              </TextReveal>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-background/65 md:text-xl">
                Pick a starting point. Every quote is fixed before we begin, and you can split
                payments across milestones.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <CTALink to="/contact" variant="brand" arrow>
                  Get a free quote
                </CTALink>
                <Meta>No obligation · replies in one day</Meta>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Plans — 12-column border border-border bg-background, the popular plan inverted */}
      <Section className="bg-background py-16 md:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <Meta>Packages</Meta>
                <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)]">Choose the shape of the work.</h2>
              </Reveal>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <Reveal delay={80}>
                <p className="text-[1.0625rem] leading-relaxed text-muted-foreground">
                  Three fixed starting points. Pick the closest one and we scope the rest around it.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="mt-14 grid gap-4 lg:grid-cols-12">
            {PRICING.map((plan, n) => (
              <PlanCard key={plan.slug} plan={plan} index={n} className={PLAN_PLACEMENT[n]} />
            ))}

            <Reveal delay={240} className="flex lg:col-span-5 lg:col-start-8 lg:row-start-2">
              <div className="flex w-full flex-col justify-between rounded-none border border-border bg-card p-7 md:p-8">
                <div>
                  <Meta>Included with every package</Meta>
                  <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-muted-foreground">
                    The parts that ship with any build, whatever the scope.
                  </p>
                </div>
                <ul className="mt-7">
                  {INCLUDED.map((item) => (
                    <li
                      key={item}
                      className="border-t border-border flex items-center gap-3 py-3 text-[0.9375rem] text-foreground/80"
                    >
                      <span aria-hidden className="size-1.5 shrink-0 bg-foreground" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Comparison — crisp ruled table */}
      <Section className="bg-surface py-16 md:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <Meta>Compare</Meta>
                <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)]">
                  What&rsquo;s included, side by side.
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <Reveal delay={80}>
                <p className="text-[1.0625rem] leading-relaxed text-muted-foreground">
                  Prices shown in USD. ZWG equivalents are quoted at the prevailing rate. Every
                  package is confirmed in writing before we start.
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal delay={120} className="mt-12">
            <div className="overflow-x-auto rounded-none border border-border bg-card">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <caption className="sr-only">
                  Feature comparison across the Launch, Grow and Scale packages
                </caption>
                <thead>
                  <tr className="border-b border-foreground/20">
                    <th
                      scope="col"
                      className="px-5 py-4 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground"
                    >
                      Feature
                    </th>
                    {PRICING.map((plan, i) => (
                      <th
                        key={plan.slug}
                        scope="col"
                        className={cn(
                          "px-5 py-4 font-display text-[1.0625rem] font-semibold tracking-[-0.02em]",
                          i === HIGHLIGHTED_INDEX
                            ? "bg-foreground text-background"
                            : "text-foreground",
                        )}
                      >
                        {plan.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row) => (
                    <tr key={row.label} className="border-b border-border last:border-b-0">
                      <th
                        scope="row"
                        className="px-5 py-4 text-[0.9375rem] font-medium text-foreground"
                      >
                        {row.label}
                      </th>
                      {row.values.map((value, i) => (
                        <td
                          key={`${row.label}-${i}`}
                          className={cn(
                            "px-5 py-4 text-[0.9375rem]",
                            value === "—"
                              ? "text-muted-foreground/70"
                              : i === HIGHLIGHTED_INDEX
                                ? "font-medium text-foreground"
                                : "text-foreground/70",
                          )}
                        >
                          {value}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <p className="mt-6 text-[0.8125rem] leading-relaxed text-muted-foreground">
            All packages include a recorded walkthrough and written documentation, and you can pay
            across milestones.
          </p>
        </Container>
      </Section>

      {/* Care plans — dark border border-border bg-background */}
      <Section className="relative overflow-hidden bg-foreground py-20 text-background md:py-28">
        <div aria-hidden className="pointer-events-none absolute inset-0" />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />
        <Container className="relative z-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <Meta>Care plans</Meta>
                <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)] text-background">
                  We stay on after launch.
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <Reveal delay={80}>
                <p className="text-[1.0625rem] leading-relaxed text-background/65">
                  Every project ships with a support window. Care plans are for teams who want
                  hosting, edits and a named contact handled month to month.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="mt-14 grid gap-4 lg:grid-cols-12">
            {CARE_PLANS.map((plan, n) => (
              <Reveal key={plan.name} delay={n * 80} className={cn("flex", CARE_PLACEMENT[n])}>
                <div className="border border-border bg-background w-full p-7 md:p-8">
                  <div className="flex w-full flex-1 flex-col">
                    <div className="flex items-baseline justify-between gap-3 border-b border-white/12 pb-5">
                      <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-background">
                        {plan.name}
                      </h3>
                      <span className="font-mono tabular-nums text-sm text-background/50">
                        {String(n + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-semibold tracking-[-0.035em] text-background">
                        {plan.price}
                      </span>
                      <span className="text-[0.8125rem] text-background/55">
                        {plan.cadence}
                      </span>
                    </div>

                    <p className="mt-4 text-[0.9375rem] leading-relaxed text-background/65">
                      {plan.blurb}
                    </p>

                    <ul className="mt-6 flex-1 space-y-3">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-[0.9375rem] text-background/80"
                        >
                          <Check
                            aria-hidden
                            className="mt-0.5 size-4 shrink-0 text-background"
                          />
                          <span>{feature}</span>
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

      {/* FAQ — 12-column editorial split */}
      <Section className="bg-surface py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <Meta>Questions</Meta>
                <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)]">Before you decide.</h2>
                <p className="mt-5 max-w-sm text-[1.0625rem] leading-relaxed text-muted-foreground">
                  The short answers to what teams ask us before a project starts.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Accordion type="single" collapsible className="border-t border-border">
                {FAQS.map(([q, a]) => (
                  <AccordionItem key={q} value={q} className="border-b border-border">
                    <AccordionTrigger className="gap-6 py-6 text-left font-display text-lg font-semibold leading-snug text-foreground transition-colors hover:text-foreground/70 hover:no-underline md:text-xl">
                      {q}
                    </AccordionTrigger>
                    <AccordionContent className="pb-7 text-[1.0625rem] leading-relaxed text-muted-foreground">
                      {a}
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


