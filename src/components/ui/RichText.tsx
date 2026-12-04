import { allowedHtml } from "@/lib/html";

export function RichText({
  html,
  className = "",
}: {
  html: string;
  className?: string;
}) {
  if (!html) return null;
  if (!html.includes("<")) {
    return <span className={className}>{html}</span>;
  }
  const Tag = isBlockHtml(html) ? "div" : "span";
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: allowedHtml(html) }} />;
}

function isBlockHtml(html: string) {
  return /<(p|ul|ol|div)\b/i.test(html);
}

/**
 * The theme's `<p class="...">{field}</p>`. WYSIWYG fields often hold their own <p> tags, and a <p> inside
 * a <p> breaks React hydration, so block content gets a <div> wrapper instead.
 */
export function RichParagraph({ html, className }: { html: string; className?: string }) {
  if (!html) return null;
  if (isBlockHtml(html)) return <RichText html={html} className={className} />;
  return (
    <p className={className}>
      <RichText html={html} />
    </p>
  );
}
