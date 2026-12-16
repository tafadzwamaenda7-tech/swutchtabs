import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { getCase, getCaseIndex, CASES } from "@/lib/content";
import { getService, SITE, whatsappLink } from "@/lib/site";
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
        title: "Case study not found - Swutch Tab",
        description: "The requested case study could not be found.",
        path: "/work",
        noindex: true,
      });
    }
    return pageHead({
      title: `${study.client} - Case study - Swutch Tab`,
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

function hasText(values: string[]) {
  return values.some((v) => v && v.trim().length > 0);
}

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
    ["Services", services.map((s) => s.title).join(", ") || study.category],
  ];
  const features = study.solution.features.filter((f) => f && f.trim());
  const paragraphs = study.solution.paragraphs.filter((p) => p && p.trim());
  const challenge = study.challenge.filter((p) => p && p.trim());
  const approach = study.approach.filter((p) => p && p.trim());
  const results = study.results.filter((r) => (r.value && r.value.trim()) || (r.label && r.label.trim()));
  const hasTestimonial = Boolean(study.testimonial.quote && study.testimonial.quote.trim());
  const orphan = features.length % 2 === 1 ? features.length - 1 : -1;
  const hasStory = hasText(challenge) || hasText(approach) || paragraphs.length > 0 || features.length > 0;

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
              <div className="mt-6 flex flex-wrap gap-3">
                {study.url ? (
                  <a href={study.url} target="_blank" rel="noopener noreferrer" className="btn-solid">
                    Visit live site <ExternalLink className="size-4" aria-hidden />
                  </a>
                ) : null}
                <a
                  href={whatsappLink(`Hi ${SITE.name}, I saw the ${study.client} project and I'd like to discuss something similar.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  Build something similar <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </div>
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
              className="aspect-[16/9] w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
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
                <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">Project scope</p>
                <ul className="mt-5 space-y-3 border-t border-border pt-5">
                  {(services.length ? services : [{ slug: "websites", title: study.category } as any]).map((service: any) => (
                    <li key={service.slug ?? service.title}>
                      {service.slug ? (
                        <Link
                          to="/services/$slug"
                          params={{ slug: service.slug }}
                          className="text-[15px] font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                        >
                          {service.title}
                        </Link>
                      ) : (
                        <span className="text-[15px] font-medium text-foreground">{service.title}</span>
                      )}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 border-t border-border pt-5">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">Delivered</p>
                  <p className="mt-3 text-[15px] text-muted-foreground">
                    {study.client} · {study.industry} · {study.year}
                  </p>
                </div>
                {study.url ? (
                  <div className="mt-8 border-t border-border pt-5">
                    <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">Live project</p>
                    <a href={study.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-[15px] font-medium text-[#0071E3] hover:underline">
                      Visit website <ExternalLink className="size-4" aria-hidden />
                    </a>
                  </div>
                ) : null}
              </div>
            </Reveal>

            <div className="lg:col-span-9 xl:col-span-8">
              <div className="max-w-[68ch]">
                {hasStory ? (
                  <>
                    {challenge.length > 0 && (
                      <div>
                        <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">The challenge</p>
                        <div className="mt-5 space-y-5">
                          {challenge.map((paragraph) => (
                            <p key={paragraph} className="text-lg leading-[1.7] text-muted-foreground">{paragraph}</p>
                          ))}
                        </div>
                      </div>
                    )}

                    {approach.length > 0 && (
                      <div className={challenge.length > 0 ? "mt-16" : ""}>
                        <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">Our approach</p>
                        <ul className="mt-5 border-t border-border">
                          {approach.map((step, n) => (
                            <li key={step} className="flex items-baseline gap-5 border-b border-border py-5 last:border-b-0">
                              <span className="shrink-0 font-mono text-[11px] tracking-[0.14em] text-muted-foreground">{String(n + 1).padStart(2, "0")}</span>
                              <span className="text-[1.0625rem] leading-relaxed text-foreground">{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {(paragraphs.length > 0 || features.length > 0) && (
                      <div className={challenge.length > 0 || approach.length > 0 ? "mt-16" : ""}>
                        <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">The solution</p>
                        <div className="mt-5 space-y-5">
                          {paragraphs.map((paragraph) => (
                            <p key={paragraph} className="text-lg leading-[1.7] text-muted-foreground">{paragraph}</p>
                          ))}
                        </div>
                        {features.length > 0 && (
                          <ul className="mt-8 grid gap-px overflow-hidden rounded-none border border-border bg-border sm:grid-cols-2">
                            {features.map((feature, n) => (
                              <li key={feature} className={cn("flex items-start gap-3 bg-background p-5 text-[0.9375rem] text-foreground", n === orphan && "sm:col-span-2")}>
                                <Check className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="rounded-3xl border border-black/[0.06] bg-[#F5F5F7] p-8 md:p-10">
                    <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">Project snapshot</p>
                    <h2 className="mt-4 font-display text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-[#1D1D1F]">
                      A clean digital presence built for real customers.
                    </h2>
                    <p className="mt-4 text-[1.0625rem] leading-[1.75] text-[#6E6E73]">
                      {study.client} needed a professional online presence that felt credible, loaded fast, and made it easy for customers to understand the business and take action. We delivered a focused {study.category.toLowerCase()} with clear messaging, mobile-first layout, and a structure ready to grow.
                    </p>
                    <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                      {[
                        "Mobile-first, fast-loading layout",
                        "Clear service and brand presentation",
                        "Simple path to enquiry/contact",
                        "Built to be easy to extend over time",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-3 rounded-xl bg-white px-4 py-3 text-[14px] text-[#1D1D1F] shadow-apple">
                          <Check className="mt-0.5 size-4 shrink-0 text-[#0071E3]" aria-hidden />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-wrap gap-3">
                      {study.url ? (
                        <a href={study.url} target="_blank" rel="noopener noreferrer" className="btn-solid">
                          Visit live site <ExternalLink className="size-4" aria-hidden />
                        </a>
                      ) : null}
                      <a href={whatsappLink(`Hi ${SITE.name}, I'd like a project similar to ${study.client}.`)} target="_blank" rel="noreferrer" className="btn-outline">
                        Discuss a similar project <ArrowUpRight className="size-4" aria-hidden />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {hasTestimonial ? (
        <Section className="bg-surface py-20 md:py-28">
          <Container>
            <figure className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <Meta className="text-foreground">Client testimonial</Meta>
                <span className="mt-6 block font-display text-[clamp(3rem,6vw,5rem)] leading-none text-muted-foreground/40" aria-hidden>&ldquo;</span>
              </div>
              <blockquote className="lg:col-span-9">
                <p className="text-[clamp(1.5rem,2.8vw,2.25rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-foreground">
                  &ldquo;{study.testimonial.quote}&rdquo;
                </p>
              </blockquote>
              <figcaption className="border-t border-border flex flex-wrap items-baseline gap-x-4 gap-y-1 pt-5 lg:col-span-9 lg:col-start-4">
                <span className="text-[0.9375rem] font-medium text-foreground">{study.testimonial.name}</span>
                <span className="text-[0.8125rem] text-muted-foreground">{study.testimonial.role}</span>
              </figcaption>
            </figure>
          </Container>
        </Section>
      ) : null}

      {results.length > 0 ? (
        <Section className="bg-foreground py-20 text-background md:py-28">
          <Container>
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Meta>Results</Meta>
                <h2 className="mt-5 text-[clamp(1.75rem,3vw,2.5rem)] text-background">What changed.</h2>
              </div>
              <div className="lg:col-span-8">
                <div className="grid gap-px overflow-hidden rounded-none border border-white/15 bg-background/15 sm:grid-cols-3">
                  {results.map((metric, n) => (
                    <Reveal key={metric.label || String(n)} delay={n * 80} className="bg-foreground p-7">
                      <div className="font-mono tabular-nums text-[clamp(2.5rem,5vw,4rem)] text-background">{metric.value}</div>
                      <div className="mt-3 text-[0.9375rem] text-background/60">{metric.label}</div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </Section>
      ) : null}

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
                <img src={next.cover} alt="" loading="lazy" className="size-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]" />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-12 lg:col-span-7">
                <div className="flex items-center justify-between gap-4">
                  <Meta className="text-foreground">Next project</Meta>
                  <span className="font-mono tabular-nums text-[0.8125rem] text-muted-foreground" aria-hidden>{String(nextPosition).padStart(2, "0")}</span>
                </div>
                <h2 className="mt-6 text-[clamp(1.75rem,3.2vw,2.75rem)] text-foreground">{next.client}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{next.summary}</p>
                <span className="mt-7 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-foreground">
                  View project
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
