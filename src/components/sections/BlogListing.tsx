"use client";

import { useMemo, useState } from "react";
import { Media } from "@/components/ui/Media";
import { RichText } from "@/components/ui/RichText";
import { blogFallbackImage, siteHref, themeAsset } from "@/lib/site";
import type { ImageRef, Section } from "@/types/content";

const pageSize = 9;

function plain(value?: string) {
  return (value || "").replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code))).replace(/&amp;/g, "&");
}

function postImage(image: ImageRef | null | undefined, title?: string): ImageRef {
  return image?.url ? image : { url: blogFallbackImage, alt: plain(title), width: 1024, height: 593 };
}

type ListingProps = Extract<Section, { type: "listing" }>["props"];

export function BlogListing({ props }: { props: ListingProps }) {
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);
  const [sortOpen, setSortOpen] = useState(false);
  const featured = props.featured;
  const categories = props.categories ?? [];

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const selected = categories.find((item) => item.slug === category)?.name;
    let items = [...(props.items ?? [])];
    if (selected) items = items.filter((item) => item.meta === selected);
    if (needle) {
      items = items.filter((item) => `${item.title} ${item.excerpt}`.toLowerCase().includes(needle));
    }
    if (sort === "date_asc") items.reverse();
    return items;
  }, [category, categories, props.items, query, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * pageSize, current * pageSize);
  const avatar = { url: themeAsset("images/icons/new-blog-list-profile.png"), alt: "", width: 40, height: 40 };

  return (
    <div className="main">
      <section id="hero-section" className="new-blog-list-page rsw-bg-white">
        <div className="container">
          <div className="row justify-content-center align-items-center">
            <div className="col-12 mb-5">
              <div className="hero-content text-center">
                <h1>
                  <strong>
                    <RichText html={(props.title || "").replace(/<\/br>/gi, "<br>")} />
                  </strong>
                </h1>
                {props.description ? <p className="col-sm-11 col-md-9 col-lg-6 mx-auto">{props.description}</p> : null}
              </div>
            </div>
            {featured ? (
              <div className="col-sm-11 col-md-12 col-lg-12 mx-auto">
                <div className="card overflow-hidden featured-post-card">
                  <div className="featured-post-card-content">
                    <span className="text-uppercase primary-text">{featured.meta}</span>
                    <h3 className="m-0">{plain(featured.title)}</h3>
                    <p>{featured.excerpt}</p>
                    <div className="d-flex align-items-center gap-2">
                      <Media image={{ ...avatar, alt: featured.platform || "" }} className="author-avatar" sizes="40px" />
                      <div className="d-flex flex-column">
                        <p>
                          <a href={siteHref(featured.url)}>{featured.platform}</a>
                        </p>
                        <p className="blog-date">{featured.name}</p>
                      </div>
                    </div>
                    <a href={siteHref(featured.url)} className="primary-btn">
                      {props.ctaText || "Read More"} <i className="fa-solid fa-arrow-right" />
                    </a>
                  </div>
                  <div className="featured-post-card-image">
                    <Media image={postImage(featured.image, featured.title)} className="img-fluid featured-image" priority sizes="(max-width: 992px) 100vw, 50vw" />
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>
      <section id="new-blog-list-section" className="rsw-bg-gray">
        <div className="container">
          <div className="filter-section">
            <h3 className="section-title fw-bold primary-text m-0">
              <q> {category ? categories.find((item) => item.slug === category)?.name : "All Posts"} </q>
            </h3>
            <div className="sorting-section">
              <div className="post-searchbox">
                <input
                  type="search"
                  placeholder="Search by keyword"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setPage(1);
                  }}
                />
                <img loading="lazy" decoding="async" src={themeAsset("images/icons/mynaui_search.svg")} alt="" className="search-icon" />
              </div>
              <div className={`dropdown sorting-dropdown${sortOpen ? " show" : ""}`}>
                <button type="button" className="btn dropdown-toggle primary-text" aria-expanded={sortOpen} onClick={() => setSortOpen((open) => !open)}>
                  Sort by <i className="fas fa-chevron-down" />
                </button>
                <ul className={`dropdown-menu${sortOpen ? " show" : ""}`}>
                  <li>
                    <button type="button" className="dropdown-item" onClick={() => { setSort(""); setPage(1); setSortOpen(false); }}>
                      Newest
                    </button>
                  </li>
                  <li>
                    <button type="button" className="dropdown-item" onClick={() => { setSort("date_asc"); setPage(1); setSortOpen(false); }}>
                      Oldest
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="content-wrapper">
            <div className="blog-list">
              <div id="posts-container">
                {visible.map((item) => (
                  <article className="blog-card" key={item.url}>
                    <div className="blog-image">
                      <a href={siteHref(item.url)}>
                        <Media image={postImage(item.image, item.title)} sizes="(max-width: 768px) 100vw, 33vw" />
                      </a>
                    </div>
                    <div className="blog-content">
                      <span className="blog-category primary-text">{item.meta}</span>
                      <h5 className="blog-title">
                        <a href={siteHref(item.url)}>{plain(item.title)}</a>
                      </h5>
                      <div className="blog-meta">
                        <p className="author">
                          <Media image={{ ...avatar, alt: item.platform || "" }} className="author-avatar" sizes="40px" />
                          <a href={siteHref(item.url)}>{item.platform}</a>
                          <span className="date"> • </span>
                          <span className="date">{item.name}</span>
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              {pages > 1 ? (
                <div className="pagination">
                  <button type="button" className="pagination-btn prev" disabled={current <= 1} onClick={() => setPage(current - 1)}>
                    <i className="fa-solid fa-arrow-left" /> Prev
                  </button>
                  {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
                    <button type="button" key={number} className={`pagination-btn${number === current ? " active" : ""}`} onClick={() => setPage(number)}>
                      {number}
                    </button>
                  ))}
                  <button type="button" className="pagination-btn next" disabled={current >= pages} onClick={() => setPage(current + 1)}>
                    Next <i className="fa-solid fa-arrow-right" />
                  </button>
                </div>
              ) : null}
            </div>
            <aside className="sidebar">
              <div className="sidebar-content">
                <div className="categories-widget">
                  <h5 className="widget-title">Categories</h5>
                  <div className="category-tags">
                    <button type="button" className={`primary-btn category-tag${category === "" ? " active" : ""}`} onClick={() => { setCategory(""); setPage(1); }}>
                      All
                    </button>
                    {categories.map((item) => (
                      <button type="button" key={item.slug} className={`primary-btn category-tag${category === item.slug ? " active" : ""}`} onClick={() => { setCategory(item.slug); setPage(1); }}>
                        {item.name}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="cta-widget">
                  <h4 className="cta-title col-md-9">{props.linkText}</h4>
                  <a href={siteHref(props.linkUrl)} className="cta-button white-btn">
                    {props.eyebrow}
                  </a>
                  <div className="cta-icon">
                    <Media image={{ url: themeAsset("images/chat-bot-image.png"), alt: "Chatbot icon", width: 120, height: 120 }} sizes="120px" />
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
