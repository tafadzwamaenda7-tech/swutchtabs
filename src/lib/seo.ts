import { SITE } from "@/lib/site";

export const SITE_URL = "https://swutchtabs.co.zw";

export type HeadMeta = Record<string, string>;
export type HeadLink = Record<string, string>;

export type PageHeadOptions = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  noindex?: boolean;
};

export type PageHead = {
  meta: HeadMeta[];
  links: HeadLink[];
};

/**
 * Builds a consistent set of document head meta/links for a route.
 * Every route calls this so titles, canonicals and social cards stay in sync.
 */
export function pageHead({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
  noindex = false,
}: PageHeadOptions): PageHead {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;

  const meta: HeadMeta[] = [
    { title },
    { name: "description", content: description },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { property: "og:site_name", content: SITE.name },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
  ];

  if (image) {
    meta.push({ property: "og:image", content: image });
    meta.push({ name: "twitter:image", content: image });
  }

  if (publishedTime) {
    meta.push({ property: "article:published_time", content: publishedTime });
  }

  if (noindex) {
    meta.push({ name: "robots", content: "noindex, nofollow" });
  }

  const links: HeadLink[] = [{ rel: "canonical", href: url }];

  return { meta, links };
}

export type JsonLd = Record<string, unknown>;

export function organizationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE_URL,
    email: SITE.email,
    telephone: SITE.phone,
    address: { "@type": "PostalAddress", addressLocality: "Harare", addressCountry: "ZW" },
  };
}

export function breadcrumbJsonLd(items: { label: string; path: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function articleJsonLd(post: {
  title: string;
  description: string;
  path: string;
  author: string;
  publishedTime: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: SITE.name },
    datePublished: post.publishedTime,
    mainEntityOfPage: `${SITE_URL}${post.path}`,
  };
}
