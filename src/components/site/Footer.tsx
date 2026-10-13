import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { SERVICES, SITE } from "@/lib/site";

export function Marquee() {
  const t = `${SITE.name} • Build • Train • Run • Harare • Zimbabwe • `;
  return (
    <div className="overflow-hidden border-y bg-ink py-6 text-ink-foreground">
      <div className="flex w-max animate-marquee whitespace-nowrap font-display text-3xl font-bold uppercase">
        {Array.from({ length: 8 }).map((_, i) => <span key={i} className="pr-6">{t}</span>)}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-display text-2xl font-bold">{SITE.name}</div>
          <p className="mt-3 max-w-sm text-sm opacity-60">Software, websites, training and support for businesses across Zimbabwe.</p>
          <p className="mt-6 text-sm opacity-80">{SITE.email}<br />{SITE.phone}<br />{SITE.city}</p>
        </div>
        <div>
          <div className="mb-4 text-xs uppercase tracking-widest opacity-50">Services</div>
          {SERVICES.slice(0, 6).map((s) => (
            <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="block py-1 text-sm opacity-80 hover:opacity-100">{s.title}</Link>
          ))}
        </div>
        <div>
          <div className="mb-4 text-xs uppercase tracking-widest opacity-50">Company</div>
          <Link to="/about" className="block py-1 text-sm opacity-80 hover:opacity-100">About</Link>
          <Link to="/work" className="block py-1 text-sm opacity-80 hover:opacity-100">Work</Link>
          <Link to="/contact" className="block py-1 text-sm opacity-80 hover:opacity-100">Contact</Link>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10 py-6 text-center text-xs opacity-50">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</div>
    </footer>
  );
}

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${SITE.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 grid size-14 place-items-center rounded-full bg-whatsapp text-ink-foreground shadow-xl transition-transform hover:scale-110"
    >
      <MessageCircle />
    </a>
  );
}

export function CtaBand() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="rounded-3xl bg-ink p-10 text-ink-foreground md:p-16">
        <h2 className="max-w-2xl text-4xl font-bold md:text-5xl">Have a project in mind?</h2>
        <p className="mt-4 max-w-xl opacity-70">Tell us what you need. We reply within one business day with next steps and a ballpark.</p>
        <Link to="/contact" className="mt-8 inline-flex rounded-full bg-accent px-7 py-4 font-semibold text-accent-foreground hover:opacity-90">Get a Free Quote</Link>
      </div>
    </section>
  );
}
