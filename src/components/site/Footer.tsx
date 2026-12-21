import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Facebook, Instagram, MessageCircle } from "lucide-react";
import { SERVICES, SITE, whatsappLink } from "@/lib/site";
import { STUDIO_ASSETS } from "@/lib/content";
import { Reveal } from "@/components/site/editorial";


function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.3 0 .59.04.88.1V9.01a6.33 6.33 0 0 0-.88-.06 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.02-.06z" />
    </svg>
  );
}
function whatsappMessageForPath(pathname: string) {
  if (pathname.startsWith("/services/")) {
    const slug = pathname.split("/").filter(Boolean)[1];
    const service = SERVICES.find((s) => s.slug === slug);
    if (service) return `Hi ${SITE.name}, I'm interested in ${service.title}. Can we discuss my project?`;
  }
  if (pathname.startsWith("/services")) return `Hi ${SITE.name}, I'd like to know which service fits my project.`;
  if (pathname.startsWith("/work")) return `Hi ${SITE.name}, I saw your work and I'd like to discuss a similar project.`;
  if (pathname.startsWith("/engagement")) return `Hi ${SITE.name}, I'd like to understand how we'd work together on a project.`;
  if (pathname.startsWith("/about")) return `Hi ${SITE.name}, I'd like to learn more about working with your team.`;
  return `Hi ${SITE.name}, I'd like to discuss a project.`;
}

export function WhatsAppButton() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const message = whatsappMessageForPath(pathname);
  const [open, setOpen] = useState(false);

  const options = [
    { label: SITE.phone, href: whatsappLink(message) },
    {
      label: SITE.phoneSecondary,
      href: whatsappLink(message, SITE.whatsappSecondary),
    },
  ];

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 md:bottom-6 md:right-6">
      {open && (
        <div
          role="menu"
          aria-label="Choose a WhatsApp number"
          className="absolute bottom-full right-0 mb-3 w-[min(18rem,calc(100vw-2rem))] rounded-2xl border border-black/[0.08] bg-white p-2 shadow-[0_12px_40px_rgba(0,0,0,0.18)]"
        >
          {options.map((option) => (
            <a
              key={option.href}
              href={option.href}
              target="_blank"
              rel="noreferrer"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-[14px] font-medium text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7]"
            >
              <MessageCircle className="size-4 text-[#25D366]" aria-hidden />
              <span>WhatsApp {option.label}</span>
            </a>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label="Choose a WhatsApp number"
        aria-expanded={open}
        className="hidden items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-medium text-white shadow-[0_8px_24px_rgba(37,211,102,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(37,211,102,0.45)] md:inline-flex"
      >
        <MessageCircle className="size-4" aria-hidden />
        <span>Chat with us</span>
      </button>

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label="Choose a WhatsApp number"
        aria-expanded={open}
        className="grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.38)] transition-transform duration-200 active:scale-95 md:hidden"
      >
        <MessageCircle className="size-6" aria-hidden />
      </button>
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="mx-auto max-w-[1440px] px-3 py-10 sm:px-5 md:py-14">
      <div className="relative isolate overflow-hidden rounded-[28px] bg-[#0B0D12] px-6 py-14 text-white shadow-apple md:rounded-[36px] md:px-14 md:py-20 lg:px-16">
        <img
          src={STUDIO_ASSETS.architecture}
          alt=""
          loading="lazy"
          className="absolute inset-0 -z-20 size-full object-cover object-center opacity-45"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-tr from-[#0B0D12]/96 via-[#0B0D12]/86 to-[#0B0D12]/60" />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] ring-1 ring-inset ring-white/12" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-[8%] -z-10 hidden w-px bg-white/10 lg:block" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-[18%] -z-10 hidden w-px bg-white/[0.06] lg:block" />

        <Reveal>
          <div className="inline-flex items-center gap-3">
            <span className="pill-eyebrow-dark">Ready when you are</span>
            <span className="hidden h-px w-10 bg-white/25 sm:block" aria-hidden />
            <span className="hidden text-[11px] font-medium tracking-[0.14em] text-white/55 uppercase sm:block">Harare · Worldwide</span>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.2em] text-white/45 uppercase">Start a project</p>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white">
              Start with a clear,
              <span className="block text-white/45">practical plan.</span>
            </h2>
            <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-white/72">
              Tell us the outcome you need. We will map the scope, define the milestones and recommend the right approach — no pressure, no jargon.
            </p>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5 lg:flex lg:flex-col lg:items-end">
            <div className="flex flex-wrap items-center gap-3.5">
              <Link to="/contact" className="btn-hero-light">
                Plan your project <ArrowUpRight className="size-4" aria-hidden />
              </Link>
              <a
                href={whatsappLink(`Hi ${SITE.name}, I'd like to discuss a project.`)}
                target="_blank"
                rel="noreferrer"
                className="btn-glass"
              >
                <MessageCircle className="size-4" aria-hidden />
                Chat on WhatsApp
              </a>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-6 border-t border-white/12 pt-5 text-left lg:text-right">
              {[
                ["01", "Reply in 1 day"],
                ["02", "Clear scope"],
                ["03", "Senior-led"],
              ].map(([n, label]) => (
                <div key={n}>
                  <p className="font-mono text-[11px] text-white/35">{n}</p>
                  <p className="mt-1 text-[12px] font-medium text-white/72">{label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const STUDIO_LINKS = [
  ["Work", "/work"],
  ["Services", "/services"],
  ["How we work", "/engagement"],
  ["About", "/about"],
  ["Insights", "/insights"],
  ["Contact", "/contact"],
] as const;

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61597419132731",
    Icon: Facebook,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/swutchtabs_orignal/",
    Icon: Instagram,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@swutchtabs_orginal?is_from_webapp=1&sender_device=pc",
    Icon: TikTokIcon,
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-black/[0.06] bg-[#F5F5F7] text-[#1D1D1F]">
      <div aria-hidden className="h-px bg-gradient-to-r from-transparent via-[#0071E3]/25 to-transparent" />

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="py-12 md:py-16">
          <Link
            to="/"
            className="group mx-auto flex w-fit flex-col items-center gap-4"
            aria-label={`${SITE.name} home`}
          >
            <span className="inline-flex size-16 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-apple ring-1 ring-black/[0.06] transition-transform duration-300 group-hover:-translate-y-0.5 sm:size-[72px]">
              <img src="/swutchtabs.jpg" alt="" width={72} height={72} className="size-full object-cover" />
            </span>
            <span className="flex items-center gap-4 font-display text-[12px] font-semibold tracking-[0.24em] text-[#1D1D1F] uppercase">
              <span className="hidden h-px w-8 bg-black/10 sm:block" aria-hidden />
              {SITE.name}
              <span className="hidden h-px w-8 bg-black/10 sm:block" aria-hidden />
            </span>
          </Link>

          <div className="mt-12 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#6E6E73] uppercase">A digital studio in Harare</p>
              <h2 className="mt-5 max-w-xl font-display text-[clamp(2.2rem,4.8vw,4rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#1D1D1F]">
                Good work.
                <span className="block text-[#6E6E73]">Good systems.</span>
                <span className="block">Good business.</span>
              </h2>

              <div className="mt-8 flex flex-col items-start gap-4">
                <a
                  href={`mailto:${SITE.email}`}
                  className="group inline-flex items-center gap-3 text-[15px] font-medium text-[#1D1D1F]"
                >
                  <span className="border-b border-black/15 pb-0.5 transition-colors duration-200 group-hover:border-[#0071E3] group-hover:text-[#0071E3]">
                    {SITE.email}
                  </span>
                  <ArrowUpRight
                    className="size-4 text-[#6E6E73] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0071E3]"
                    aria-hidden
                  />
                </a>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] text-[#6E6E73]">
                  <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-[#1D1D1F]">
                    {SITE.phone}
                  </a>
                  <span className="size-1 rounded-full bg-black/20" aria-hidden />
                  <a
                    href={`tel:${SITE.phoneSecondary.replace(/\s/g, "")}`}
                    className="transition-colors hover:text-[#1D1D1F]"
                  >
                    {SITE.phoneSecondary}
                  </a>
                  <span className="size-1 rounded-full bg-black/20" aria-hidden />
                  <span>{SITE.city}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-[#6E6E73] uppercase">Services</p>
                  <ul className="mt-5 divide-y divide-black/[0.06] border-y divide-black/[0.06] border-y border-black/[0.06]">
                    {SERVICES.map((s) => (
                      <li key={s.slug}>
                        <Link
                          to="/services/$slug"
                          params={{ slug: s.slug }}
                          className="group flex items-center justify-between gap-4 py-3 text-[14px] text-[#6E6E73] transition-colors hover:text-[#1D1D1F]"
                        >
                          <span className="transition-transform duration-200 group-hover:translate-x-0.5">{s.title}</span>
                          <ArrowUpRight className="size-3.5 shrink-0 text-black/20 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0071E3]" aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.18em] text-[#6E6E73] uppercase">Studio</p>
                    <ul className="mt-5 space-y-3">
                      {STUDIO_LINKS.map(([label, to]) => (
                        <li key={to}>
                          <Link to={to} className="text-[14px] text-[#6E6E73] transition-colors hover:text-[#1D1D1F]">
                            {label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] tracking-[0.18em] text-[#6E6E73] uppercase">Elsewhere</p>
                    <div className="mt-5 space-y-3">
                      <a
                        href={whatsappLink(`Hi ${SITE.name}, I'd like to discuss a project.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="block text-[14px] text-[#6E6E73] transition-colors hover:text-[#1D1D1F]"
                      >
                        WhatsApp
                      </a>
                      <a
                        href={whatsappLink(
                          `Hi ${SITE.name}, I'd like to discuss a project.`,
                          SITE.whatsappSecondary,
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="block text-[14px] text-[#6E6E73] transition-colors hover:text-[#1D1D1F]"
                      >
                        WhatsApp 2
                      </a>
                      <a
                        href={`mailto:${SITE.email}`}
                        className="block text-[14px] text-[#6E6E73] transition-colors hover:text-[#1D1D1F]"
                      >
                        Email
                      </a>
                    </div>
                    <div className="mt-5 flex items-center gap-3">
                      {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Follow SWUTCHTABS on ${label}`}
                          title={label}
                          className="inline-flex size-10 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#6E6E73] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0071E3]/30 hover:bg-[#0071E3] hover:text-white"
                        >
                          <Icon className="size-4" aria-hidden />
                        </a>
                      ))}
                    </div>
                    <p className="mt-8 max-w-[22rem] text-[13px] leading-relaxed text-[#6E6E73]">
                      Built in Zimbabwe.
                      <span className="block text-[#1D1D1F]">Ready for anywhere.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-black/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-14">
            <p className="text-[12px] text-[#6E6E73]">&copy; 2026 {SITE.name}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-[#6E6E73]">
              <Link to="/privacy" className="transition-colors hover:text-[#1D1D1F]">
                Privacy
              </Link>
              <Link to="/terms" className="transition-colors hover:text-[#1D1D1F]">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="h-20 md:hidden" aria-hidden />
    </footer>
  );
}
