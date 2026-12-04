"use client";

import { useMemo, useState } from "react";
import { portfolioFallbackImage, siteHref } from "@/lib/site";
import { RichText } from "@/components/ui/RichText";
import { htmlProps } from "@/lib/html";
import { DeferredHoverImage } from "@/components/ui/DeferredHoverImage";
import type { Section } from "@/types/content";

type Props = Extract<Section, { type: "portfolio_archive" }>["props"];
type Item = Props["items"][number];

const ALL = "all";

/** Same page list as the theme's paginated_portfolio handler: 1 … prev current next … last. */
function pageList(current: number, total: number): Array<number | "dots-start" | "dots-end"> {
  const pages: Array<number | "dots-start" | "dots-end"> = [1];
  if (current > 3) pages.push("dots-start");
  if (current > 2) pages.push(current - 1);
  if (current !== 1 && current !== total) pages.push(current);
  if (current < total - 1) pages.push(current + 1);
  if (current < total - 2) pages.push("dots-end");
  pages.push(total);
  return pages;
}

function scrollToGrid() {
  const grid = document.getElementById("new-portfolio-list-grid");
  if (grid) window.scrollTo({ top: grid.getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
}

function PortfolioCard({ item }: { item: Item }) {
  const body = (
    <>
      <div className={`portfolio-image${item.hoverImage ? " has-hover-image" : ""}`}>
        <img src={item.image?.url || portfolioFallbackImage} alt={item.image?.alt || item.title} className="img-fluid portfolio-image-default" loading="lazy" />
        {item.hoverImage ? <DeferredHoverImage src={item.hoverImage} className="img-fluid portfolio-image-hover" hoverSelector=".protfolio-box" /> : null}
      </div>
      <div className="portfolio-content">
        <div className="portfolio-tags">
          <h6 {...htmlProps(item.title)} />
        </div>
        <div className="portfolio-icon">
          <span className="arrow">
            <i className="fas fa-arrow-right" />
          </span>
        </div>
      </div>
    </>
  );
  return (
    <div className="col">
      <div className="protfolio-box">
        {item.url ? (
          <a href={siteHref(item.url)} className="portfolio-detail-link">
            {body}
          </a>
        ) : (
          body
        )}
      </div>
    </div>
  );
}

export function PortfolioArchive({ props }: { props: Props }) {
  const [category, setCategory] = useState(ALL);
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () => (category === ALL ? props.items : props.items.filter((item) => item.categories.includes(category))),
    [category, props.items],
  );
  const perPage = props.perPage || 12;
  const totalPages = Math.ceil(filtered.length / perPage);
  const visible = filtered.slice((page - 1) * perPage, page * perPage);

  const selectCategory = (slug: string) => {
    if (slug === ALL && category === ALL) return;
    setCategory(slug === category ? ALL : slug);
    setPage(1);
    scrollToGrid();
  };

  const goToPage = (next: number) => {
    if (next < 1 || next > totalPages || next === page) return;
    setPage(next);
    scrollToGrid();
  };

  const tabs = [{ slug: ALL, name: "All" }, ...props.categories];

  return (
    <>
      <section id="new-hero-section" className="services-banner-section rsw-bg-white">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7 mb-lg-0">
              <div className="hero-content">
                <h5 className="mx-auto me-lg-auto ms-lg-0">{props.eyebrow}</h5>
                <h1 className="text-center text-lg-start">
                  <RichText html={props.title} />
                </h1>
                {props.ctaUrl && props.ctaText ? (
                  <div className="banner-link services-banner-link text-center text-lg-start">
                    <div className="get-in-touch-link">
                      <a href={siteHref(props.ctaUrl)} className="primary-btn">
                        <span className="link-content">{props.ctaText}</span>
                        <i className="fas fa-arrow-right" />
                      </a>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
            <div className="col-lg-5">
              <div className="services-banner-image">
                {props.image?.url ? (
                  <img fetchPriority="high" src={props.image.url} className="img-fluid animated-banner" alt="portfolio banner image" />
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="new-portfolio-category-tabs" className="rsw-bg-gray pb-3">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="case-study-filter-main">
                <ul className="list-unstyled case-study-filter-list d-flex flex-wrap mb-4" id="sub-filter-list">
                  {tabs.map((tab) => (
                    <li
                      key={tab.slug}
                      className={`case-study-filter-nav-item category-option${category === tab.slug ? " active" : ""}`}
                      data-slug={tab.slug}
                      role="button"
                      tabIndex={0}
                      aria-pressed={category === tab.slug}
                      onClick={() => selectCategory(tab.slug)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          selectCategory(tab.slug);
                        }
                      }}
                    >
                      <span>{tab.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="new-portfolio-list-grid" className="rsw-bg-gray">
        <div className="container">
          <div className="row row-cols-1 row-cols-lg-4 row-cols-md-3 row-cols-sm-2 row-gap-4" id="portfolio-list-container">
            {visible.length > 0 ? (
              visible.map((item) => <PortfolioCard key={`${item.title}-${item.url}`} item={item} />)
            ) : (
              <div className="col-12">
                <p className="no-posts text-center py-5">No portfolio items found.</p>
              </div>
            )}
          </div>
        </div>
        <div className="container mt-4 mt-lg-5">
          <div className="row">
            <div className="col-12">
              <div className="portfolio-pagination-wrapper" id="portfolio-pagination-wrapper">
                {totalPages > 1 ? (
                  <>
                    <button type="button" className="portfolio-page-btn prev" disabled={page <= 1} onClick={() => goToPage(page - 1)}>
                      <i className="fas fa-arrow-left" /> Prev
                    </button>
                    {pageList(page, totalPages).map((entry) =>
                      typeof entry === "number" ? (
                        <button
                          key={entry}
                          type="button"
                          className={`portfolio-page-btn${entry === page ? " active" : ""}`}
                          aria-current={entry === page ? "page" : undefined}
                          onClick={() => goToPage(entry)}
                        >
                          {entry}
                        </button>
                      ) : (
                        <span key={entry} className="portfolio-page-dots">
                          ...
                        </span>
                      ),
                    )}
                    <button
                      type="button"
                      className="portfolio-page-btn next"
                      disabled={page >= totalPages}
                      onClick={() => goToPage(page + 1)}
                    >
                      Next <i className="fas fa-arrow-right" />
                    </button>
                  </>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
