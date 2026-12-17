import { Link } from "@tanstack/react-router";
import type { CSSProperties, ReactNode } from "react";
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
  style,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div" | "article";
  style?: CSSProperties;
}) {
  return (
    <Tag id={id} style={style} className={cn("relative", className)}>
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
  actions?: ReactNode | null;
  aside?: ReactNode;
  image?: string;
  backgroundImage?: string;
  backgroundVideo?: string;
  backgroundVideoClassName?: string;
  layout?: "default" | "split";
  mediaVideo?: string;
  mediaPoster?: string;
  mediaClassName?: string;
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
  backgroundVideo,
  backgroundVideoClassName,
  layout = "default",
  mediaVideo,
  mediaPoster,
  mediaClassName,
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
  const resolvedActions = actions === null ? null : (actions ?? defaultActions);

  const isCompact = variant === "legal";
  const isCentered = false;
  const isSplit = layout === "split" && !!mediaVideo;

  if (isSplit) {
    return (
      <Section className="mx-auto max-w-[1440px] px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="relative isolate overflow-hidden rounded-[28px] bg-[#0B0D12] text-white shadow-apple md:rounded-[36px]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_35%,rgba(255,255,255,0.08),transparent_70%)]" />
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/10"
          />

          <div className="relative z-10 grid min-h-[520px] gap-8 px-6 py-8 md:px-10 md:py-10 lg:min-h-[640px] lg:grid-cols-12 lg:gap-8 lg:px-14 lg:py-12">
            {/* Left: header */}
            <div className="order-1 flex flex-col justify-between lg:col-span-4">
              {(crumbs || eyebrow) ? (
                <div className="flex flex-wrap items-center gap-3">
                  {crumbs ? <Breadcrumbs items={crumbs} tone="dark" /> : null}
                  {eyebrow ? <span className="pill-eyebrow-dark">{eyebrow}</span> : null}
                </div>
              ) : null}

              <div className="mt-10 lg:mt-0 lg:pb-2">
                <Reveal>
                  <h1 className="max-w-[8.5ch] font-display text-[clamp(2.8rem,5.8vw,5rem)] font-semibold leading-[0.94] tracking-[-0.05em] text-white">
                    {title}
                  </h1>
                </Reveal>
                {lede ? (
                  <Reveal delay={60}>
                    <p className="mt-6 max-w-[32ch] text-[15px] leading-relaxed text-white/62 md:text-[16px]">
                      {lede}
                    </p>
                  </Reveal>
                ) : null}
              </div>
            </div>

            {/* Center: video */}
            <div className="order-2 flex items-end justify-center lg:col-span-4">
              <Reveal delay={80} className="w-full max-w-[440px]">
                <div className="relative overflow-hidden rounded-[26px] bg-[#14161B] ring-1 ring-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
                  <div className="aspect-[4/5] md:aspect-[4/5] lg:aspect-[10/13]">
                    <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      poster={mediaPoster ?? heroBg}
                      aria-label={typeof title === "string" ? title : "Hero video"}
                      className={cn("size-full object-cover", mediaClassName ?? "object-center")}
                    >
                      <source src={mediaVideo} type="video/mp4" />
                    </video>
                  </div>
                  <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                  <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[26px] ring-1 ring-inset ring-white/10" />
                </div>
              </Reveal>
            </div>

            {/* Right: CTA / actions */}
            <div className="order-3 flex flex-col justify-end lg:col-span-4">
              <Reveal delay={120} className="lg:ml-auto lg:max-w-[320px] lg:pb-2">
                <p className="text-[15px] leading-relaxed text-white/68">
                  Websites, apps, AI assistants, and support. Built to work in the real world.
                </p>
                {resolvedActions ? (
                  <div className="mt-8 flex flex-wrap items-center gap-3.5 lg:flex-col lg:items-start">
                    {resolvedActions}
                  </div>
                ) : null}
                <div className="mt-8 flex items-center gap-3 text-[13px] text-white/45">
                  <span className="inline-block size-1.5 rounded-full bg-[#25D366]" aria-hidden />
                  <span>Replies within one business day</span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </Section>
    );
  }

  return (
    <Section className="mx-auto max-w-[1440px] px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={cn(
          "relative isolate flex flex-col justify-end overflow-hidden rounded-[28px] px-6 py-12 text-white shadow-apple md:rounded-[36px] md:px-12 md:py-16 lg:px-16",
          backgroundVideo ? "bg-[#0B0D12]" : "bg-[#0B0D12]",
          isCompact ? "min-h-[380px] md:min-h-[430px]" : "min-h-[440px] md:min-h-[500px]",
          backgroundVideo && !isCompact && "min-h-[500px] md:min-h-[580px] lg:min-h-[640px]",
        )}
      >
        {backgroundVideo ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            className={cn(
              "absolute inset-0 -z-20 size-full motion-reduce:hidden",
              backgroundVideoClassName ?? "object-cover object-center",
            )}
          >
            <source src={backgroundVideo} type="video/mp4" />
          </video>
        ) : null}
        <img
          src={heroBg}
          alt=""
          aria-hidden={!!backgroundVideo}
          className={cn(
            "absolute inset-0 size-full object-cover object-center",
            backgroundVideo ? "-z-30 scale-100 motion-reduce:block hidden" : "-z-20 scale-[1.02]",
          )}
        />
        {!backgroundVideo ? null : (
          <img
            src={heroBg}
            alt=""
            aria-hidden
            className="absolute inset-0 -z-30 hidden size-full object-cover object-center motion-reduce:block"
          />
        )}
        <div
          aria-hidden
          className={cn(
            "absolute inset-0 -z-10",
            backgroundVideo
              ? "bg-gradient-to-t from-[#0B0D12]/60 via-[#0B0D12]/10 to-transparent lg:hidden"
              : "bg-gradient-to-tr from-[#0B0D12]/95 via-[#0B0D12]/76 to-[#0B0D12]/42",
          )}
        />
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 -z-10 rounded-[inherit] ring-1 ring-inset",
            backgroundVideo ? "ring-white/10 lg:ring-white/0" : "ring-white/12",
          )}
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

              {resolvedActions ? (
                <Reveal delay={100}>
                  <div className="mt-8 flex flex-wrap items-center gap-3.5">
                    {resolvedActions}
                  </div>
                </Reveal>
              ) : null}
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
