import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { getCase, getCaseIndex, CASES } from "@/lib/content";
import { getService } from "@/lib/site";
import { pageHead, breadcrumbJsonLd } from "@/lib/seo";
import { CtaBand } from "@/components/site/Footer";
import { ArrowLink, Meta, Reveal } from "@/components/site/editorial";
import { Breadcrumbs, Container, JsonLd, Section } from "@/components/site/page";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const study = getCase(params.slug);
    if (!study) throw notFound();
    return { study };
  },
  head: ({ loaderData }) => {
    const study = loaderData?.study;
    if (!study) {
      return pageHead({
        title: "Case study not found — Swutch Tab",
        description: "The requested case study could not be found.",
        path: "/work",
        noindex: true,
      });
    }
    return pageHead({
      title: `${study.client} — Case study — Swutch Tab`,
      description: study.summary,
      path: `/work/${study.slug}`,
      image: study.cover,
      type: "article",
    });
  },
  notFoundComponent: () => (
    <Container className="py-32 text-center">
      <Meta>404</Meta>
      <h1 className="mt-5 font-display text-[clamp(2.5rem,6vw,4.5rem)] tracking-[-0.04em]">Case study not found</h1>
      <div className="mt-9 flex justify-center">
        <ArrowLink to="/work">See all work</ArrowLink>
      </div>
    </Container>
  ),
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const { study } = Route.useLoaderData();
  const index = getCaseIndex(study.slug);
  const next = CASES[(index + 1) % CASES.length] ?? CASES[0];
  const services = study.services
    .map((slug) => getService(slug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));
  const nextPosition = CASES.findIndex((item) => item.slug === next?.slug) + 1;
  const metaCells: Array<[string, string]> = [
    ["Client", study.client],
    ["Industry", study.industry],
    ["Year", study.year],
    ["Services", `${services.length} areas`],
  ];
  const features = study.solution.features;
  const orphan = features.length % 2 === 1 ? features.length - 1 : -1;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { label: "Home", path: "/" },
          { label: "Work", path: "/work" },
          { label: study.client, path: `/work/${study.slug}` },
        ])}
      />

      <Section className="bg-background pb-10 pt-14 md:pt-20 border-b border-border">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Work", to: "/work" },
              { label: study.client },
            ]}
            className="mb-10"
          />
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
                  {study.category} · {study.year}
                </p>
              </Reveal>
              <Reveal delay={60}>
                <h1 className="mt-5 font-display text-[clamp(2.4rem,5.5vw,4.8rem)] leading-[0.92] tracking-[-0.04em]">{study.title}</h1>
              </Reveal>
            </div>
            <Reveal delay={120} className="lg:col-span-4">
              <p className="text-[1.0625rem] leading-relaxed text-muted-foreground">{study.summary}</p>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="bg-background">
        <Container className="pb-12 md:pb-16 pt-10 md:pt-12">
          <Reveal variant="scale" className="overflow-hidden border border-border bg-surface">
            <img
              src={study.cover}
              alt={`${study.client} project visual`}
              className="aspect-[16/9] w-full object-cover grayscale transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
            />
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-background">
        <Container>
          <Reveal
            as="dl"
            className="grid grid-cols-2 gap-px overflow-hidden border border-border bg-border md:grid-cols-4"
          >
            {metaCells.map(([label, value]) => (
              <div key={label} className="bg-background p-6">
                <dt>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">{label}</span>
                </dt>
                <dd className="mt-2 text-[1rem] font-medium text-foreground">{value}</dd>
              </div>
            ))}
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-background py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal as="aside" variant="left" className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">Scope of work</p>
                <ul className="mt-5 space-y-3 border-t border-border pt-5">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        to="/services/$slug"
                        params={{ slug: service.slug }}
                        className="text-[15px] font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 border-t border-border pt-5">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">Delivered</p>
                  <p className="mt-3 text-[15px] text-muted-foreground">
                    {study.client} · {study.industry} · {study.year}
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-9 xl:col-span-8">
              <div className="max-w-[68ch]">
                <div className="mt-5 space-y-5">
                  {study.challenge.map((paragraph) => (
                    <p key={paragraph} className="text-lg leading-[1.7] text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <ul className="mt-16 border-t border-border">
                  {study.approach.map((step, n) => (
                    <li
                      key={step}
                      className="flex items-baseline gap-5 border-b border-border py-5 last:border-b-0"
                    >
                      <span className="shrink-0 font-mono text-[11px] tracking-[0.14em] text-muted-foreground">
                        {String(n + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[1.0625rem] leading-relaxed text-foreground">
                        {step}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-16 space-y-5">
                  {study.solution.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-lg leading-[1.7] text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <ul className="mt-8 grid gap-px overflow-hidden rounded-none border border-border bg-border sm:grid-cols-2">
                  {features.map((feature, n) => (
                    <li
                      key={feature}
                      className={cn(
                        "flex items-start gap-3 bg-background p-5 text-[0.9375rem] text-foreground",
                        n === orphan && "sm:col-span-2",
                      )}
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-surface py-20 md:py-28">
        <Container>
          <figure className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <Meta className="text-foreground">Client testimonial</Meta>
              <span
                className="mt-6 block font-display text-[clamp(3rem,6vw,5rem)] leading-none text-muted-foreground/40"
                aria-hidden
              >
                &ldquo;
              </span>
            </div>
            <blockquote className="lg:col-span-9">
              <p className="text-[clamp(1.5rem,2.8vw,2.25rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-foreground">
                &ldquo;{study.testimonial.quote}&rdquo;
              </p>
            </blockquote>
            <figcaption className="border-t border-border flex flex-wrap items-baseline gap-x-4 gap-y-1 pt-5 lg:col-span-9 lg:col-start-4">
              <span className="text-[0.9375rem] font-medium text-foreground">
                {study.testimonial.name}
              </span>
              <span className="text-[0.8125rem] text-muted-foreground">
                {study.testimonial.role}
              </span>
            </figcaption>
          </figure>
        </Container>
      </Section>

      <Section className="bg-foreground py-20 text-background md:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Meta>Results</Meta>
              <h2 className="mt-5 text-[clamp(1.75rem,3vw,2.5rem)] text-background">
                What changed.
              </h2>
            </div>
            <div className="lg:col-span-8">
              <div className="grid gap-px overflow-hidden rounded-none border border-white/15 bg-background/15 sm:grid-cols-3">
                {study.results.map((metric, n) => (
                  <Reveal key={metric.label} delay={n * 80} className="bg-foreground p-7">
                    <div className="font-mono tabular-nums text-[clamp(2.5rem,5vw,4rem)] text-background">
                      {metric.value}
                    </div>
                    <div className="mt-3 text-[0.9375rem] text-background/60">
                      {metric.label}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {next ? (
        <Section className="bg-background py-16 md:py-20">
          <Container>
            <Link
              to="/work/$slug"
              params={{ slug: next.slug }}
              className="group border border-border bg-background grid rounded-none transition-colors hover:border-foreground/20 lg:grid-cols-12"
              aria-label={`Next case study: ${next.client}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-foreground lg:col-span-5 lg:aspect-auto lg:min-h-[380px]">
                <img
                  src={next.cover}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover grayscale transition-transform duration-[1200ms] group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-12 lg:col-span-7">
                <div className="flex items-center justify-between gap-4">
                  <Meta className="text-foreground">Next case study</Meta>
                  <span className="font-mono tabular-nums text-[0.8125rem] text-muted-foreground" aria-hidden>
                    {String(nextPosition).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="mt-6 text-[clamp(1.75rem,3.2vw,2.75rem)] text-foreground">
                  {next.client}
                </h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{next.summary}</p>
                <span className="mt-7 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-foreground">
                  View case study
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          </Container>
        </Section>
      ) : null}

      <CtaBand />
    </>
  );
}


