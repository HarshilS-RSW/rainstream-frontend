import type { Metadata } from "next";
import { noindexRobots, siteIndexable } from "@/lib/indexing";
import type { PageModel } from "@/types/content";

export function pageMetadata(page: PageModel): Metadata {
  const title = page.seo.title || page.title;
  const description = page.seo.description || undefined;
  return {
    title,
    description,
    robots: siteIndexable ? page.seo.robots || undefined : noindexRobots,
    alternates: page.seo.canonical ? { canonical: page.seo.canonical } : undefined,
    openGraph: {
      title: page.seo.ogTitle || title,
      description: page.seo.ogDescription || description,
      images: page.seo.ogImage ? [page.seo.ogImage] : undefined,
    },
  };
}
