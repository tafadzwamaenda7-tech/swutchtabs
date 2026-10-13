import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/site";
import { CtaBand } from "@/components/site/Footer";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services — Tabline Studio" },
      { name: "description", content: "Websites, apps, design, SEO, training, AI, IT support and business systems." },
      { property: "og:title", content: "Services — Tabline Studio" },
      { property: "og:description", content: "Eight service areas to build, grow and run your business." },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pb-12 pt-24">
        <div className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Services</div>
        <h1 className="max-w-4xl text-5xl font-extrabold md:text-7xl">Everything you need to go digital.</h1>
      </section>
      {(["build", "run"] as const).map((g) => (
        <section key={g} className="mx-auto max-w-7xl px-6 py-10">
          <h2 className="mb-6 text-2xl font-bold">{g === "build" ? "Build & Train" : "Run & Support"}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {SERVICES.filter((s) => s.group === g).map((s) => (
              <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="group rounded-3xl border bg-card p-8 transition-colors hover:bg-ink hover:text-ink-foreground">
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="mt-3 text-sm opacity-70">{s.short}</p>
                <ul className="mt-6 space-y-1 text-sm opacity-80">{s.items.map((i) => <li key={i}>— {i}</li>)}</ul>
                <ArrowUpRight className="mt-6 size-5" />
              </Link>
            ))}
          </div>
        </section>
      ))}
      <CtaBand />
    </>
  );
}
