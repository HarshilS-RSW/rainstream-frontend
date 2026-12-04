"use client";

import { useMemo, useRef, useState } from "react";
import { paginateLinks } from "@/lib/pagination";
import { blogFallbackImage, siteHref, themeAsset } from "@/lib/site";
import type { Section } from "@/types/content";

type Props = Extract<Section, { type: "author_profile" }>["props"];
type Sort = "latest" | "oldest" | "popular";

const sortOptions: Array<{ value: Sort; label: string }> = [
  { value: "popular", label: "Popular" },
  { value: "oldest", label: "Oldest" },
  { value: "latest", label: "Latest" },
];

/** Same box the theme's paginate_links() markup gets inline. */
const pageButtonStyle = { display: "inline-flex", alignItems: "center", justifyContent: "center" } as const;

/** The article list of author.php; search, sorting and paging run here instead of reloading the page. */
export function AuthorPosts({ name, url, perPage, items }: Pick<Props, "name" | "url" | "perPage" | "items">) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("latest");
  const [sortOpen, setSortOpen] = useState(false);
  const [page, setPage] = useState(1);
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const matches = needle ? items.filter((item) => `${item.title} ${item.excerpt}`.toLowerCase().includes(needle)) : [...items];
    if (sort === "oldest") return matches.sort((a, b) => a.timestamp - b.timestamp);
    if (sort === "popular") return matches.sort((a, b) => b.comments - a.comments || b.timestamp - a.timestamp);
    return matches;
  }, [items, query, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * perPage, current * perPage);
  const authorHref = siteHref(url);

  const goTo = (next: number) => {
    setPage(next);
    const top = listRef.current?.getBoundingClientRect().top;
    if (top !== undefined) window.scrollTo({ top: top + window.scrollY - 120, behavior: "smooth" });
  };

  return (
    <div className="blog-list" ref={listRef}>
      <div className="sorting-section">
        <div>
          <h3 className="section-title fw-bold primary-text m-0">&quot;Articles&quot; </h3>
        </div>
        <div className="outer-search-filter">
          <div className="post-searchbox">
            <form onSubmit={(event) => event.preventDefault()} role="search">
              <input
                type="search"
                name="author_search"
                placeholder="Search by keyword"
                aria-label="Search articles"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setPage(1);
                }}
              />
              <button type="submit" style={{ background: "none", border: "none", padding: 0, display: "inherit" }} aria-label="Search">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" decoding="async" src={themeAsset("images/icons/mynaui_search.svg")} alt="" className="search-icon icon" />
              </button>
            </form>
          </div>
          <div className={`dropdown sorting-dropdown${sortOpen ? " show" : ""}`}>
            <button type="button" className="btn dropdown-toggle primary-text" aria-expanded={sortOpen} onClick={() => setSortOpen((open) => !open)}>
              Sort by <i className="fas fa-chevron-down" />
            </button>
            <ul className={`dropdown-menu${sortOpen ? " show" : ""}`}>
              {sortOptions.map((option) => (
                <li key={option.value}>
                  <button
                    type="button"
                    className="dropdown-item"
                    aria-pressed={sort === option.value}
                    onClick={() => {
                      setSort(option.value);
                      setPage(1);
                      setSortOpen(false);
                    }}
                  >
                    {option.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {visible.length === 0 ? <p>No posts found for this author.</p> : null}
      {visible.map((item) => (
        <article className="blog-card" key={item.url}>
          <div className="blog-image">
            <a href={siteHref(item.url)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image?.url || blogFallbackImage} alt={item.title || ""} loading="lazy" decoding="async" />
            </a>
          </div>
          <div className="blog-content">
            {item.meta ? <p className="blog-category primary-text">{item.meta.toUpperCase()}</p> : null}
            <h4 className="blog-title">
              <a href={siteHref(item.url)}>{item.title}</a>
            </h4>
            <div className="blog-meta">
              <p className="author">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" decoding="async" src={themeAsset("images/icons/new-blog-list-profile.png")} alt={name} className="author-avatar" />
                <a href={authorHref}>{item.platform || name}</a>
                <span className="date">&bull;</span>
                <span className="date">{item.name}</span>
              </p>
            </div>
          </div>
        </article>
      ))}
      {pages > 1 ? (
        <div className="pagination">
          {current > 1 ? (
            <button type="button" className="prev pagination-btn" style={pageButtonStyle} onClick={() => goTo(current - 1)}>
              <i className="fa-solid fa-arrow-left" /> Prev
            </button>
          ) : null}
          {paginateLinks(current, pages).map((link, index) =>
            link === "dots" ? (
              <span key={`dots-${index}`} className="pagination-dots">
                ...
              </span>
            ) : (
              <button
                type="button"
                key={link}
                className={`pagination-btn${link === current ? " active" : ""}`}
                style={pageButtonStyle}
                aria-current={link === current ? "page" : undefined}
                onClick={() => link !== current && goTo(link)}
              >
                {link}
              </button>
            ),
          )}
          {current < pages ? (
            <button type="button" className="next pagination-btn" style={pageButtonStyle} onClick={() => goTo(current + 1)}>
              Next <i className="fa-solid fa-arrow-right" />
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
