export type SkeletonKind = "split" | "blogDetail" | "portfolioDetail" | "blogList" | "text";

/** Pages whose first screen is a centered title over plain text (policy pages, sitemap, packages, thank-you). */
const textPages = new Set([
  "/privacy-policy",
  "/terms-and-conditions",
  "/refund-and-cancellations",
  "/sitemap",
  "/thank-you",
  "/ppc-packages",
  "/seo-packages",
]);

/**
 * The skeleton that matches the first screen of a page, from its path alone. Service, AI, industry and company pages
 * all open with the same split hero (text beside an image or form), so they share "split".
 */
export function skeletonKind(pathname: string): SkeletonKind {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (/^\/blog\/.+/.test(path)) return "blogDetail";
  if (/^\/(portfolio|project)\/.+/.test(path)) return "portfolioDetail";
  if (path === "/blog" || /^\/author\/.+/.test(path)) return "blogList";
  if (textPages.has(path)) return "text";
  return "split";
}
