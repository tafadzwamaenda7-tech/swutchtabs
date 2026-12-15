import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/site";
import { STUDIO_ASSETS } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { CtaBand } from "@/components/site/Footer";
import { CTALink, Reveal, Stagger } from "@/components/site/editorial";
import { Container, PageHeader, Section } from "@/components/site/page";

export const Route = createFileRoute("/services/")({
  head: () =>
    pageHead({
      title: "Services — Swutch Tab",
      description: "Websites, apps, design, SEO, training, AI, IT support and business systems.",
      path: "/services",
      image: STUDIO_ASSETS.systems,
    }),
  component: Services,
});

const GROUPS = [
  {
    key: "build" as const,
    label: "Build & Train",
    copy: "Custom websites, mobile apps, AI systems, and business software — combined with practical digital skills training for your team.",
  },
  {
    key: "run" as const,
    label: "Run & Support",
    copy: "Virtual assistants, IT helpdesk, managed operations, and ongoing technical support to keep your business running smoothly.",
  },
];

function Services() {
  return (
    <>
      <PageHeader
        variant="editorial"
        eyebrow="Services"
        title="Everything we offer."
        lede="Two sides of the same coin: build the product cleanly, then keep it running. Senior-led delivery from Harare for businesses across Zimbabwe."
        crumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}
        backgroundImage={STUDIO_ASSETS.systems}
        actions={
          <>
            <CTALink to="/contact" variant="hero" arrow>
              Request a Quote
            </CTALink>
            <CTALink to="/engagement" variant="glass" arrow>
              How we work
            </CTALink>
          </>
        }
      />

      {GROUPS.map((group, gi) => {
        const list = SERVICES.filter((s) => s.group === group.key);
        return (
          <Section key={group.key} className="py-16 md:py-24">
            <Container>
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                <Reveal className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
                  <span className="pill-eyebrow">0{gi + 1} · Practice</span>
                  <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#1D1D1F]">
                    {group.label}
                  </h2>
                  <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#6E6E73]">
                    {group.copy}
                  </p>
                </Reveal>
                <div className="lg:col-span-8">
                  <Stagger className="grid gap-5 sm:grid-cols-2">
                    {list.map((s) => (
                      <Link
                        key={s.slug}
                        to="/services/$slug"
                        params={{ slug: s.slug }}
                        className="card-hover group flex min-h-[230px] flex-col rounded-3xl border border-black/[0.06] bg-white p-7 shadow-apple"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="font-display text-[1.45rem] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1D1D1F]">
                            {s.title}
                          </h3>
                          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] transition-colors group-hover:bg-[#0071E3] group-hover:text-white">
                            <ArrowUpRight className="size-4" aria-hidden />
                          </span>
                        </div>
                        <p className="mt-3.5 text-[14px] leading-relaxed text-[#6E6E73]">{s.short}</p>
                        <div className="mt-auto flex flex-wrap gap-2 pt-6">
                          {s.items.slice(0, 3).map((item) => (
                            <span
                              key={item}
                              className="rounded-full bg-[#F5F5F7] px-3 py-1 text-[11px] font-medium text-[#6E6E73]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </Link>
                    ))}
                  </Stagger>
                </div>
              </div>
            </Container>
          </Section>
        );
      })}

      <CtaBand />
    </>
  );
}
