import { RichText } from "@/components/ui/RichText";
import { siteHref } from "@/lib/site";
import type { AiBlock, Packed } from "@/components/sections/AiBlocks";

export function hrefFor(url: string | undefined) {
  if (!url) return "#";
  return siteHref(url);
}

export function Btn({ text, url, className }: { text?: string; url?: string; className: string }) {
  if (!text) return null;
  return (
    <a href={hrefFor(url)} className={className}>
      {text} <i className="fa-solid fa-arrow-right" />
    </a>
  );
}

/** Theme PHP often does preg_replace('#^<p>(.*)</p>$#s', ...) before echoing into headings. */
export function stripOuterP(html = "") {
  return html.trim().replace(/^<p>([\s\S]*)<\/p>$/i, "$1").trim();
}

export function Title({ html, className }: { html?: string; className?: string }) {
  if (!html) return null;
  return (
    <h2 className={className}>
      <RichText html={stripOuterP(html)} />
    </h2>
  );
}

export const isTemplate = (block: AiBlock, name: string) => block.template === `template-${name}`;

/** Icon rows of 1, 3, 5… like the theme's compliance/integration pyramids. */
export function Pyramid({ icons, rowClass = "row justify-content-center" }: { icons: Packed[]; rowClass?: string }) {
  const rows: Packed[][] = [];
  let offset = 0;
  let size = 1;
  while (offset < icons.length) {
    rows.push(icons.slice(offset, offset + size));
    offset += size;
    size += 2;
  }
  return (
    <div className="icon-layout">
      {rows.map((row, index) => (
        <div className={rowClass} key={index}>
          {row.map((icon) => (
            <div className="icon-py" key={icon.image?.url || icon.title}>
              {icon.image?.url ? <img loading="lazy" decoding="async" src={icon.image.url} alt={icon.image.alt || "Integration Icon"} /> : null}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
