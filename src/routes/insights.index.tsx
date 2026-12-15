import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Clock } from "lucide-react";
import { POSTS, POST_CATEGORIES, type Post } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { CtaBand } from "@/components/site/Footer";
import { Meta, Reveal, Stagger } from "@/components/site/editorial";
import { Container, PageHeader, Section } from "@/components/site/page";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/insights/")({
  head: () =>
    pageHead({
      title: "Insights — Swutch Tab",
      description:
        "Practical writing on building fast, low-data websites and systems for Zimbabwean businesses.",
      path: "/insights",
    }),
  component: InsightsIndex,
});

const FILTERS = ["All", ...POST_CATEGORIES];

/** Mixed border border-border bg-background spans — a 6/3/3 row followed by a 4/4/4 row. */
const REST_SPANS = [
  "md:col-span-6",
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
] as const;

function countFor(category: string): number {
  return category === "All"
    ? POSTS.length
    : POSTS.filter((post) => post.category === category).length;
}

function initialsOf(author: string): string {
  return author
    .split(" ")
    .map((part) => part[0])
    .join("");
}

function PostMeta({ post, className }: { post: Post; className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8125rem] text-muted-foreground",
        className,
      )}
    >
      <Meta className="text-foreground">{post.category}</Meta>
      <span aria-hidden className="h-px w-4 bg-border" />
      <time dateTime={post.date}>{formatDate(post.date)}</time>
    </div>
  );
}

function InsightsIndex() {
  const [category, setCategory] = useState("All");
  const list = POSTS.filter((post) => category === "All" || post.category === category);
  const featured = list[0];
  const rest = list.slice(1);

  return (
    <>
      <PageHeader
        variant="media"
        title="Notes from the build."
        lede="Short, practical writing on performance, payments and systems for businesses running in Zimbabwe."
        meta={
          <>
            <Meta>{String(POSTS.length).padStart(2, "0")} articles</Meta>
            <Meta>{POST_CATEGORIES.length} topics</Meta>
          </>
        }
      />

      <Section className="bg-background pb-20 md:pb-28">
        <Container>
          <div
            role="group"
            aria-label="Filter articles by category"
            className="inline-flex max-w-full flex-wrap gap-px rounded-[4px] border border-border bg-border p-px"
          >
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={cn(
                  "px-4 py-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] transition-colors",
                  category === item
                    ? "bg-foreground text-background"
                    : "bg-background text-muted-foreground hover:bg-[#f8f8f7] hover:text-foreground",
                )}
              >
                {item}
                <span className="font-mono tabular-nums ml-2 text-[0.6875rem]">{countFor(item)}</span>
              </button>
            ))}
          </div>

          {list.length === 0 ? (
            <p className="mt-16 text-center text-lg text-muted-foreground">
              Nothing published in this category yet. Try another filter.
            </p>
          ) : (
            <>
              {featured ? (
                <Reveal key={`featured-${category}`} className="mt-10">
                  <Link
                    to="/insights/$slug"
                    params={{ slug: featured.slug }}
                    className="group border border-border bg-background grid rounded-none transition-colors hover:border-foreground/20 lg:grid-cols-12"
                    aria-label={`Read: ${featured.title}`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-foreground lg:col-span-7 lg:aspect-auto lg:min-h-[520px]">
                      <img
                        src={featured.cover}
                        alt=""
                        className="size-full object-cover grayscale transition-transform duration-[1200ms] group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-foreground/70 px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-background backdrop-blur-sm">
                        Latest
                      </span>
                    </div>
                    <div className="flex flex-col justify-between gap-10 p-8 md:p-12 lg:col-span-5">
                      <div>
                        <PostMeta post={featured} />
                        <h2 className="mt-6 text-[clamp(1.875rem,3.2vw,2.75rem)]">
                          {featured.title}
                        </h2>
                        <p className="mt-5 leading-relaxed text-muted-foreground">
                          {featured.excerpt}
                        </p>
                      </div>
                      <div>
                        <div className="border-t border-border flex items-center justify-between gap-4 pt-5">
                          <span className="flex items-center gap-2">
                            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-foreground text-[0.6875rem] font-semibold tracking-[0.06em] text-background">
                              {initialsOf(featured.author)}
                            </span>
                            <span className="text-[0.9375rem] font-medium text-foreground">
                              {featured.author}
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[0.8125rem] text-muted-foreground">
                            <Clock className="size-3.5" aria-hidden />
                            {featured.readTime}
                          </span>
                        </div>
                        <span className="mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-foreground">
                          Read article
                          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ) : null}

              <Stagger key={`grid-${category}`} className="mt-6 grid gap-5 md:grid-cols-12">
                {rest.map((post, n) => {
                  const span = REST_SPANS[n % REST_SPANS.length] ?? "md:col-span-4";
                  return (
                    <article key={post.slug} className={cn("flex", span)}>
                      <Link
                        to="/insights/$slug"
                        params={{ slug: post.slug }}
                        className="group border border-border bg-background w-full rounded-none transition-colors hover:border-foreground/20"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-foreground">
                          <img
                            src={post.cover}
                            alt=""
                            loading="lazy"
                            className="media-zoom size-full object-cover grayscale group-hover:opacity-100"
                          />
                        </div>
                        <div className="flex flex-1 flex-col p-6 md:p-7">
                          <PostMeta post={post} />
                          <h3 className="mt-4 flex-1 text-xl leading-snug text-foreground">
                            {post.title}
                          </h3>
                          <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
                            {post.excerpt}
                          </p>
                          <div className="border-t border-border mt-6 flex items-center justify-between gap-4 pt-4">
                            <span className="flex items-center gap-2">
                              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-foreground text-[0.625rem] font-semibold tracking-[0.06em] text-background">
                                {initialsOf(post.author)}
                              </span>
                              <span className="text-[0.8125rem] font-medium text-foreground">
                                {post.author}
                              </span>
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-[0.75rem] text-muted-foreground">
                              <Clock className="size-3.5" aria-hidden />
                              {post.readTime}
                            </span>
                          </div>
                        </div>
                      </Link>
                    </article>
                  );
                })}
              </Stagger>
            </>
          )}
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}

