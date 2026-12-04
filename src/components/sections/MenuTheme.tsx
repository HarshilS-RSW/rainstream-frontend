"use client";

import { useState, type ReactNode } from "react";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { Blog, Cta, Faq, LogoCloud, Portfolio, RatingCards, Testimonials, type RatingCard } from "@/components/sections/HomeTheme";
import { AiBlockView, type AiDetail } from "@/components/sections/AiBlocks";
import { IndustryBlock } from "@/components/sections/IndustryBlocks";
import { CaseStudyBlock } from "@/components/sections/CaseStudyBlocks";
import { GenericSection } from "@/components/sections/GenericSection";
import { SubServiceBlockView, type SubServiceBlock } from "@/components/sections/SubServiceBlocks";
import { RichParagraph, RichText } from "@/components/ui/RichText";
import { siteHref, themeAsset } from "@/lib/site";
import { useThemeSwiper } from "@/lib/theme-behaviors/useThemeSwiper";
import { reviewSwiper } from "@/lib/theme-behaviors/swiper-options";
import { htmlProps } from "@/lib/html";
import type { ButtonLink, Cf7FormData, FormConfig, ImageRef, Section } from "@/types/content";


type Item = { title?: string; description?: string; image?: ImageRef | null; url?: string; urlText?: string };
type Review = { title?: string; rating?: string; count?: string; url?: string; image?: ImageRef | null };
type Block = {
  variant: string;
  template?: string;
  id?: string;
  className?: string;
  kind?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  highlight?: string;
  image?: ImageRef | null;
  logo?: ImageRef | null;
  buttons?: ButtonLink[];
  formTitle?: string;
  cf7?: Cf7FormData | null;
  reviews?: Review[];
  ratingCards?: RatingCard[];
  items?: Item[];
  /** Intro paragraphs above red point cards (hiring_benefits_section). */
  overview?: string[];
  headers?: string[];
  rows?: Array<{ feature?: string; left?: string; right?: string }>;
  linkText?: string;
  linkUrl?: string;
  phones?: string[];
  emails?: string[];
  options?: string[];
  socials?: Array<{ icon?: string; url?: string }>;
  testimonials?: Array<{ name?: string; platform?: string; review?: string; image?: ImageRef | null; logo?: ImageRef | null }>;
  phoneIcon?: string;
  mailIcon?: string;
  logos?: ImageRef[];
  logoTitle?: string;
  background?: ImageRef | null;
  detail?: AiDetail;
};

function blockOf(props: { variant: string; [key: string]: unknown }): Block {
  return props as Block;
}

function hrefFor(url: string | undefined) {
  if (!url) return "#";
  return siteHref(url);
}

/** Templates whose new-hero background is a bare <img> with this class instead of a `.bg-image` wrapper. */
const HERO_BG_IMAGE_CLASSES: Record<string, string> = {
  "template-ai-agent-development": "ai-agent-hero-bg-image",
  "template-ai-workflow-development": "ai-agent-hero-bg-image",
  "template-ai-voice-agent-development": "banner-bg-image",
  "template-agentic-ai": "banner-bg-image",
  "template-ai-ecommerce-agent": "banner-bg-image",
};

function Buttons({ buttons, center = false, rowClass }: { buttons?: ButtonLink[]; center?: boolean; rowClass?: string }) {
  if (!buttons?.length) return null;
  return (
    <div className={rowClass || `d-flex flex-wrap gap-3 ${center ? "justify-content-center" : "justify-content-center justify-content-xl-start"}`}>
      {buttons.map((button, index) => (
        <a key={`${button.text}-${index}`} href={hrefFor(button.url)} className={index === 0 ? "primary-btn" : "secondary-btn"}>
          {button.text} <i className="fa-solid fa-arrow-right" />
        </a>
      ))}
    </div>
  );
}

function Reviews({ reviews }: { reviews?: Review[] }) {
  if (!reviews?.length) return null;
  return (
    <div className="reviews-section-wrap">
      <div className="reviews-section">
        {reviews.map((review, index) => (
          <a key={`${review.title}-${index}`} href={review.url || "#"} target="_blank" rel="noreferrer">
            <div className="google-rating-card">
              <div className="google-left">
                {review.image?.url ? <img loading="lazy" decoding="async" src={review.image.url} alt={review.title || "Review platform"} /> : null}
              </div>
              <div className="google-center">
                <div className="rating-row">
                  <div className="icon-text">
                    <div className="star-icon">
                      <span aria-hidden="true">⭐</span>
                      <div className="rating-number">{review.rating}</div>
                    </div>
                    {review.count ? <div className="rating-count">{review.count}</div> : null}
                  </div>
                </div>
                <div className="rating-text">{review.title}</div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

function InteractionCards({ items }: { items?: Item[] }) {
  const [active, setActive] = useState(0);
  if (!items?.length) return null;
  return (
    <div className="interaction-cards-grid">
      <div className="container p-0">
        <div className="row justify-content-center row-gap-4 align-items-end">
          {items.map((item, index) => (
            <div key={`${item.title}-${index}`} className="col-lg-4 col-md-6 col-12">
              <div className={`interaction-card${index === active ? " active" : ""}`} onMouseEnter={() => setActive(index)}>
                {item.image?.url ? <img loading="lazy" decoding="async" src={item.image.url} alt="" className="interaction-card-bg" /> : null}
                <div className="card-body">
                  {item.title ? <h4 {...htmlProps(item.title)} /> : null}
                  <div className="card-content">
                    {item.description ? <p>{item.description}</p> : null}
                    {item.urlText ? (
                      <a href={hrefFor(item.url)} className="white-btn">
                        {item.urlText} <i className="fa-solid fa-arrow-right" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ThemeHero({ block, form, cards }: { block: Block; form: FormConfig; cards?: Item[] }) {
  const withForm = block.kind === "hero_form" || block.kind === "industry_hero";
  const centered = block.kind === "hero_reviews";
  const isAiService = block.className?.includes("ai-service-page");
  const isNewHero = block.id === "new-hero-section";
  const isIndustry = block.className?.includes("indutry-detail-hero-section") || block.kind === "industry_hero";
  const isPortfolioForm = block.className?.includes("portfolio-details-hero-section") && withForm;
  const isMcp = block.template === "template-mcp";
  if (block.className?.includes("new-industry-detail")) {
    return (
      <section id="hero-section" className="new-industry-detail">
        {block.background?.url ? <img fetchPriority="high" src={block.background.url} alt={block.background.alt || ""} className="bg-image" /> : null}
        <div className="bg-gradient" />
        <div className="container">
          <div className="row align-items-center">
            <div className="col-xl-7 col-lg-7 mb-lg-0 mb-4 col-12">
              <div className="hero-content">
                <h1 className="text-center text-lg-start">
                  <RichText html={block.title || ""} />
                </h1>
                {block.description ? (
                  <RichParagraph html={block.description} className="text-center text-lg-start" />
                ) : null}
                <Buttons buttons={block.buttons} />
                <RatingCards cards={block.ratingCards} />
              </div>
            </div>
            <div className="col-xl-5 col-lg-5">
              <div className="new-v2-contact-form">
                <QuoteForm form={form} cf7={block.cf7} title={block.formTitle || "Request a quote"} />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
  if (isNewHero) {
    const bgImageClass = HERO_BG_IMAGE_CLASSES[block.template || ""];
    const lgButtons = bgImageClass !== undefined || block.template === "template-case-study";
    const isEcommerceHero = Boolean(block.className?.includes("ai-ecommerce-hero"));
    return (
      <section id="new-hero-section" className={block.className}>
        {block.background?.url && bgImageClass ? (
          <img fetchPriority="high" src={block.background.url} alt={block.background.alt || "ai-agent-banner-bg"} className={bgImageClass} />
        ) : block.background?.url ? (
          <div className="bg-image">
            <img fetchPriority="high" src={block.background.url} alt={block.background.alt || "bg-image"} />
          </div>
        ) : null}
        <div className="container">
          <div className={`row align-items-center${isEcommerceHero ? "" : " row-gap-4"}`}>
            <div className="col-xl-6">
              <div className="hero-content">
                {block.eyebrow ? (
                  <h5 className={block.className?.includes("rsw-bg-white") || isEcommerceHero ? undefined : "text-center text-xl-start"}>
                    {block.eyebrow}
                  </h5>
                ) : null}
                <h1>
                  <RichText html={block.title || ""} />
                </h1>
                {block.description ? (
                  <RichParagraph html={block.description} />
                ) : null}
                <Buttons
                  buttons={block.buttons}
                  rowClass={lgButtons ? "d-flex justify-content-center justify-content-lg-start align-items-center flex-wrap gap-3" : undefined}
                />
              </div>
            </div>
            {block.image?.url && isEcommerceHero ? (
              <div className="col-xl-6 d-xl-none">
                <div className="hero-image ai-ecommerce-hero-image-mobile">
                  <img src={block.image.url} alt={block.image.alt || "AI Ecommerce Agent"} className="w-100" />
                </div>
              </div>
            ) : block.image?.url ? (
              <div className="col-xl-6">
                <div className="hero-image">
                  <img src={block.image.url} alt={block.image.alt || ""} className="w-100" />
                </div>
              </div>
            ) : null}
          </div>
        </div>
        {block.image?.url && isEcommerceHero ? (
          <div className="hero-image ai-ecommerce-hero-visual d-none d-xl-block" aria-hidden="true">
            <img src={block.image.url} alt="" />
          </div>
        ) : null}
      </section>
    );
  }
  return (
    <section id={block.id || "hero-section"} className={block.className}>
      {block.image?.url && block.kind === "hero" && block.className?.includes("ai-service-page") ? (
        <img fetchPriority="high" src={block.image.url} alt={block.image.alt || ""} className="bg-image" />
      ) : null}
      {block.image?.url && block.kind === "hero_reviews" ? <img fetchPriority="high" src={block.image.url} alt="" className="service-detail-page-bg-image" /> : null}
      {block.kind === "hero_reviews" ? <div className="bg-gradient" /> : null}
      <div className="container">
        <div className={isMcp ? "row" : `row ${centered ? "justify-content-center" : "align-items-center"}${isPortfolioForm ? " row-gap-3" : ""}`}>
          <div className={isMcp ? "col-xl-7 mb-4 mb-xl-0 col-12" : withForm ? "col-xl-7 col-12" : centered ? "col-12 col-lg-8 mx-auto header-content text-center" : isAiService ? "col-xl-6 mb-lg-0 mb-4 col-12" : "col-xl-8 col-md-6 col-12"}>
            <div className={`hero-content ${centered ? "text-center" : ""}`}>
              {block.eyebrow ? (
                <h5 className={isAiService ? "text-center text-xl-start" : isPortfolioForm ? "custom-banner-heading" : "custom-banner-heading text-center text-xl-start"}>
                  {block.eyebrow}
                </h5>
              ) : null}
              {isIndustry ? (
                <h2>
                  <RichText html={block.title || ""} /> {block.highlight ? <span className="primary-text">{block.highlight}</span> : null}
                  {block.image?.url ? <img src={block.image.url} alt={block.image.alt || "vector-image"} /> : null}
                </h2>
              ) : (
                <h1 className={centered || isAiService ? (isAiService ? "text-center text-xl-start" : "") : isPortfolioForm ? "custom-banner-heading" : "custom-banner-heading text-center text-xl-start"}>
                  {centered || isAiService ? (
                    <RichText html={block.title || ""} />
                  ) : (
                    <strong>
                      <RichText html={block.title || ""} />
                    </strong>
                  )}
                </h1>
              )}
              {block.description ? (
                <p className={isAiService ? "my-3 text-center text-xl-start" : isIndustry ? "text-center text-xl-start" : isPortfolioForm ? "" : "my-3"}>
                  <RichText html={block.description} />
                </p>
              ) : null}
              {isIndustry && block.items?.length ? (
                <div className="indutry-sub-text">
                  {block.items.map((item) => (
                    <p key={item.title} className="text-start">
                      {item.image?.url ? <img src={item.image.url} alt="icon" className="icon" /> : null}
                      {item.title}
                    </p>
                  ))}
                </div>
              ) : null}
              {isIndustry ? <Reviews reviews={block.reviews} /> : null}
              {isIndustry ? <RatingCards cards={block.ratingCards} /> : null}
              {isPortfolioForm ? null : <Buttons buttons={block.buttons} center={centered || (!withForm && !isAiService)} />}
            </div>
          </div>
          {withForm ? (
            <div className="col-xl-5 col-12">
              <div className="new-v2-contact-form">
                <QuoteForm form={form} cf7={block.cf7} title={block.formTitle || "Request a quote"} />
              </div>
            </div>
          ) : null}
          {!withForm && !centered && block.image?.url && !block.className?.includes("ai-service-page") ? (
            <div className="col-xl-4 col-md-6 col-12 d-none d-md-block">
              <div className="hero-image">
                <img loading="lazy" decoding="async" src={block.image.url} alt={block.image.alt || ""} className="image-fluid animated-banner" />
              </div>
            </div>
          ) : null}
        </div>
        {block.kind === "hero_reviews" ? <Reviews reviews={block.reviews} /> : null}
      </div>
      <InteractionCards items={cards} />
    </section>
  );
}

/**
 * Matches template-new-sub-service.php hiring_benefits_section: centered title,
 * 2-col intro copy, then red point cards (not intro paras stuffed into the cards).
 */
function HiringBenefits({ block }: { block: Block }) {
  const fallbackIcon = themeAsset("images/icons/select-circle.svg");
  return (
    <section id="hiring-benefits" className={block.className || "service-details-page rsw-bg-gray"}>
      <div className="container">
        {block.title ? (
          <div className="row justify-content-center">
            <div className="col-lg-9 section-title-spacing">
              <h2 className="text-center mb-3">
                <strong>
                  <RichText html={block.title} />
                </strong>
              </h2>
            </div>
          </div>
        ) : null}
        {block.overview?.length ? (
          <div className="row justify-content-center gap-md-0 mb-0 mb-md-3 text-center text-md-start">
            {block.overview.map((html, index) => (
              <div className="col-12 col-md-6 p-md-3 p-2" key={`overview-${index}`}>
                <RichParagraph html={html} />
              </div>
            ))}
          </div>
        ) : null}
        {block.items?.length ? (
          <div className="row justify-content-center gap-md-0 mb-0">
            {block.items.map((item, index) => (
              <div className="col-12 col-md-6 p-md-3 p-2" key={`${item.title}-${index}`}>
                <div className="benefits-content">
                  {item.title ? (
                    <h5>
                      <img loading="lazy" decoding="async" src={item.image?.url || fallbackIcon} alt="icon" className="icon" />
                      <strong>
                        <RichText html={item.title} />
                      </strong>
                    </h5>
                  ) : null}
                  {item.description ? <RichParagraph html={item.description} /> : null}
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function CardGrid({ block }: { block: Block }) {
  const dark = block.className?.includes("rsw-bg-dark");
  const benefits = block.id === "hiring-benefits";
  const coreValues = block.id === "our-core-values-section";
  const wideBenefits = benefits && block.className?.includes("new-sub-service");
  const cardClass = coreValues ? "core-value-card border-0" : dark ? "service-card" : "benefits-content";
  return (
    <section id={block.id} className={block.className}>
      <div className="container">
        <div className="row justify-content-center">
          <div className={`${coreValues ? "col-lg-8" : "col-lg-9"} section-title-spacing text-center`}>
            {block.eyebrow ? <h5 className="section-title-spacing">{block.eyebrow}</h5> : null}
            {block.title ? (
              <h2 className="section-title-spacing">
                <strong>
                  <RichText html={block.title} />
                </strong>
              </h2>
            ) : null}
            {block.description ? (
              <RichParagraph html={block.description} />
            ) : null}
          </div>
        </div>
        <div className={`row justify-content-center${benefits ? " gap-md-0 mb-0 mb-md-3" : ""}`}>
          {block.items?.map((item, index) => (
            <div key={`${item.title}-${index}`} className={wideBenefits ? "col-12 col-md-6 p-md-3 p-2" : coreValues ? "col-12 col-md-6 col-xl-4 p-3" : "col-12 col-md-6 col-xl-4 p-md-3 p-2"}>
              <div className={benefits ? "benefits-content" : `${cardClass}${coreValues || benefits ? "" : " h-100"}`}>
                {coreValues && item.image?.url ? <img loading="lazy" decoding="async" src={item.image.url} alt="" /> : null}
                {!benefits && !coreValues && item.image?.url ? (
                  <div className="icon-circle-part">
                    <img loading="lazy" decoding="async" src={item.image.url} alt="" width={80} height={80} />
                  </div>
                ) : null}
                {item.title ? (
                  <h4>
                    {benefits ? (
                      <img loading="lazy" decoding="async"
                        src={item.image?.url || themeAsset("images/hexagon-check.svg")}
                        alt="icon"
                        className="icon"
                      />
                    ) : null}
                    <RichText html={item.title} />
                  </h4>
                ) : null}
                {item.description ? (
                  <RichParagraph html={item.description} />
                ) : null}
                {item.urlText ? (
                  <a href={hrefFor(item.url)} className="read-more-btn primary-text">
                    {item.urlText} <i className="fa-solid fa-arrow-right" />
                  </a>
                ) : null}
              </div>
            </div>
          ))}
        </div>
        <Buttons buttons={block.buttons} center />
      </div>
    </section>
  );
}

function SplitBand({ block }: { block: Block }) {
  return (
    <section id={block.id || "mobile-app-development"} className={block.className || "rsw-bg-gray"}>
      <div className="container">
        <div className="row align-items-center gap-4 gap-lg-0">
          <div className="col-12 col-xl-5">
            <div className="mobile-app-image-wrapper">
              <div className="mobile-app-image">
                {block.image?.url ? <img loading="lazy" decoding="async" src={block.image.url} className="img-fluid default-image" alt={block.image.alt || ""} /> : null}
              </div>
            </div>
          </div>
          <div className="col-12 col-xl-7 p-lg-4">
            <div className="mobile-app-content">
              {block.eyebrow ? <h5 className="section-sub-title section-title-spacing">{block.eyebrow}</h5> : null}
              {block.title ? (
                <h2 className="section-title section-title-spacing">
                  <RichText html={block.title} />
                </h2>
              ) : null}
              {block.description ? (
                <RichParagraph html={block.description} />
              ) : null}
              {block.items?.length ? (
                <ul>
                  {block.items.map((item, index) => (
                    <li key={`${item.title}-${index}`}>
                      <strong {...htmlProps(item.title)} /> {item.description}
                    </li>
                  ))}
                </ul>
              ) : null}
              <Buttons buttons={block.buttons} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureProject({ block }: { block: Block }) {
  const overviewEyebrow = block.detail?.eyebrow;
  const overviewTitle = block.detail?.asideTitle;
  const overview = block.detail?.aside;
  return (
    <section id="our-feature-project-section" className={block.className || "rsw-bg-gray"}>
      <div className="container">
        <div className="row align-items-center justify-content-center">
          {block.title || block.description ? (
            <div className="col-lg-9 section-title-spacing">
              <div className="header-part-content text-center">
                {block.title ? (
                  <h2 className="section-title-spacing">
                    <strong>
                      <RichText html={block.title} />
                    </strong>
                  </h2>
                ) : null}
                {block.description ? <p className="para-content">{block.description.replace(/<[^>]+>/g, "")}</p> : null}
              </div>
            </div>
          ) : null}
          <div className="col-lg-7 col-xl-6">
            <div className="image-part mx-auto">
              {block.logo?.url ? (
                <div className="logo-image-part">
                  <img loading="lazy" decoding="async" src={block.logo.url} className="img-fluid" alt="" width={300} height={52} />
                </div>
              ) : null}
              {block.image?.url ? (
                <div className="main-image-part">
                  <img loading="lazy" decoding="async" src={block.image.url} className="img-fluid" alt="" width={768} height={450} />
                </div>
              ) : null}
            </div>
          </div>
          <div className="col-lg-5 col-xl-6 text-center text-lg-start">
            <div className="project-description-part">
              {overviewEyebrow ? (
                <span className="sub-heading">
                  <RichText html={overviewEyebrow} />
                </span>
              ) : null}
              {overviewTitle ? <h2>{overviewTitle.replace(/<[^>]+>/g, "")}</h2> : null}
              {overview ? <p>{overview}</p> : null}
              {block.linkText ? (
                <a href={hrefFor(block.linkUrl)} className="primary-btn mx-auto mx-lg-0">
                  {block.linkText} <i className="fa-solid fa-arrow-right" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Comparison({ block }: { block: Block }) {
  const headers = block.headers?.length ? block.headers : ["Aspect", "Traditional Integrations", "MCP Approach"];
  const [aspectLabel, traditionalLabel, mcpLabel] = [headers[0] || "Aspect", headers[1] || "Traditional Integrations", headers[2] || "MCP Approach"];
  return (
    <section id="ai-integration" className="rsw-bg-white">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9 section-title-spacing section-header text-center">
            <h2 className="section-title-spacing">
              <RichText html={block.title || ""} />
            </h2>
            {block.description ? <p className="para-content">{block.description}</p> : null}
          </div>
          <div className="col-lg-10">
            <table className="comparison-table">
              <thead>
                <tr>
                  {headers.map((header, index) => (
                    <th key={`${index}-${header}`}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows?.map((row, index) => (
                  <tr key={`${index}-${row.feature}`}>
                    {/* data-label feeds mobile td::before — theme hides thead below 992px */}
                    <td data-label={aspectLabel}>
                      <p className="cell-padding center">{row.feature}</p>
                    </td>
                    <td data-label={traditionalLabel}>
                      <p className="cell-padding">{row.left}</p>
                    </td>
                    <td data-label={mcpLabel}>
                      <p className="cell-padding border-left">{row.right}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

function Steps({ block }: { block: Block }) {
  return (
    <section id={block.id || "our-approach-section"} className={block.className || "our-approach"}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 section-title-spacing text-center">
            <h2>
              <strong>
                <RichText html={block.title || ""} />
              </strong>
            </h2>
            {block.description ? <p>{block.description}</p> : null}
          </div>
        </div>
        <div className="row justify-content-center">
          {block.items?.map((item, index) => (
            <div key={`${item.title}-${index}`} className="col-md-6 col-xl-3 p-3">
              <div className="approach-card h-100">
                <h4>
                  {index + 1}. {item.title}
                </h4>
                {item.description ? <p>{item.description}</p> : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCards({ block }: { block: Block }) {
  if (block.kind === "service_pills") {
    return (
      <section id={block.id || "retail-software-services"} className={block.className || "rsw-bg-dark"}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9 section-title-spacing section-header text-center">
              <h2 className="section-title-spacing">
                <RichText html={block.title || ""} />
              </h2>
              {block.description ? <p className="section-subtitle">{block.description}</p> : null}
            </div>
          </div>
          <div className="services-grid">
            <div className="row g-4 mb-5 justify-content-center">
              {block.items?.map((item) => (
                <div key={item.title} className="col-lg-3 col-sm-6">
                  <div className="service-card">
                    <p>{item.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section id={block.id || "our-services-section"}>
      <div className="container text-center">
        <div className="row justify-content-center">
          <div className="col-lg-9 section-title-spacing">
            <h2>
              <strong>
                <RichText html={block.title || ""} />
              </strong>
            </h2>
            {block.description ? (
              <RichParagraph html={block.description} />
            ) : null}
          </div>
        </div>
        <div className="row justify-content-center">
          {block.items?.map((item) => (
            <div key={item.url || item.title} className="col-12 col-sm-6 col-xl-4 p-3">
              <a href={hrefFor(item.url)}>
                <div className="service-card">
                  <div className="service-card-icon">
                    {item.image?.url ? <img loading="lazy" decoding="async" src={item.image.url} alt={item.title || ""} /> : null}
                  </div>
                  <h4 {...htmlProps(item.title)} />
                  <p>{item.description}</p>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuoteBand({ block }: { block: Block }) {
  return (
    <section id={block.id || "join-us-section"} className={block.className}>
      <div className="container">
        <div className="row grow-business-wrapper gap-4 gap-lg-0 mx-1 mx-lg-0">
          <div className="col-lg-9 text-center text-lg-start">
            <h2>
              <RichText html={block.title || ""} />
            </h2>
            {block.description ? <p>{block.description}</p> : null}
          </div>
          <div className="col-lg-3 d-flex flex-column justify-content-center gap-3 align-items-center">
            {block.buttons?.map((button) => (
              <a key={button.text} href={hrefFor(button.url)} className="white-btn">
                {button.text} <i className="fa-solid fa-arrow-right" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsBand({ block }: { block: Block }) {
  return (
    <section id="why-trust-section" className="service-page">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-12">
            <div className="trust-content">
              <h2>
                <strong>
                  <RichText html={block.title || ""} />
                </strong>
              </h2>
              {block.description ? <p>{block.description}</p> : null}
              <div className="stats-grid">
                {block.items?.map((item) => (
                  <div key={item.title} className="stat-item">
                    <h2 className="stat-number" {...htmlProps(item.title)} />
                    <p className="stat-text">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactBlock({ block, form }: { block: Block; form: FormConfig }) {
  const reviewCount = block.testimonials?.length || 0;
  const swiperRef = useThemeSwiper(reviewSwiper(reviewCount, true), reviewCount > 0);

  const logos = block.logos || [];
  return (
    <div className="main">
      <section id="new-contact-page-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-sm-11 col-lg-6 mb-4 mb-lg-0 new-contact-page-left">
              <div id="new-contact-form-section">
                <div className="new-v2-contact-form ms-0 me-auto">
                  <h1 className="mb-3">
                    Contact <span className="primary-text">Us</span>
                  </h1>
                  <QuoteForm form={form} title="" />
                </div>
              </div>
              {logos.length ? (
                <div id="trusted-clients" className="contact-page-only">
                  <div className="fade-effect-clients left" />
                  <h3 className="text-center">
                    <RichText html={block.logoTitle || ""} />
                  </h3>
                  <div className="client-logo-slider">
                    <div className="slider-track">
                      {logos.map((logo, index) => (
                        <p className="logo" key={`${logo.url}-${index}`}>
                          <img loading="lazy" decoding="async" src={logo.url} alt={logo.alt || "client logo"} className="logo" />
                        </p>
                      ))}
                    </div>
                  </div>
                  <div className="fade-effect-clients right" />
                </div>
              ) : null}
            </div>
            <div className="col-sm-11 col-lg-6 mt-5 mt-lg-0 new-contact-page-right">
              <div id="new-quote-request-section" className="text-center text-lg-start">
                <h2 className="heading m-0">
                  <RichText html={block.title || ""} />
                </h2>
                {block.description ? (
                  <RichParagraph html={block.description} />
                ) : null}
                <div className="quote-contact-info justify-content-center justify-content-lg-start">
                  {block.phones?.map((phone) => (
                    <a key={phone} href={`tel:${phone.replace(/\s+/g, "")}`}>
                      {block.phoneIcon ? <img loading="lazy" decoding="async" src={block.phoneIcon} alt="icon" /> : null}
                      <p>{phone}</p>
                    </a>
                  ))}
                  {block.emails?.map((email) => (
                    <a key={email} href={`mailto:${email}`}>
                      {block.mailIcon ? <img loading="lazy" decoding="async" src={block.mailIcon} alt="icon" /> : null}
                      <p>{email}</p>
                    </a>
                  ))}
                </div>
                {block.options?.length ? (
                  <div className="security-bar">
                    {block.options.map((option) => (
                      <div key={option} className="security-item">
                        <span className="check">
                          <svg width="25" height="25" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M25.6774 6.5L11.9677 19.9583L6.32258 14.4167L3.5 17.1875L11.9677 25.5L28.5 9.27083L25.6774 6.5Z" fill="#FC3342" />
                          </svg>
                        </span>
                        <span>{option}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
              {block.testimonials?.length ? (
                <div id="new-contact-testimonial-section">
                  <div className="swiper swiper-testimonial" ref={swiperRef}>
                    <div className="swiper-wrapper">
                      {block.testimonials.map((item) => (
                        <div key={item.name} className="swiper-slide">
                          <div className="testimonial-card">
                            <div className="image-wrapper">
                              {item.image?.url ? <img loading="lazy" decoding="async" src={item.image.url} alt="Person" width={500} height={500} className="img-fluid" /> : null}
                              <div>
                                <h6>{item.name}</h6>
                                <span>{item.platform}</span>
                              </div>
                            </div>
                            <div className="testimonial-content">
                              {item.logo?.url ? (
                                <div className="logo">
                                  <img loading="lazy" decoding="async" src={item.logo.url} alt="logo" width={300} height={82} className="img-fluid" />
                                </div>
                              ) : null}
                              <p className="testimonials-description contact-testimonial-scroll">
                                <q>
                                  <RichText html={item.review || ""} />
                                </q>
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="nav-pagination-part" style={reviewCount === 1 ? { display: "none" } : undefined}>
                      <div className="swiper-button-prev">
                        <i className="fas fa-chevron-left" />
                      </div>
                      <div className="swiper-pagination" />
                      <div className="swiper-button-next">
                        <i className="fas fa-chevron-right" />
                      </div>
                    </div>
                  </div>
                  {block.socials?.length ? (
                    <div className="social-icons">
                      {block.socials.map((social) => (
                        <a key={social.url} href={social.url || "#"} className="social-link" target="_blank" rel="noreferrer">
                          <i className={social.icon} />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/** The contact page's main section; also shown inside the "Start a Project" modal. */
export function ContactSection({ props, form }: { props: Extract<Section, { type: "theme_block" }>["props"]; form: FormConfig }) {
  return <ContactBlock block={blockOf(props)} form={form} />;
}

function ThemeBlock({ block, form }: { block: Block; form: FormConfig }) {
  if (block.kind?.startsWith("sub_")) return <SubServiceBlockView block={block as SubServiceBlock} form={form} />;
  const study = CaseStudyBlock({ block });
  if (study) return study;
  const industry = IndustryBlock({ block });
  if (industry) return industry;
  const ai = AiBlockView({ block });
  if (ai) return ai;
  if (block.kind === "contact") return <ContactBlock block={block} form={form} />;
  if (block.kind === "hero" || block.kind === "hero_form" || block.kind === "hero_reviews" || block.kind === "industry_hero") {
    return <ThemeHero block={block} form={form} cards={block.kind === "hero" ? block.items : undefined} />;
  }
  if (block.kind === "split") return <SplitBand block={block} />;
  if (block.kind === "feature") return <FeatureProject block={block} />;
  if (block.kind === "table") return <Comparison block={block} />;
  if (block.kind === "steps") return <Steps block={block} />;
  if (block.kind === "service_cards" || block.kind === "service_pills") return <ServiceCards block={block} />;
  if (block.kind === "quote") return <QuoteBand block={block} />;
  if (block.kind === "stats") return <StatsBand block={block} />;
  if (block.kind === "hiring_benefits") return <HiringBenefits block={block} />;
  return <CardGrid block={block} />;
}

function renderSection(section: Section, key: string, form: FormConfig) {
  if (section.type === "theme_block") return <ThemeBlock key={key} block={blockOf(section.props)} form={form} />;
  if (section.type === "logo_cloud") return <LogoCloud key={key} props={section.props} />;
  if (section.type === "testimonials") return <Testimonials key={key} props={section.props} />;
  if (section.type === "faq") return <Faq key={key} props={section.props} />;
  if (section.type === "cta_banner") return <Cta key={key} props={section.props} />;
  if (section.type === "blog_cards") return <Blog key={key} props={section.props} />;
  if (section.type === "portfolio_cards") return <Portfolio key={key} props={section.props} />;
  if (section.type === "generic") return <GenericSection key={key} section={section} />;
  return null;
}

export function MenuTheme({ sections, form }: { sections: Section[]; form: FormConfig }) {
  const rendered: ReactNode[] = [];
  let sticky: ReactNode[] | null = null;
  for (let index = 0; index < sections.length; index += 1) {
    const section = sections[index];
    const key = `${section.type}-${index}`;
    const next = sections[index + 1];
    if (
      section.type === "theme_block" &&
      section.props.kind === "hero" &&
      next?.type === "theme_block" &&
      next.props.variant === "interaction_card_section"
    ) {
      const hero = blockOf(section.props);
      hero.items = blockOf(next.props).items;
      rendered.push(<ThemeBlock key={key} block={hero} form={form} />);
      index += 1;
      continue;
    }
    const node = renderSection(section, key, form);
    const variant = section.type === "theme_block" ? String(section.props.variant ?? "") : "";
    if (variant === "sticky_nav_section") {
      sticky = [node];
      continue;
    }
    if (sticky) {
      sticky.push(node);
      if (variant === "capabilities_section") {
        rendered.push(
          <div className="position-relative sticky-nav-section" key={`sticky-${key}`}>
            {sticky}
          </div>,
        );
        sticky = null;
      }
      continue;
    }
    rendered.push(node);
  }
  if (sticky) rendered.push(<div className="position-relative sticky-nav-section">{sticky}</div>);
  return <>{rendered}</>;
}
