import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Link2, Mail, MessageCircle } from "lucide-react";
import { getPost, POSTS, slugify } from "@/lib/content";
import { SITE } from "@/lib/site";
import { articleJsonLd, breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { CtaBand } from "@/components/site/Footer";
import { ArrowLink, Meta, Reveal, Stagger } from "@/components/site/editorial";
import { Container, JsonLd, PageHeader, Prose, Section } from "@/components/site/page";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post) {
      return pageHead({
        title: "Article not found — Swutch Tab",
        description: "The requested article could not be found.",
        path: "/insights",
        noindex: true,
      });
    }
    return pageHead({
      title: `${post.title} — Swutch Tab`,
      description: post.excerpt,
      path: `/insights/${post.slug}`,
      image: post.cover,
      type: "article",
      publishedTime: post.date,
    });
  },
  notFoundComponent: () => (
    <Container className="py-32 text-center">
      <Meta>404</Meta>
      <h1 className="mt-5 text-[clamp(2.5rem,6vw,4.5rem)]">Article not found</h1>
      <div className="mt-9 flex justify-center">
        <ArrowLink to="/insights">Back to insights</ArrowLink>
      </div>
    </Container>
  ),
  component: ArticlePage,
});

/** Mixed border border-border bg-background spans for the related strip — a 6/3/3 row. */
const RELATED_SPANS = ["md:col-span-6", "md:col-span-3", "md:col-span-3"] as const;

function ArticlePage() {
  const { post } = Route.useLoaderData();
  const related = POSTS.filter((item) => item.slug !== post.slug).slice(0, 3);
  const toc = post.body.map((section) => ({
    id: slugify(section.heading),
    heading: section.heading,
  }));
  const shareText = encodeURIComponent(`${post.title} — ${SITE.name}`);
  const initials = post.author
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.excerpt,
          path: `/insights/${post.slug}`,
          author: post.author,
          publishedTime: post.date,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { label: "Home", path: "/" },
          { label: "Insights", path: "/insights" },
          { label: post.title, path: `/insights/${post.slug}` },
        ])}
      />

      <PageHeader
        variant="article"
        title={post.title}
        lede={post.excerpt}
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Insights", to: "/insights" },
          { label: post.category, to: "/insights" },
        ]}
        meta={
          <>
            <span className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-foreground text-[0.6875rem] font-semibold tracking-[0.06em] text-background">
                {initials}
              </span>
              <span className="text-[0.9375rem] font-medium text-foreground">{post.author}</span>
            </span>
            <Meta>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </Meta>
            <Meta>{post.readTime}</Meta>
          </>
        }
      />

      <Section className="bg-background">
        <Container width="wide" className="pb-4">
          <Reveal
            variant="scale"
            className="overflow-hidden rounded-none border border-border bg-foreground"
          >
            <img
              src={post.cover}
              alt={`${post.title} — cover image`}
              className="h-[240px] w-full object-cover grayscale transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02] md:h-[440px]"
            />
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-background py-14 md:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <nav aria-label="Table of contents">
                  <Meta className="text-foreground">On this page</Meta>
                  <ol className="mt-5 space-y-1 border-l border-border">
                    {toc.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="-ml-px flex border-l border-transparent py-2 pl-4 text-[0.9375rem] text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                        >
                          {item.heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>

                <div className="mt-8 border-t border-border pt-5">
                  <Meta className="text-foreground">Share</Meta>
                  <div className="mt-4 flex items-center gap-2">
                    <a
                      href={`https://wa.me/?text=${shareText}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Share on WhatsApp"
                      className="grid size-10 place-items-center rounded-[4px] border border-border bg-card text-foreground transition-colors hover:border-foreground/20 hover:bg-[#f8f8f7]"
                    >
                      <MessageCircle className="size-4" />
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?text=${shareText}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Share on X"
                      className="grid size-10 place-items-center rounded-[4px] border border-border bg-card text-foreground transition-colors hover:border-foreground/20 hover:bg-[#f8f8f7]"
                    >
                      <Link2 className="size-4" />
                    </a>
                    <a
                      href={`mailto:?subject=${shareText}`}
                      aria-label="Share by email"
                      className="grid size-10 place-items-center rounded-[4px] border border-border bg-card text-foreground transition-colors hover:border-foreground/20 hover:bg-[#f8f8f7]"
                    >
                      <Mail className="size-4" />
                    </a>
                  </div>
                </div>
              </div>
            </aside>

            <article className="lg:col-span-9 xl:col-span-8">
              <Prose>
                {post.body.map((section, index) => (
                  <Reveal key={section.heading} delay={index * 40}>
                    <section>
                      <h2 id={slugify(section.heading)} className="scroll-mt-28">
                        {section.heading}
                      </h2>
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </section>
                  </Reveal>
                ))}
              </Prose>

              <div className="mt-14 grid gap-px overflow-hidden rounded-none border border-border bg-border md:grid-cols-[1fr_auto]">
                <div className="flex items-center gap-5 bg-card p-6 md:p-7">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-foreground text-sm font-semibold tracking-[0.04em] text-background">
                    {initials}
                  </span>
                  <div>
                    <span className="block font-medium text-foreground">{post.author}</span>
                    <span className="mt-1 block text-[0.9375rem] text-muted-foreground">
                      Writes for {SITE.name} on building software in Zimbabwe.
                    </span>
                  </div>
                </div>
                <div className="flex items-center bg-card p-6 md:p-7">
                  <ArrowLink to="/contact">Work with us</ArrowLink>
                </div>
              </div>
            </article>
          </div>
        </Container>
      </Section>

      <Section className="bg-surface py-16 md:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6 border-t border-border pt-6">
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)]">Keep reading</h2>
            <ArrowLink to="/insights">All insights</ArrowLink>
          </div>
          <Stagger className="mt-10 grid gap-5 md:grid-cols-12">
            {related.map((item, n) => {
              const span = RELATED_SPANS[n % RELATED_SPANS.length] ?? "md:col-span-3";
              return (
                <Link
                  key={item.slug}
                  to="/insights/$slug"
                  params={{ slug: item.slug }}
                  className={cn(
                    "card-hover group flex h-full flex-col rounded-none border border-border bg-card p-6",
                    span,
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <Meta className="text-foreground">{item.category}</Meta>
                    <span className="font-mono tabular-nums text-[0.6875rem] text-muted-foreground" aria-hidden>
                      {String(n + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 flex-1 text-lg leading-snug text-foreground">{item.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
                    {item.excerpt}
                  </p>
                </Link>
              );
            })}
          </Stagger>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}

