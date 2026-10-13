import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { SERVICES, SITE } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [svc, setSvc] = useState(false);
  const nav = "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";
  const active = { className: "text-foreground" };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-lg bg-primary font-display text-sm font-bold text-primary-foreground">T</span>
          <span className="leading-tight">
            <span className="block font-display text-sm font-bold uppercase">{SITE.name}</span>
            <span className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{SITE.tagline}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link to="/" className={nav} activeProps={active} activeOptions={{ exact: true }}>Home</Link>
          <div className="relative" onMouseEnter={() => setSvc(true)} onMouseLeave={() => setSvc(false)}>
            <Link to="/services" className={`${nav} inline-flex items-center gap-1`} activeProps={active}>
              Services <ChevronDown className="size-3.5" />
            </Link>
            {svc && (
              <div className="absolute left-1/2 top-full w-[520px] -translate-x-1/2 pt-4">
                <div className="grid grid-cols-2 gap-1 rounded-2xl border bg-popover p-3 shadow-xl">
                  {SERVICES.map((s) => (
                    <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="rounded-xl p-3 hover:bg-muted">
                      <div className="text-sm font-semibold">{s.title}</div>
                      <div className="text-xs text-muted-foreground">{s.short}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link to="/work" className={nav} activeProps={active}>Work</Link>
          <Link to="/about" className={nav} activeProps={active}>About</Link>
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a href={`mailto:${SITE.email}`} className="text-sm text-muted-foreground hover:text-foreground">{SITE.email}</a>
          <Link to="/contact" className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90">
            Start a Project <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t px-6 py-4 md:hidden">
          {[["/", "Home"], ["/services", "Services"], ["/work", "Work"], ["/about", "About"], ["/contact", "Contact"]].map(([to, l]) => (
            <Link key={to} to={to} onClick={() => setOpen(false)} className="block py-3 text-lg font-medium">{l}</Link>
          ))}
        </div>
      )}
    </header>
  );
}
