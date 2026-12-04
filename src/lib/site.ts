import themeWebp from "@/lib/theme-webp.json";

const wordpressBase = new URL(`${(process.env.NEXT_PUBLIC_WORDPRESS_URL ?? "http://localhost/rsw-web").replace(/\/$/, "")}/`);
const wordpressBasePath = wordpressBase.pathname.replace(/\/$/, "");
export const wordpressOrigin = wordpressBase.origin;

/** WordPress-only areas and files never route through Next. */
const wordpressOnly = /^\/(wp-admin|wp-content|wp-includes|wp-json|feed)(\/|$)|\.[a-z0-9]{2,5}$/i;

const webpCopies: Record<string, string> = themeWebp;

/** Theme image path with its WebP copy swapped in when the theme has one (written by sync-theme-css.mjs). */
export function themeWebpPath(path: string): string {
  return webpCopies[path] ?? path;
}

/** Design asset copied from the theme into public/theme, e.g. themeAsset("images/ai.webp"). */
export function themeAsset(path: string): string {
  return `/theme/${themeWebpPath(path.replace(/^\/+/, ""))}`;
}

/**
 * Branded placeholders (Rainstream mark on a plain background) for blog and portfolio images that are
 * missing or fail to load. Each matches its card image ratio, so a card keeps the size of its neighbours.
 */
export const blogFallbackImage = "/images/blog-placeholder.webp";
export const portfolioFallbackImage = "/images/portfolio-placeholder.webp";

/** Hash that opens the "Start a Project" modal on any page, as in the theme. */
export const serviceModalHash = "#service-modal";

/**
 * Turns a WordPress URL into a Next path. Links to other hosts, WordPress internals and files stay as they are.
 */
export function siteHref(url: string | undefined): string {
  if (!url) return "#";
  if (url.endsWith(serviceModalHash)) return serviceModalHash;
  try {
    const parsed = new URL(url, wordpressBase);
    // WordPress content mixes http:// and https:// links to the same site.
    if (parsed.host !== wordpressBase.host || !/^https?:$/.test(parsed.protocol)) return url;
    let path = parsed.pathname;
    if (wordpressBasePath && (path === wordpressBasePath || path.startsWith(`${wordpressBasePath}/`))) {
      path = path.slice(wordpressBasePath.length);
    }
    if (wordpressOnly.test(path)) return url;
    path = path.replace(/\/+$/, "") || "/";
    return `${path}${parsed.search}${parsed.hash}`;
  } catch {
    return url;
  }
}

/** siteHref() for every absolute link in WordPress-rendered HTML; in-page "#id" links are left alone. */
export function siteLinksInHtml(html: string): string {
  return html.replace(/href="(https?:\/\/[^"]+)"/g, (_match, url: string) => {
    const href = siteHref(url.replace(/&amp;/g, "&")).replace(/&/g, "&amp;");
    return `href="${href}"`;
  });
}
