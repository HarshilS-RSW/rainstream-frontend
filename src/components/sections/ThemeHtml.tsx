import { preload } from "react-dom";
import { ThemeHtmlForms } from "@/components/forms/ThemeHtmlForms";
import { heroImageSrc } from "@/lib/html";
import { siteLinksInHtml } from "@/lib/site";

/** Plugin stylesheets published by scripts/sync-theme-css.mjs, keyed by the names WordPress sends. */
const STYLESHEETS: Record<string, string> = {
  "sassy-social-share": "/theme/css/sassy-social-share.css",
};

/**
 * Markup a theme template rendered (single.php, the sub-service templates). `wrapper` is the template's own
 * wrapper class (single.php's `div.main`); "" means the markup sat directly in `<main>`, which SiteChrome renders.
 */
export function ThemeHtml({
  html,
  styles,
  wrapper = "main",
  pageSlug,
  recaptchaSiteKey,
}: {
  html: string;
  styles?: string[];
  wrapper?: string;
  /** Server-rendered page slug so page-specific CSS applies on first paint (no FOUC). */
  pageSlug?: string;
  recaptchaSiteKey: string;
}) {
  const heroImage = heroImageSrc(html);
  if (heroImage) preload(heroImage, { as: "image", fetchPriority: "high" });
  const slugClass = pageSlug ? ` rsw-page--${pageSlug}` : "";
  return (
    <>
      {styles?.map((name) =>
        STYLESHEETS[name] ? <link key={name} rel="stylesheet" href={STYLESHEETS[name]} precedence="rsw-page" /> : null,
      )}
      <div
        className={`${wrapper || "rsw-theme-html"}${slugClass}`}
        data-theme-html=""
        {...(pageSlug ? { "data-rsw-page": pageSlug } : {})}
        dangerouslySetInnerHTML={{ __html: siteLinksInHtml(html) }}
      />
      {html.includes("wpcf7-form") ? <ThemeHtmlForms recaptchaSiteKey={recaptchaSiteKey} /> : null}
    </>
  );
}
