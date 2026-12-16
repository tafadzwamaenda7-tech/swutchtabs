import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { getService, SERVICES, SITE, whatsappLink } from "@/lib/site";
import { STUDIO_ASSETS } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { CtaBand } from "@/components/site/Footer";
import { ArrowLink, CTALink, Meta, Reveal, Stagger } from "@/components/site/editorial";
import { Container, PageHeader, Section } from "@/components/site/page";
import { cn } from "@/lib/utils";

const SERVICE_IMAGES: Record<string, string> = {
  websites: STUDIO_ASSETS.studio,
  "mobile-apps": STUDIO_ASSETS.payments,
  "brand-design": STUDIO_ASSETS.architecture,
  seo: STUDIO_ASSETS.editorial1,
  training: STUDIO_ASSETS.editorial3,
  "ai-integration": STUDIO_ASSETS.systems,
  operations: STUDIO_ASSETS.architecture,
  "business-systems": STUDIO_ASSETS.systems,
};

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    if (!s) {
      return pageHead({
        title: "Service not found — Swutch Tab",
        description: "The requested service could not be found.",
        path: "/services",
        noindex: true,
      });
    }
    return pageHead({
      title: `${s.title} — Swutch Tab`,
      description: s.short,
      path: `/services/${s.slug}`,
      image: SERVICE_IMAGES[s.slug] ?? STUDIO_ASSETS.systems,
    });
  },
  notFoundComponent: () => (
    <Section className="bg-background">
      <Container width="narrow" className="py-24 md:py-36">
        <div className="rounded-3xl border border-black/[0.06] bg-white p-10 text-center shadow-apple">
          <span className="pill-eyebrow">404</span>
          <h1 className="mt-5 font-display text-[clamp(2.2rem,5vw,3.5rem)] leading-[1.04] tracking-[-0.03em] text-[#1D1D1F]">
            Service not found
          </h1>
          <p className="mt-4 text-lg text-[#6E6E73]">That service doesn&apos;t exist, or has been renamed.</p>
          <div className="mt-9 flex justify-center gap-3">
            <CTALink to="/services" variant="brand" arrow>
              See all services
            </CTALink>
            <CTALink to="/contact" variant="outline">
              Contact us
            </CTALink>
          </div>
        </div>
      </Container>
    </Section>
  ),
  component: ServicePage,
});

function ServicePage() {
  const { service: s } = Route.useLoaderData();
  const others = SERVICES.filter((o) => o.slug !== s.slug);
  const coverImage = SERVICE_IMAGES[s.slug] ?? STUDIO_ASSETS.systems;
  const [activeTab, setActiveTab] = useState<"deliverables" | "outcomes">("deliverables");

  return (
    <>
      <PageHeader
        variant="article"
        eyebrow={s.group === "build" ? "Build & Train" : "Run & Support"}
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: s.title },
        ]}
        title={s.title}
        lede={s.intro}
        backgroundImage={coverImage}
        actions={
          <>
            <CTALink to="/contact" search={{ service: s.slug }} variant="hero" arrow>
              Get a project plan
            </CTALink>
            <CTALink to="/engagement" variant="glass" arrow>
              How we work
            </CTALink>
          </>
        }
        meta={
          <>
            <span>Replies within one business day</span>
            <span>Senior-led delivery from Harare</span>
          </>
        }
      />

      <Section className="py-12 md:py-16">
        <Container>
          <Reveal className="overflow-hidden rounded-[28px] border border-black/[0.06] bg-white p-4 shadow-apple md:rounded-[32px] md:p-6">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="overflow-hidden rounded-2xl bg-[#EBEBF0] lg:col-span-7">
                <img
                  src={coverImage}
                  alt={s.title}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="p-2 lg:col-span-5 lg:p-6">
                <div className="inline-flex rounded-full bg-[#F5F5F7] p-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab("deliverables")}
                    className={cn(
                      "rounded-full px-4 py-1.5 text-xs font-semibold transition-all",
                      activeTab === "deliverables"
                        ? "bg-white text-[#1D1D1F] shadow-xs"
                        : "text-[#6E6E73] hover:text-[#1D1D1F]",
                    )}
                  >
                    Capabilities
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("outcomes")}
                    className={cn(
                      "rounded-full px-4 py-1.5 text-xs font-semibold transition-all",
                      activeTab === "outcomes"
                        ? "bg-white text-[#1D1D1F] shadow-xs"
                        : "text-[#6E6E73] hover:text-[#1D1D1F]",
                    )}
                  >
                    Outcomes
                  </button>
                </div>

                <h2 className="mt-6 font-display text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.025em] text-[#1D1D1F]">
                  {activeTab === "deliverables" ? "Built around your workflow" : "Measured by practical impact"}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#6E6E73]">{s.short}</p>

                <ul className="mt-6 space-y-3">
                  {(activeTab === "deliverables" ? s.items : s.outcomes).map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 rounded-xl bg-[#F5F5F7] px-4 py-3 text-sm font-medium text-[#1D1D1F]"
                    >
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#0071E3]/12 text-[#0071E3]">
                        <Check className="size-3.5" aria-hidden />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section className="py-12 md:py-20">
        <Container>
          <Reveal>
            <span className="pill-eyebrow">Scope</span>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Reveal className="rounded-3xl border border-black/[0.06] bg-white p-8 shadow-apple md:p-10">
              <Meta>Deliverables</Meta>
              <h2 className="mt-4 font-display text-[1.85rem] font-semibold leading-[1.1] tracking-[-0.025em] text-[#1D1D1F]">
                What&apos;s included
              </h2>
              <ul className="mt-7 space-y-3">
                {s.items.map((i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 rounded-xl border border-black/[0.05] bg-[#F5F5F7]/70 px-4 py-3.5"
                  >
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-[#0071E3]" />
                    <span className="text-[15px] leading-relaxed text-[#1D1D1F]">{i}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={100} className="rounded-3xl border border-white/10 bg-[#0B0D12] p-8 text-white shadow-apple md:p-10">
              <Meta className="text-white/65">Outcomes</Meta>
              <h2 className="mt-4 font-display text-[1.85rem] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
                What you get
              </h2>
              <ul className="mt-7 space-y-3">
                {s.outcomes.map((o) => (
                  <li
                    key={o}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3.5"
                  >
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-[#2997FF]" />
                    <span className="text-[15px] leading-relaxed text-white/88">{o}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="py-12 md:py-20">
        <Container>
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="pill-eyebrow">More services</span>
              <h2 className="mt-4 font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#1D1D1F]">
                Other services
              </h2>
            </div>
            <ArrowLink to="/services">View all services</ArrowLink>
          </Reveal>

          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                to="/services/$slug"
                params={{ slug: o.slug }}
                className="card-hover group flex items-start justify-between gap-6 rounded-2xl border border-black/[0.06] bg-white p-6 shadow-apple"
              >
                <div className="min-w-0">
                  <span className="block font-display text-[1.25rem] font-semibold leading-[1.15] tracking-[-0.02em] text-[#1D1D1F]">
                    {o.title}
                  </span>
                  <span className="mt-2 block text-[14px] leading-relaxed text-[#6E6E73]">
                    {o.short}
                  </span>
                </div>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] transition-colors group-hover:bg-[#0071E3] group-hover:text-white">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </Link>
            ))}
          </Stagger>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
