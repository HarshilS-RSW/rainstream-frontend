import { decodeEntities } from "@/lib/html";
import { blogFallbackImage, siteHref, siteLinksInHtml, themeWebpPath } from "@/lib/site";
import type { Chrome, FormConfig, PageModel, Section, SeoMeta } from "@/types/content";

const sectionTypes = new Set<Section["type"]>([
  "hero_home",
  "hero_about",
  "hero_form",
  "logo_cloud",
  "service_groups",
  "industry_band",
  "stats_band",
  "testimonials",
  "process_steps",
  "innovative_band",
  "split_band",
  "tech_logos",
  "portfolio_cards",
  "portfolio_archive",
  "blog_cards",
  "cta_banner",
  "faq",
  "featured_project",
  "split_services",
  "feature_grid",
  "comparison_table",
  "contact_split",
  "office_map",
  "company_block",
  "theme_block",
  "listing",
  "theme_html",
  "portfolio_detail",
  "author_profile",
]);

const emptySeo = (): SeoMeta => ({
  title: "",
  description: "",
  canonical: "",
  robots: "",
  ogTitle: "",
  ogDescription: "",
  ogImage: "",
});

const emptyForm = (): FormConfig => ({
  formId: 1296,
  formHash: "5ba167c",
  cf7Version: "6.1.7",
  recaptchaSiteKey: "",
});

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

const themeAssetUrl = /https?:\/\/[^"\s]*?\/wp-content\/themes\/[^/"\s]+\/assets\/([^"'?#()<>\\]+?\.(?:png|jpe?g|gif|bmp)\b)?/gi;

function decodePath(path: string): string {
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
}

/**
 * Theme design assets are served from public/theme, so pages keep working after the WordPress theme is removed.
 * Theme images get their WebP copy, as on WordPress (the server may not have converted the theme folder).
 * Strings also lose WordPress's text entities (`Buyer&#8217;s`), which React would print literally.
 */
function normalizePayload(raw: unknown): unknown {
  const json = JSON.stringify(raw).replace(themeAssetUrl, (_match, image?: string) => {
    if (!image) return "/theme/";
    // Older plugin builds send the theme's sample photo for posts without a featured image.
    if (image === "images/new-blog-sample-image.png") return blogFallbackImage;
    const path = decodePath(image);
    const webp = themeWebpPath(path);
    return `/theme/${webp === path ? image : encodeURI(webp)}`;
  });
  return JSON.parse(json, decodeStrings);
}

function decodeStrings(_key: string, value: unknown) {
  return typeof value === "string" ? decodeEntities(value) : value;
}

/**
 * Links to WordPress pages (card URLs and hrefs inside WordPress HTML) point at the Next routes instead.
 * Uploads, other hosts and SEO fields (canonical) keep their URLs.
 */
function localLinks(value: unknown): unknown {
  if (typeof value === "string") {
    if (/^https?:\/\/\S+$/i.test(value)) return siteHref(value);
    return value.includes("href=") ? siteLinksInHtml(value) : value;
  }
  if (Array.isArray(value)) return value.map(localLinks);
  if (isRecord(value)) return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localLinks(item)]));
  return value;
}

export function mapPage(input: unknown): PageModel | null {
  const raw = normalizePayload(input);
  if (!isRecord(raw) || !Array.isArray(raw.sections)) {
    return null;
  }

  const sections = (localLinks(raw.sections) as unknown[]).flatMap((section): Section[] => {
    if (isRecord(section) && section.generic === true && typeof section.type === "string") {
      return [{ type: "generic", layout: section.type, props: isRecord(section.props) ? section.props : {} }];
    }
    if (!isRecord(section) || typeof section.type !== "string" || !sectionTypes.has(section.type as Section["type"])) {
      return [];
    }
    return [{ type: section.type, props: isRecord(section.props) ? section.props : {} } as Section];
  });

  const seo = isRecord(raw.seo) ? (raw.seo as SeoMeta) : emptySeo();
  const form = isRecord(raw.form) ? (raw.form as FormConfig) : emptyForm();

  return {
    id: Number(raw.id) || 0,
    slug: String(raw.slug ?? ""),
    title: String(raw.title ?? ""),
    template: String(raw.template ?? ""),
    cssStack: raw.cssStack === "legacy" ? "legacy" : "v2",
    quoteModal: raw.quoteModal === true,
    seo,
    form,
    sections,
  };
}

export function mapChrome(input: unknown): Chrome {
  if (!isRecord(input)) {
    throw new Error("Header and footer data was empty");
  }
  return JSON.parse(JSON.stringify(input), decodeStrings) as Chrome;
}
