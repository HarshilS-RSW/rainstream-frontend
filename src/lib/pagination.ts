export type PageLink = number | "dots";

/**
 * Page numbers as WordPress paginate_links() prints them (end_size 1, mid_size 2):
 * the first and last page, two either side of the current one, and "…" for each gap.
 */
export function paginateLinks(current: number, total: number, endSize = 1, midSize = 2): PageLink[] {
  const links: PageLink[] = [];
  let dots = false;
  for (let page = 1; page <= total; page++) {
    const shown = page === current || page <= endSize || page > total - endSize || Math.abs(page - current) <= midSize;
    if (shown) {
      links.push(page);
      dots = true;
    } else if (dots) {
      links.push("dots");
      dots = false;
    }
  }
  return links;
}
