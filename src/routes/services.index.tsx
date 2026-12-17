import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/lib/site";
import { STUDIO_ASSETS } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { CtaBand } from "@/components/site/Footer";
import { CTALink, Reveal, Stagger } from "@/components/site/editorial";
import { Container, PageHeader, Section } from "@/components/site/page";

export const Route = createFileRoute("/services/")({
  head: () =>
    pageHead({
      title: "Services - Swutch Tab",
      description: "Websites, apps, design, SEO, training, AI, hosting, IT support and business systems.",
      path: "/services",
      image: STUDIO_ASSETS.systems,
    }),
  component: Services,
});

const GROUPS = [
  {
    key: "build" as const,
    label: "Build & Train",
    copy: "Custom websites, mobile apps, AI assistants, and business software - built clearly, then backed by practical training your team can actually use.",
  },
  {
    key: "run" as const,
    label: "Run & Support",
    copy: "Hosting, domain and business email setup, website care, IT support, and managed systems - the reliable foundation that keeps your business running.",
  },
];

function Services() {
  return (
    <>
      <PageHeader
        variant="editorial"
        title="One team. Every service."
        lede="Build cleanly. Run reliably. Senior-led delivery across Zimbabwe."
        backgroundImage={STUDIO_ASSETS.systems}
        layout="split"
        mediaVideo="/services-hero.mp4"
        mediaPoster={STUDIO_ASSETS.systems}
        mediaClassName="object-cover object-center"
        actions={
          <>
            <CTALink to="/contact" variant="hero" arrow>
              Start a project
            </CTALink>
            <CTALink to="/engagement" variant="glass" arrow>
              How it works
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
                  <span className="pill-eyebrow">0{gi + 1} / Practice</span>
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

      <Section className="py-12 md:py-20">
        <Container>
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="pill-eyebrow">Launch foundations</span>
              <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#1D1D1F]">
                The details that make it dependable.
              </h2>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#6E6E73]">
                Good work needs solid foundations: the practical setup that keeps it secure, reachable, and easy to manage.
              </p>
            </div>
          </Reveal>

          <Stagger className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              ["Domain & DNS", "Proper domain connection and DNS records so your website and email point to the right place."],
              ["SSL & deployment", "Secure HTTPS setup, launch checks, and a clean go-live process."],
              ["Business email", "Professional addresses on your domain, configured for day-to-day business use."],
              ["Care & handover", "Backups, walkthroughs, access clarity, and support when you need it."],
            ].map(([title, text], i) => (
              <Reveal key={title} className="rounded-2xl border border-black/[0.06] bg-white p-6 shadow-apple">
                <span className="inline-flex rounded-full bg-[#F5F5F7] px-2.5 py-1 font-mono text-[11px] font-medium text-[#6E6E73]">0{i + 1}</span>
                <h3 className="mt-5 font-display text-[1.25rem] font-semibold tracking-[-0.02em] text-[#1D1D1F]">{title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#6E6E73]">{text}</p>
              </Reveal>
            ))}
          </Stagger>

          <Reveal delay={80} className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-black/[0.06] bg-[#F5F5F7]/70 px-5 py-4">
            <CheckCircle2 className="size-4 text-[#0071E3]" aria-hidden />
            <p className="text-[14px] text-[#6E6E73]">
              Not sure which service fits?{" "}
              <Link to="/contact" search={{ service: "Not sure yet" }} className="font-medium text-[#0071E3] hover:text-[#005BB5]">
                Share the goal
              </Link>{" "}
              for a clear recommendation.
            </p>
          </Reveal>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
