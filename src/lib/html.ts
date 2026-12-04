/** Tags WordPress title/text fields may carry (e.g. `Current <span class="primary-text">Openings</span>`). */
const disallowedTags = /<(?!\/?(span|br|strong|em|p|a|ul|ol|li)\b)[^>]*>/gi;

const named: Record<string, string> = {
  amp: "&",
  nbsp: "\u00a0",
  hellip: "\u2026",
  ndash: "\u2013",
  mdash: "\u2014",
  lsquo: "\u2018",
  rsquo: "\u2019",
  ldquo: "\u201c",
  rdquo: "\u201d",
  laquo: "\u00ab",
  raquo: "\u00bb",
  copy: "\u00a9",
  reg: "\u00ae",
  trade: "\u2122",
  times: "\u00d7",
  bull: "\u2022",
  middot: "\u00b7",
  deg: "\u00b0",
  euro: "\u20ac",
  pound: "\u00a3",
};
/** `"`, `<`, `>` stay encoded so strings that are HTML (attributes, markup) keep meaning the same thing. */
const keepEncoded = new Set([34, 60, 62]);

/**
 * Decodes the entities WordPress adds to plain text (wptexturize `&#8217;`, esc_html `&#039;`, `&#038;`, `&nbsp;`),
 * which React would otherwise print literally. Safe on HTML strings too.
 */
export function decodeEntities(value: string): string {
  if (!value.includes("&")) return value;
  return value.replace(
    /&(?:#(\d+)|#x([\da-f]+)|([a-z]+));/gi,
    (entity, dec: string | undefined, hex: string | undefined, name: string | undefined, offset: number) => {
      const code = name ? undefined : dec ? Number(dec) : parseInt(hex ?? "", 16);
      const char = name ? named[name.toLowerCase()] : code === undefined || keepEncoded.has(code) || code > 0x10ffff ? undefined : String.fromCodePoint(code);
      if (char === undefined) return entity;
      // "&amp;lt;" must not become "&lt;" (a new entity) in HTML strings.
      if (char === "&" && /^#?\w+;/.test(value.slice(offset + entity.length))) return entity;
      return char;
    },
  );
}

/** Strips tags outside the allowlist, keeping the inline markup editors put in titles. */
export function allowedHtml(html: string): string {
  return html.replace(disallowedTags, "");
}

/** `src` of the first image inside the template's hero (`hero-image` / `banner-image` wrapper), if any. */
export function heroImageSrc(html: string): string | null {
  const hero = html.search(/class="[^"]*\b(hero-image|banner-image)\b/);
  if (hero < 0) return null;
  const match = /<img\b[^>]*?\bsrc="([^"]+)"/.exec(html.slice(hero, hero + 2000));
  return match ? match[1] : null;
}

/**
 * Props that render a WordPress title/heading field as HTML inside the element itself, as the theme's
 * `<h2><?= get_sub_field('title') ?></h2>` does, without an extra wrapper element.
 */
export function htmlProps(html: string | undefined | null) {
  return { dangerouslySetInnerHTML: { __html: allowedHtml(html ?? "") } };
}
