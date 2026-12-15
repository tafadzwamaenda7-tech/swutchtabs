import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { STUDIO_ASSETS } from "@/lib/content";
import { cn } from "@/lib/utils";
import { CTALink, Meta, Reveal } from "@/components/site/editorial";

export function Container({
  children,
  className,
  width = "default",
}: {
  children: ReactNode;
  className?: string;
  width?: "default" | "wide" | "narrow";
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        width === "default" && "max-w-[1400px]",
        width === "wide" && "max-w-[1440px]",
        width === "narrow" && "max-w-[920px]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Section({
  children,
  className,
  id,
  as: Tag = "section",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div" | "article";
}) {
  return (
    <Tag id={id} className={cn("relative", className)}>
      {children}
    </Tag>
  );
}

/** Section label */
export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="pill-eyebrow">{children}</span>
    </div>
  );
}

export type Crumb = { label: string; to?: string };

export function Breadcrumbs({
  items,
  tone = "light",
  className,
}: {
  items: Crumb[];
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol
        className={cn(
          "inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full px-3.5 py-1.5 text-[12px] font-medium",
          tone === "dark"
            ? "border border-white/15 bg-white/10 text-white/75 backdrop-blur-md"
            : "border border-black/[0.06] bg-black/[0.04] text-[#6E6E73]",
        )}
      >
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-x-2">
              {item.to && !last ? (
                <Link
                  to={item.to as never}
                  className={cn(
                    "transition-colors",
                    tone === "dark" ? "hover:text-white" : "hover:text-[#1D1D1F]",
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={last ? "page" : undefined}
                  className={cn(tone === "dark" ? "text-white" : "text-[#1D1D1F]")}
                >
                  {item.label}
                </span>
              )}
              {!last ? (
                <span aria-hidden className={cn(tone === "dark" ? "text-white/35" : "text-black/25")}>
                  /
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "max-w-[68ch] text-[1.0625rem] leading-[1.72] text-[#1D1D1F]/85",
        "[&_h2]:mt-12 [&_h2]:border-t [&_h2]:border-black/[0.08] [&_h2]:pt-8 [&_h2]:font-display [&_h2]:text-[1.65rem] [&_h2]:font-semibold [&_h2]:tracking-[-0.025em] [&_h2]:text-[#1D1D1F] [&_h2]:first:mt-0 [&_h2]:first:border-t-0 [&_h2]:first:pt-0",
        "[&_h3]:mt-9 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-[#1D1D1F]",
        "[&_p]:mt-4 [&_p]:text-[#6E6E73]",
        "[&_ul]:mt-5 [&_ul]:space-y-3 [&_li]:text-[#6E6E73]",
        "[&_a]:font-medium [&_a]:text-[#0071E3] [&_a]:underline [&_a]:decoration-[#0071E3]/30 [&_a]:underline-offset-[4px] hover:[&_a]:decoration-[#0071E3]",
        "[&_strong]:font-semibold [&_strong]:text-[#1D1D1F]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export type PageHeaderVariant = "editorial" | "archive" | "article" | "legal" | "media";

export type PageHeaderProps = {
  variant?: PageHeaderVariant;
  eyebrow?: string;
  title: string;
  lede?: string;
  crumbs?: Crumb[];
  meta?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  image?: string;
  backgroundImage?: string;
};

export function PageHeader({
  variant = "editorial",
  eyebrow,
  title,
  lede,
  crumbs,
  meta,
  actions,
  aside,
  image,
  backgroundImage,
}: PageHeaderProps) {
  const heroBg = backgroundImage ?? image ?? STUDIO_ASSETS.studio;

  const defaultActions =
    variant === "legal" ? (
      <>
        <CTALink to="/contact" variant="hero" arrow>
          Ask a question
        </CTALink>
        <CTALink to="/" variant="glass">
          Back home
        </CTALink>
      </>
    ) : (
      <>
        <CTALink to="/contact" variant="hero" arrow>
          Start a Project
        </CTALink>
        <CTALink to="/services" variant="glass" arrow>
          Explore Services
        </CTALink>
      </>
    );

  const isCompact = variant === "legal";
  const isCentered = false;

  return (
    <Section className="mx-auto max-w-[1440px] px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={cn(
          "relative isolate flex flex-col justify-end overflow-hidden rounded-[28px] bg-[#0B0D12] px-6 py-12 text-white shadow-apple md:rounded-[36px] md:px-12 md:py-16 lg:px-16",
          isCompact ? "min-h-[380px] md:min-h-[430px]" : "min-h-[440px] md:min-h-[500px]",
        )}
      >
        <img
          src={heroBg}
          alt=""
          className="absolute inset-0 -z-20 size-full scale-[1.02] object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-tr from-[#0B0D12]/95 via-[#0B0D12]/76 to-[#0B0D12]/42"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] ring-1 ring-inset ring-white/12"
        />

        <div className={cn("relative z-10 w-full", isCentered && "mx-auto max-w-3xl text-center")}>
          <div className="mb-8 flex flex-wrap items-center gap-3">
            {crumbs ? <Breadcrumbs items={crumbs} tone="dark" /> : null}
            {eyebrow ? <span className="pill-eyebrow-dark">{eyebrow}</span> : null}
          </div>

          <div className={cn("grid gap-8", aside ? "lg:grid-cols-12 lg:items-end" : "")}>
            <div className={aside ? "lg:col-span-8" : "max-w-4xl"}>
              <Reveal>
                <h1
                  className={cn(
                    "font-display font-semibold tracking-[-0.035em] text-white",
                    variant === "article" || variant === "legal"
                      ? "text-[clamp(2.25rem,5vw,4rem)] leading-[1.04]"
                      : "text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.02]",
                  )}
                >
                  {title}
                </h1>
              </Reveal>

              {lede ? (
                <Reveal delay={60}>
                  <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-white/78 md:text-[1.125rem]">
                    {lede}
                  </p>
                </Reveal>
              ) : null}

              <Reveal delay={100}>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  {actions ?? defaultActions}
                </div>
              </Reveal>
            </div>

            {aside ? (
              <Reveal delay={100} className="lg:col-span-4">
                {aside}
              </Reveal>
            ) : null}
          </div>

          {meta ? (
            <Reveal delay={140}>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-sm text-white/75 [&_span]:text-white/80">
                {meta}
              </div>
            </Reveal>
          ) : null}
        </div>
      </div>
    </Section>
  );
}

export type LegalSection = { id: string; heading: string; paragraphs: string[] };

export function LegalPage({
  title,
  lede,
  updated,
  sections,
  crumbs,
}: {
  title: string;
  lede: string;
  updated: string;
  sections: LegalSection[];
  crumbs: Crumb[];
}) {
  return (
    <>
      <PageHeader
        variant="legal"
        eyebrow="Legal"
        title={title}
        lede={lede}
        crumbs={crumbs}
        backgroundImage={STUDIO_ASSETS.architecture}
        meta={<Meta>Last updated {updated}</Meta>}
        actions={
          <>
            <CTALink to="/contact" variant="hero" arrow>
              Contact our team
            </CTALink>
            <CTALink to="/privacy" variant="glass">
              Privacy &amp; terms
            </CTALink>
          </>
        }
      />
      <Section className="bg-background">
        <Container className="py-14 md:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <nav aria-label="On this page" className="lg:col-span-4 xl:col-span-3">
              <div className="rounded-2xl border border-black/[0.06] bg-white p-6 shadow-apple lg:sticky lg:top-24">
                <Reveal variant="left">
                  <Meta className="text-[#1D1D1F]">On this page</Meta>
                  <ol className="mt-4 space-y-1">
                    {sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="flex rounded-xl px-3 py-2 text-sm font-medium text-[#6E6E73] transition-colors hover:bg-[#F5F5F7] hover:text-[#1D1D1F]"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                </Reveal>
              </div>
            </nav>

            <div className="lg:col-span-8 xl:col-span-9">
              <div className="rounded-3xl border border-black/[0.06] bg-white p-7 shadow-apple md:p-12">
                <Prose>
                  {sections.map((section, index) => (
                    <Reveal key={section.id} delay={index * 40}>
                      <section>
                        <h2 id={section.id} className="scroll-mt-28">
                          {section.heading}
                        </h2>
                        {section.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </section>
                    </Reveal>
                  ))}
                </Prose>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
