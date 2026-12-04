import { notFound, redirect } from "next/navigation";
import { PageView } from "@/components/sections/PageView";
import { pageMetadata } from "@/lib/seo";
import { getPage, getPagePaths, toPagePath } from "@/lib/wordpress/pages/get-page";

export const revalidate = 86400;
export const dynamicParams = true;

const publicWordpressUrl = (process.env.NEXT_PUBLIC_WORDPRESS_URL ?? "http://localhost/rsw-web").replace(/\/$/, "");
// Until the WordPress frontend is retired, pages Next cannot render go back to WordPress.
const fallbackToWordpress = process.env.WORDPRESS_FRONTEND_FALLBACK !== "false";

export async function generateStaticParams() {
  const paths = await getPagePaths();
  return paths.filter((path) => path !== "/").map((path) => ({ slug: path.slice(1).split("/") }));
}

export async function generateMetadata({ params }: PageProps<"/[...slug]">) {
  const { slug } = await params;
  const page = await getPage(slug.join("/"));
  return page ? pageMetadata(page) : {};
}

export default async function WordPressPage({ params }: PageProps<"/[...slug]">) {
  const { slug } = await params;
  const page = await getPage(slug.join("/"));
  if (!page) {
    if (fallbackToWordpress) redirect(`${publicWordpressUrl}${toPagePath(slug.join("/"))}/`);
    notFound();
  }
  return <PageView page={page} />;
}
