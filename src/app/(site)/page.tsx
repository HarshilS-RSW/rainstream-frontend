import { notFound } from "next/navigation";
import { PageView } from "@/components/sections/PageView";
import { pageMetadata } from "@/lib/seo";
import { getHomePage } from "@/lib/wordpress/pages/get-page";

export const revalidate = 86400;

export async function generateMetadata() {
  const page = await getHomePage();
  return page ? pageMetadata(page) : {};
}

export default async function HomePage() {
  const page = await getHomePage();
  if (!page) notFound();
  return <PageView page={page} />;
}
