import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { CASES } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { CtaBand } from "@/components/site/Footer";
import { Reveal, Stagger } from "@/components/site/editorial";
import { Container, Section } from "@/components/site/page";

export const Route = createFileRoute("/work/")({
  head: () =>
    pageHead({
      title: "Work — Swutch Tab",
      description: "Selected websites, apps and systems we've built for businesses in Zimbabwe.",
      path: "/work",
    }),
  component: Work,
});

function Work() {
  return (
    <>
      <Section className="bg-background border-b border-border py-20 md:py-28">
        <Container>
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">Selected work</p>
            <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.8rem,7vw,5.8rem)] leading-[0.9] tracking-[-0.05em] text-foreground">
              Recent projects.
            </h1>
            <p className="mt-8 max-w-2xl text-[1.0625rem] leading-relaxed text-muted-foreground">
              A selection of websites, apps and systems built for real businesses. Practical work, built to be used.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-background py-20 md:py-28">
        <Container>
          <Stagger className="grid gap-10 md:grid-cols-2">
            {CASES.map((item) => (
              <article key={item.slug} className="group">
                <a href={item.url ?? `/work/${item.slug}`} target={item.url ? "_blank" : undefined} rel={item.url ? "noopener noreferrer" : undefined} className="block">
                  <div className="overflow-hidden border border-border bg-surface">
                    <img
                      src={item.cover}
                      alt={item.client}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover grayscale transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-6">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
                        {item.category} · {item.year}
                      </p>
                      <h2 className="mt-3 font-display text-[2rem] leading-none tracking-[-0.03em] text-foreground md:text-[2.4rem]">
                        {item.client}
                      </h2>
                      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">{item.summary}</p>
                    </div>
                    <ArrowUpRight className="mt-2 size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </a>
              </article>
            ))}
          </Stagger>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
