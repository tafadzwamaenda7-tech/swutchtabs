import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { CASES } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { CtaBand } from "@/components/site/Footer";
import { CTALink, Reveal, Stagger } from "@/components/site/editorial";
import { Container, PageHeader, Section } from "@/components/site/page";
import { SITE, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/work/")({
  head: () =>
    pageHead({
      title: "Work — Swutch Tab",
      description: "Selected websites and digital products we've built for businesses in Zimbabwe and beyond.",
      path: "/work",
    }),
  component: Work,
});

function Work() {
  return (
    <>
      <PageHeader
        eyebrow="Selected work"
        title="Projects built for real businesses."
        lede="A selection of websites and digital products designed to look credible, load fast, and turn visitors into enquiries."
        crumbs={[{ label: "Home", to: "/" }, { label: "Work" }]}
        actions={
          <>
            <CTALink to="/contact" variant="hero" arrow>Start a project</CTALink>
            <a href={whatsappLink(`Hi ${SITE.name}, I saw your work and I'd like to discuss a project.`)} target="_blank" rel="noreferrer" className="btn-glass">
              Chat on WhatsApp
            </a>
          </>
        }
        meta={<><span>{CASES.length} selected projects</span><span>Built in Harare, used everywhere</span></>}
      />

      <Section className="py-16 md:py-24">
        <Container>
          <Stagger className="grid gap-8 md:grid-cols-2">
            {CASES.map((item) => (
              <article key={item.slug} className="group card-hover rounded-3xl border border-black/[0.06] bg-white p-4 shadow-apple md:p-5">
                <Link to="/work/$slug" params={{ slug: item.slug }} className="block overflow-hidden rounded-2xl bg-[#EBEBF0]">
                  <img
                    src={item.cover}
                    alt={`${item.client} website preview`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="px-2 pb-2 pt-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.18em] text-[#6E6E73] uppercase">
                        {item.category} · {item.year}
                      </p>
                      <h2 className="mt-3 font-display text-[2rem] font-semibold leading-none tracking-[-0.03em] text-[#1D1D1F] md:text-[2.2rem]">
                        {item.client}
                      </h2>
                      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#6E6E73]">{item.summary}</p>
                    </div>
                    <Link to="/work/$slug" params={{ slug: item.slug }} className="mt-1 grid size-10 shrink-0 place-items-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] transition-colors group-hover:bg-[#1D1D1F] group-hover:text-white" aria-label={`View ${item.client} project`}>
                      <ArrowUpRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-black/[0.06] pt-4">
                    <Link to="/work/$slug" params={{ slug: item.slug }} className="text-sm font-medium text-[#0071E3] hover:text-[#005BB5]">
                      View project details
                    </Link>
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6E6E73] transition-colors hover:text-[#1D1D1F]">
                        Visit live site <ExternalLink className="size-3.5" aria-hidden />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </Stagger>

          <Reveal className="mt-14 rounded-3xl border border-black/[0.06] bg-[#F5F5F7] p-8 md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <span className="pill-eyebrow">Your project next</span>
                <h2 className="mt-4 font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F]">
                  Want something like this for your business?
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#6E6E73]">
                  Tell us what you’re building. We’ll recommend the right approach and a clear next step — no pressure.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <CTALink to="/contact" variant="brand" arrow>Start a project</CTALink>
                <a href={whatsappLink(`Hi ${SITE.name}, I'd like to discuss a website/project.`)} target="_blank" rel="noreferrer" className="btn-outline">Chat on WhatsApp</a>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
