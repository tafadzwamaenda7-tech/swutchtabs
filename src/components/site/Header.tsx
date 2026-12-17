import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/engagement", label: "How we work" },
  { to: "/insights", label: "Insights" },
  { to: "/about", label: "About" },
] as const;

export function Header() {
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  return (
    <>
      <header className="sticky top-0 z-50">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-3 focus:z-50 focus:rounded-full focus:bg-[#1D1D1F] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <div
          className={cn(
            "border-b transition-all duration-300 backdrop-blur-xl",
            scrolled
              ? "border-black/[0.08] bg-white/88 shadow-[0_1px_12px_rgba(0,0,0,0.04)]"
              : "border-black/[0.06] bg-white/75",
          )}
        >
          <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <Link
              to="/"
              className="group flex shrink-0 items-center gap-2.5 rounded-full bg-white/90 py-1.5 pl-1.5 pr-4 ring-1 ring-black/[0.07] transition-all hover:ring-black/15"
              aria-label={`${SITE.name} home`}
            >
              <span className="inline-flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F5F5F7] ring-1 ring-black/[0.06]">
                <img src="/swutchtabs.jpg" alt="" width={32} height={32} className="size-full object-cover" />
              </span>
              <span className="font-display text-[14px] font-semibold tracking-[-0.01em] text-[#1D1D1F]">
                {SITE.name}
              </span>
            </Link>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-1 rounded-full border border-black/[0.06] bg-[#F5F5F7]/90 p-1 lg:flex"
            >
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#6E6E73] transition-all duration-200 hover:text-[#1D1D1F]"
                  activeProps={{
                    className: "bg-white text-[#1D1D1F] shadow-[0_1px_3px_rgba(0,0,0,0.08)]",
                  }}
                  activeOptions={{ exact: item.to === "/" }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-3 md:flex">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1D1D1F] px-5 py-2.5 text-[13px] font-medium text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#333336]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
              <button
                type="button"
                onClick={() => setMobile(true)}
                aria-label="Open menu"
                className="grid size-10 place-items-center rounded-full border border-black/10 bg-white text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7] lg:hidden"
              >
                <Menu className="size-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobile(true)}
              aria-label="Open menu"
              className="grid size-10 place-items-center rounded-full border border-black/10 bg-white text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7] md:hidden"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-[60] bg-[#F5F5F7]/95 backdrop-blur-2xl transition-all duration-300",
          mobile ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="flex h-[72px] items-center justify-between border-b border-black/[0.06] px-5">
          <Link
            to="/"
            onClick={() => setMobile(false)}
            className="flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 ring-1 ring-black/[0.06]"
          >
            <span className="inline-flex size-8 items-center justify-center overflow-hidden rounded-full bg-[#F5F5F7]">
              <img src="/swutchtabs.jpg" alt="" width={32} height={32} className="size-full object-cover" />
            </span>
            <span className="font-display text-[14px] font-semibold tracking-[-0.01em] text-[#1D1D1F]">
              {SITE.name}
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMobile(false)}
            aria-label="Close menu"
            className="grid size-10 place-items-center rounded-full border border-black/10 bg-white text-[#1D1D1F] transition-colors hover:bg-[#EBEBF0]"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="flex h-[calc(100dvh-72px)] flex-col overflow-y-auto px-5 py-6">
          <nav className="grid gap-2.5" aria-label="Mobile primary">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobile(false)}
                className="flex items-center justify-between rounded-2xl border border-black/[0.06] bg-white px-5 py-4 font-display text-xl font-semibold tracking-[-0.02em] text-[#1D1D1F] shadow-xs transition-all hover:border-black/15"
                activeProps={{
                  className: "border-[#0071E3]/30 bg-white text-[#0071E3]",
                }}
                activeOptions={{ exact: item.to === "/" }}
              >
                <span>{item.label}</span>
                <ArrowUpRight className="size-4 text-[#6E6E73]" aria-hidden />
              </Link>
            ))}
          </nav>

          <div className="mt-auto space-y-4 pt-8">
            <Link
              to="/contact"
              onClick={() => setMobile(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1D1D1F] px-6 py-4 text-[15px] font-medium text-white shadow-sm"
            >
              Start a Project
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
            <div className="flex items-center justify-center gap-4 text-sm font-medium text-[#6E6E73]">
              <a href={`mailto:${SITE.email}`} className="hover:text-[#1D1D1F]">
                Email us
              </a>
              <span className="size-1 rounded-full bg-black/20" aria-hidden />
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-[#1D1D1F]">
                {SITE.phone}
              </a>
              <span className="size-1 rounded-full bg-black/20" aria-hidden />
              <a
                href={`tel:${SITE.phoneSecondary.replace(/\s/g, "")}`}
                className="hover:text-[#1D1D1F]"
              >
                {SITE.phoneSecondary}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
