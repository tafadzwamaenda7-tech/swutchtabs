import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { getService, SERVICES } from "@/lib/site";
import { CtaBand } from "@/components/site/Footer";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    const title = s ? `${s.title} — Tabline Studio` : "Service not found — Tabline Studio";
    return {
      meta: [
        { title },
        { name: "description", content: s?.short ?? "" },
        { property: "og:title", content: title },
        { property: "og:description", content: s?.short ?? "" },
        ...(s ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-6 py-32 text-center">
      <h1 className="text-4xl font-bold">Service not found</h1>
      <Link to="/services" className="mt-6 inline-block underline">See all services</Link>
    </div>
  ),
  component: ServicePage,
});

function ServicePage() {
  const { service: s } = Route.useLoaderData();
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-24">
        <Link to="/services" className="text-sm text-muted-foreground">← All services</Link>
        <h1 className="mt-6 max-w-4xl text-5xl font-extrabold md:text-7xl">{s.title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{s.intro}</p>
        <Link to="/contact" search={{ service: s.slug }} className="mt-8 inline-flex rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground">Request a quote</Link>
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2">
        <div className="rounded-3xl border bg-card p-10">
          <h2 className="text-2xl font-bold">What's included</h2>
          <ul className="mt-6 space-y-3">{s.items.map((i) => <li key={i} className="flex gap-3"><Check className="size-5 text-accent" />{i}</li>)}</ul>
        </div>
        <div className="rounded-3xl bg-ink p-10 text-ink-foreground">
          <h2 className="text-2xl font-bold">What you get</h2>
          <ul className="mt-6 space-y-3">{s.outcomes.map((i) => <li key={i} className="flex gap-3"><Check className="size-5 text-accent" />{i}</li>)}</ul>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pt-20">
        <h2 className="mb-6 text-2xl font-bold">Other services</h2>
        <div className="flex flex-wrap gap-3">
          {SERVICES.filter((o) => o.slug !== s.slug).map((o) => (
            <Link key={o.slug} to="/services/$slug" params={{ slug: o.slug }} className="rounded-full border px-5 py-2 text-sm hover:bg-secondary">{o.title}</Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
