import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SERVICES, SITE } from "@/lib/site";
import { STUDIO_ASSETS } from "@/lib/content";
import { Reveal } from "@/components/site/editorial";

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${SITE.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-medium text-white shadow-[0_8px_24px_rgba(37,211,102,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(37,211,102,0.45)]"
    >
      <MessageCircle className="size-4" aria-hidden />
      <span>Chat with us</span>
    </a>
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
          className="absolute inset-0 -z-20 size-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-tr from-[#0B0D12]/96 via-[#0B0D12]/86 to-[#0B0D12]/65"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] ring-1 ring-inset ring-white/12"
        />

        <Reveal>
          <span className="pill-eyebrow-dark">Ready to start?</span>
        </Reveal>

        <div className="mt-7 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white">
              Start your next build with a fixed scope.
            </h2>
            <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-white/75">
              One focused conversation is all it takes. We&apos;ll scope your project, share a transparent timeline, and give you a fixed price.
            </p>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5 lg:flex lg:flex-col lg:items-end">
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                to="/contact"
                className="btn-hero-light"
              >
                Get a Free Quote <ArrowUpRight className="size-4" aria-hidden />
              </Link>
              <a
                href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hi ${SITE.name}, I'd like to discuss a project.`)}`}
                target="_blank"
                rel="noreferrer"
                className="btn-glass"
              >
                <MessageCircle className="size-4" aria-hidden />
                Chat on WhatsApp
              </a>
            </div>
            <p className="mt-4 text-xs text-white/55">
              No commitment · Free initial consultation · Replies within one business day
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const EXPLORE = [
  ["Our Work", "/work"],
  ["Process", "/process"],
  ["Pricing", "/pricing"],
  ["Insights", "/insights"],
] as const;

const COMPANY = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Contact", "/contact"],
  ["Privacy Policy", "/privacy"],
  ["Terms of Service", "/terms"],
] as const;

export function Footer() {
  return (
    <footer className="mt-8 border-t border-black/[0.06] bg-white text-[#1D1D1F]">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 md:py-20">
        <div className="grid gap-12 border-b border-black/[0.06] pb-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3" aria-label={`${SITE.name} home`}>
              <span className="inline-flex size-10 items-center justify-center overflow-hidden rounded-xl bg-[#F5F5F7] ring-1 ring-black/[0.06]">
                <img src="/swutchtabs.jpg" alt="" width={40} height={40} className="size-full object-cover" />
              </span>
              <div>
                <p className="font-display text-[15px] font-semibold tracking-[-0.01em] text-[#1D1D1F]">
                  {SITE.name}
                </p>
                <p className="mt-0.5 text-[12px] text-[#6E6E73]">Web Agency · Harare, Zimbabwe</p>
              </div>
            </Link>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-[#6E6E73]">
              Custom websites, mobile apps, AI systems, and business software for Zimbabwean businesses. Senior-led engineering from Harare.
            </p>
            <div className="mt-7 flex flex-col gap-2 text-[14px] text-[#6E6E73]">
              <a href={`mailto:${SITE.email}`} className="w-fit transition-colors hover:text-[#1D1D1F]">
                {SITE.email}
              </a>
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="w-fit transition-colors hover:text-[#1D1D1F]">
                {SITE.phone}
              </a>
              <p>{SITE.city}</p>
            </div>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1D1D1F] uppercase">Services</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="text-[14px] text-[#6E6E73] transition-colors hover:text-[#1D1D1F]"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1D1D1F] uppercase">Explore</p>
            <ul className="mt-5 space-y-3">
              {EXPLORE.map(([label, to]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-[14px] text-[#6E6E73] transition-colors hover:text-[#1D1D1F]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1D1D1F] uppercase">Company</p>
            <ul className="mt-5 space-y-3">
              {COMPANY.map(([label, to]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-[14px] text-[#6E6E73] transition-colors hover:text-[#1D1D1F]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#F5F5F7] px-4 py-2 text-[13px] font-medium text-[#1D1D1F] transition-colors hover:bg-[#EBEBF0]"
            >
              WhatsApp us <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-[13px] text-[#6E6E73] md:flex-row md:items-center md:justify-between">
          <p>© 2026 {SITE.name}. All rights reserved.</p>
          <p className="text-[12px] font-medium">Senior-led digital studio · Harare, Zimbabwe</p>
        </div>
      </div>
    </footer>
  );
}
