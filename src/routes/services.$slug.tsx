import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Check, CheckCircle2 } from "lucide-react";
import { getService, SERVICES } from "@/lib/site";
import { STUDIO_ASSETS } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { CtaBand } from "@/components/site/Footer";
import { ArrowLink, CTALink, Meta, Reveal, Stagger } from "@/components/site/editorial";
import { Container, PageHeader, Section } from "@/components/site/page";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const SERVICE_IMAGES: Record<string, string> = {
  websites: STUDIO_ASSETS.studio,
  "mobile-apps": STUDIO_ASSETS.payments,
  "brand-design": STUDIO_ASSETS.architecture,
  seo: STUDIO_ASSETS.editorial1,
  training: STUDIO_ASSETS.editorial3,
  "ai-integration": STUDIO_ASSETS.systems,
  "hosting-email": STUDIO_ASSETS.architecture,
  operations: STUDIO_ASSETS.architecture,
  "business-systems": STUDIO_ASSETS.systems,
};

const SERVICE_FIT: Record<string, string[]> = {
  websites: ["Businesses launching or redesigning a website", "Companies needing enquiries, bookings, or online payments", "Teams that need a fast, mobile-friendly web presence"],
  "mobile-apps": ["Organisations with field or on-the-go teams", "Businesses replacing manual paper/WhatsApp workflows", "Products that need Android/iOS access"],
  "brand-design": ["New businesses that need a credible identity", "Teams with inconsistent visuals across channels", "Products needing a clean UI/UX direction"],
  seo: ["Businesses that want more local search visibility", "Teams running ads but lacking tracking clarity", "Brands that need consistent content and reporting"],
  training: ["Teams adopting new digital tools or AI", "Schools and youth coding programmes", "Businesses upskilling staff on practical computer skills"],
  "ai-integration": ["Businesses missing after-hours enquiries", "Teams answering the same questions repeatedly", "Service businesses that need faster quote intake"],
  "hosting-email": ["Businesses moving off personal email addresses", "New websites that need domain, hosting and SSL setup", "Teams with unreliable hosting, DNS or email issues"],
  operations: ["Businesses without an in-house IT person", "Teams needing ongoing website care and support", "Organisations that want one reliable technical contact"],
  "business-systems": ["Schools, SACCOs, retail and transport operations", "Teams outgrowing spreadsheets and paper", "Businesses needing dashboards, records and approvals"],
};

const SERVICE_FAQS: Record<string, [string, string][]> = {
  websites: [
    ["Can you redesign an existing website?", "Yes. An existing site can be improved or rebuilt properly, depending on its condition and the goal."],
    ["Will I own the website and content?", "Yes. Domain, hosting, files, and content should stay in your control, with clear access from day one."],
    ["Can you connect WhatsApp, forms and payments?", "Yes. WhatsApp, contact forms, booking flows, and local payment options can be connected where they fit."],
  ],
  "mobile-apps": [
    ["Do you build for Android and iOS?", "Yes. Cross-platform apps are built when it makes sense, so one codebase can reach more users."],
    ["Can the app work with poor internet?", "Where the use case needs it, the app can be designed for low-data and offline-friendly behaviour."],
    ["Can it connect to an existing system?", "Yes. Apps can connect to websites, dashboards, payment providers, and internal systems where access is available."],
  ],
  "brand-design": [
    ["What is included at handover?", "You receive practical brand assets you can actually use - logo files, colour/type guidance and templates where included."],
    ["Can this work with an existing logo?", "Yes. An existing identity can be refined or rebuilt into a cleaner system."],
    ["Do you also design the website/UI?", "Yes. Brand and UI/UX can be handled together so the final product feels consistent."],
  ],
  seo: [
    ["How soon will SEO show results?", "SEO is gradual. The focus is solid technical fixes, local visibility, and content that keeps bringing leads over time."],
    ["Do you also handle social media and ads?", "Yes, where needed. The key is tracking enquiries and leads, not just likes or impressions."],
    ["Will reports be easy to understand?", "Yes. Reporting stays plain-language: what was done, what changed, and what to do next."],
  ],
  training: [
    ["Is this suitable for beginners?", "Yes. Sessions are tailored to the group, from computer basics to practical digital tools."],
    ["Can training happen at an office?", "Yes. Training can run on-site or online, depending on the team and location."],
    ["Do participants get certificates?", "Yes. Certificates of completion are available where appropriate."],
  ],
  "ai-integration": [
    ["Will the AI work on WhatsApp?", "Yes. WhatsApp-first assistants are a strong fit for Zimbabwean businesses and can connect to an existing process."],
    ["What happens when the AI can't answer?", "It hands over to a person. Escalation is designed clearly so customers are never trapped in a bot loop."],
    ["Is a big AI project required to start?", "No. The best start is one useful workflow: after-hours enquiries, lead qualification, or booking questions."],
  ],
  "hosting-email": [
    ["Can business email run on the domain?", "Yes. Professional mailboxes like info@ and names@ can be set up on your domain."],
    ["Can an existing host be migrated?", "Yes. Migrations are planned carefully to reduce downtime and protect email, DNS, and website data."],
    ["Will ownership and access be clear?", "That is part of the job: clear ownership, access, and documentation."],
  ],
  operations: [
    ["Is this only for big companies?", "No. Small teams often benefit most because they need reliable technical help without hiring a full IT department."],
    ["Can an existing website be supported?", "Yes. Existing websites and systems can be maintained, updated, and troubleshot after a quick review, even if another team built them."],
    ["What does support usually cover?", "Common support includes website updates, fixes, email/account issues, backups, device setup and practical troubleshooting."],
  ],
  "business-systems": [
    ["Can this replace spreadsheets?", "Often yes. Start with the process causing the most manual work, then expand once it is working well."],
    ["Will it work with USD and ZWG records?", "Yes. Where needed, systems can handle local multi-currency realities clearly."],
    ["Can it start small?", "Yes. A focused system that solves one real problem beats a big system nobody uses."],
  ],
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
              Talk about this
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
  const fit = SERVICE_FIT[s.slug] ?? ["Businesses that need a clear, practical next step", "Teams that value reliable delivery and support", "Organisations serving Zimbabwean customers"];
  const faqs = SERVICE_FAQS[s.slug] ?? [];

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
              How it works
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
          <div className="grid gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <span className="pill-eyebrow">Good fit for</span>
              <h2 className="mt-4 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#1D1D1F]">
                Built for real-world use.
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#6E6E73]">
                A practical fit when you need clear delivery, honest communication, and something your team can actually use.
              </p>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-7">
              <div className="grid gap-3">
                {fit.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-black/[0.06] bg-white px-5 py-4 shadow-apple">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#0071E3]/10 text-[#0071E3]">
                      <CheckCircle2 className="size-3.5" aria-hidden />
                    </span>
                    <p className="text-[15px] leading-relaxed text-[#1D1D1F]">{item}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {faqs.length > 0 && (
        <Section className="py-12 md:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <Reveal>
                  <span className="pill-eyebrow">Questions</span>
                  <h2 className="mt-5 font-display text-[clamp(1.85rem,3.2vw,2.8rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#1D1D1F]">Common questions.</h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#6E6E73]">A few practical answers before you reach out.</p>
                </Reveal>
              </div>
              <div className="lg:col-span-8">
                <Accordion type="single" collapsible className="border-t border-black/[0.08]">
                  {faqs.map(([q, a]) => (
                    <AccordionItem key={q} value={q} className="border-b border-black/[0.08]">
                      <AccordionTrigger className="gap-6 py-6 text-left font-display text-[1.05rem] font-semibold leading-snug text-[#1D1D1F] hover:no-underline md:text-[1.15rem]">
                        {q}
                      </AccordionTrigger>
                      <AccordionContent className="pb-7 text-[15px] leading-relaxed text-[#6E6E73]">
                        {a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </Container>
        </Section>
      )}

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
