import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/site/Footer";
import hero2 from "@/assets/hero-2.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Tabline Studio" },
      { name: "description", content: "A senior-led Harare studio building software for Zimbabwean businesses since 2025." },
      { property: "og:title", content: "About — Tabline Studio" },
      { property: "og:description", content: "Who we are and how we work." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-24">
        <div className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">About</div>
        <h1 className="max-w-4xl text-5xl font-extrabold md:text-7xl">A small senior team with big ambitions for local business.</h1>
      </section>
      <img src={hero2} alt="Our team at work" loading="lazy" width={1920} height={1088} className="mx-auto aspect-[21/9] w-full max-w-7xl rounded-3xl object-cover px-6" />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2">
        <p className="text-xl">Founded in Harare in 2025, we started with one belief: Zimbabwean businesses deserve software as good as anyone's, designed for local payments, local networks and local customers.</p>
        <div className="space-y-6 text-muted-foreground">
          <p>Every project is led by an experienced engineer who stays with you from first call to long after launch.</p>
          <p>We build, we train your team to use what we build, and we can run it for you — so technology becomes an advantage rather than a headache.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
