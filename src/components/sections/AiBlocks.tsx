"use client";

import { useState } from "react";
import { GenEnterpriseGrade, GenServiceCards, GenSolveEvery } from "@/components/sections/AiGenerativeBlocks";
import { Btn, hrefFor, isTemplate, Pyramid, Title } from "@/components/sections/AiPrimitives";
import { RichParagraph, RichText } from "@/components/ui/RichText";
import { aiDevSwiper, aiVoiceCaseSwiper, aiWorkSwiper, teamSolutionSwiper } from "@/lib/theme-behaviors/swiper-options";
import { useThemeSwiper } from "@/lib/theme-behaviors/useThemeSwiper";
import { htmlProps } from "@/lib/html";
import type { ButtonLink, ImageRef } from "@/types/content";


export type Packed = {
  title?: string;
  description?: string;
  image?: ImageRef | null;
  side?: ImageRef | null;
  url?: string;
  urlText?: string;
  type?: string;
  stat?: string;
  statText?: string;
  label?: string;
  bottom?: string;
  tags?: string[];
  slides?: Packed[];
  startColor?: string;
  endColor?: string;
  expanded?: boolean;
  number?: string;
  boxId?: string;
  sliderHeading?: string;
  connectors?: string[];
};

export type AiDetail = {
  cards?: Packed[];
  stats?: Packed[];
  left?: Packed[];
  tabs?: Packed[];
  items?: Packed[];
  slides?: Packed[];
  logos?: Packed[];
  icons?: Packed[];
  position?: string;
  theme?: string;
  muted?: string;
  eyebrow?: string;
  aside?: string;
  asideTitle?: string;
  asideLabel?: string;
  leadTitle?: string;
  leadLabel?: string;
  lead?: string;
  banner?: string;
  bannerText?: string;
  bannerUrl?: string;
  cardText?: string;
  cardUrl?: string;
  rowTitle?: string;
  rowText?: string;
};

export type AiBlock = {
  variant: string;
  template?: string;
  id?: string;
  className?: string;
  title?: string;
  description?: string;
  eyebrow?: string;
  image?: ImageRef | null;
  background?: ImageRef | null;
  buttons?: ButtonLink[];
  items?: Array<{ title?: string; description?: string; image?: ImageRef | null }>;
  detail?: AiDetail;
};

function WorkDone({ block }: { block: AiBlock }) {
  const slides = block.detail?.slides || [];
  const swiperRef = useThemeSwiper(aiWorkSwiper, slides.length > 0);
  return (
    <section id="work-done-with-ai" className={block.className || "rsw-bg-gray"}>
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div className="col-xl-6 col-lg-9">
            <Title html={block.title} className="text-center section-title-spacing" />
            <Btn text={block.buttons?.[0]?.text} url={block.buttons?.[0]?.url} className="primary-btn mx-auto" />
          </div>
        </div>
      </div>
      {slides.length ? (
        <div className="swiper ai-work-swiper" ref={swiperRef}>
          <div className="left-gradient" />
          <div className="right-gradient" />
          <div className="swiper-wrapper">
            {slides.map((slide, index) => (
              <div className="swiper-slide" key={`${slide.image?.url}-${index}`}>
                <article className="ai-work-item">
                  <a href="#" className="ai-work-image" onClick={(event) => event.preventDefault()}>
                    {slide.image?.url ? <img loading="lazy" decoding="async" src={slide.image.url} alt={slide.image.alt || ""} className="img-fluid" /> : null}
                  </a>
                </article>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

function OurAiServices({ block }: { block: AiBlock }) {
  const cards = block.detail?.cards || [];
  const ecommerce = isTemplate(block, "ai-ecommerce-agent");
  return (
    <section id="our-ai-services" className="rsw-bg-white">
      <div className="container">
        <div className="row gap-3 gap-lg-5">
          <div className="col-xl-9 sticky-title-wrapper">
            <Title html={block.title} className="text-center text-xl-start section-title-spacing" />
            {block.description ? <p className="text-center text-xl-start"><RichText html={block.description} /></p> : null}
          </div>
          {cards.length ? (
            <div className="our-ai-service-card-wrapper">
              {cards.map((card, index) => (
                <div
                  className={ecommerce ? "our-ai-service-card" : `our-ai-service-card ${index % 2 === 0 ? "bg-card-blue" : "bg-card-red"}`}
                  key={card.title}
                >
                  <div className="card-number">
                    <h4 className={ecommerce ? "ai-ecom-agent-cNum" : undefined}>{String(index + 1).padStart(2, "0")}</h4>
                  </div>
                  <div className={ecommerce ? "card-content ai-ecom-agent" : "card-content"}>
                    {card.image?.url ? (
                      <div className="card-image">
                        <img loading="lazy" decoding="async" src={card.image.url} alt={card.image.alt || ""} />
                      </div>
                    ) : null}
                    <div className="card-text">
                      {card.title ? <h4 {...htmlProps(card.title)} /> : null}
                      {card.description ? <p>{card.description}</p> : null}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function SolveChange({ block }: { block: AiBlock }) {
  const detail = block.detail;
  return (
    <section id="solve-challange-with-ai" className="rsw-bg-gray">
      <div className="container">
        <div className="row mb-0 mb-xl-4">
          <div className="col-xl-6">
            <Title html={block.title} className="text-center text-xl-start mb-3 mb-xl-0" />
          </div>
          <div className="col-xl-6">
            {detail?.aside ? <p className="text-center text-xl-start mb-3 mb-xl-0"><RichText html={detail.aside} /></p> : null}
          </div>
        </div>
        <div className="row g-5">
          <div className="col-12 col-lg-6">
            <div className="row g-4">
              {detail?.left?.map((item) => (
                <div className="col-12" key={item.description}>
                  <p className="text-center text-lg-start">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <div className="row g-4">
              {detail?.stats?.map((item) => (
                <div className="col-6 col-sm-4 col-lg-6" key={`${item.stat}-${item.statText}`}>
                  {item.stat ? <h2 className="primary-text fw-medium text-center text-lg-start">{item.stat}</h2> : null}
                  {item.statText || item.description ? <p className="text-center text-lg-start">{item.statText || item.description}</p> : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TeamSolutionSlider({ index, slides }: { index: number; slides: Packed[] }) {
  const swiperRef = useThemeSwiper(teamSolutionSwiper(index));
  return (
    <div className={`swiper-container swiper-tab-${index}`} ref={swiperRef}>
      <div className="swiper-wrapper">
        {slides.map((slide, slideIndex) =>
          slide.image?.url ? (
            <div className="swiper-slide" key={`${slide.image.url}-${slideIndex}`}>
              <img loading="lazy" decoding="async" src={slide.image.url} alt={slide.image.alt || ""} />
            </div>
          ) : null,
        )}
      </div>
      <div className="swiper-pagination" />
    </div>
  );
}

function TeamSolutions({ block }: { block: AiBlock }) {
  const tabs = block.detail?.tabs || [];
  const [active, setActive] = useState(0);
  return (
    <section id="every-team-solution-by-ai" className="rsw-bg-gray">
      <div className="container">
        <div className="row justify-content-center mb-3">
          <div className="col-lg-9">
            <Title html={block.title} className="text-center section-title-spacing" />
            {block.description ? <p className="text-center">{block.description}</p> : null}
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-sm-10">
            <div className="tabs-wrapper" role="tablist">
              {tabs.map((tab, index) => (
                <button
                  key={tab.title}
                  type="button"
                  className={`team-solution-tab-btn${index === active ? " active" : ""}`}
                  role="tab"
                  aria-selected={index === active}
                  data-team-tab={index}
                  onClick={() => setActive(index)}
                >
                  {tab.title}
                </button>
              ))}
            </div>
            {tabs.map((tab, index) => (
              <div key={`${tab.title}-panel`} className={`team-solution-tab-panel${index === active ? " active" : ""}`} data-team-panel={index}>
                <div className="panel-inner">
                  <div className="panel-left">
                    {tab.label ? <span className="card-label">{tab.label}</span> : null}
                    {tab.bottom ? <h4>{tab.bottom}</h4> : null}
                    {tab.tags?.length ? (
                      <div className="tag-row">
                        {tab.tags.map((tag) => (
                          <span className="tag" key={tag}>{tag}</span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                  <div className="panel-right">
                    <div className="slider-header">
                      {tab.sliderHeading ? <h4 {...htmlProps(tab.sliderHeading)} /> : null}
                      <div className="slider-nav">
                        <button type="button" className={`swiper-prev-${index}`} aria-label="Previous slide">
                          <svg viewBox="0 0 24 24">
                            <polyline points="15 18 9 12 15 6" />
                          </svg>
                        </button>
                        <button type="button" className={`swiper-next-${index}`} aria-label="Next slide">
                          <svg viewBox="0 0 24 24">
                            <polyline points="9 18 15 12 9 6" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    {tab.slides?.length ? <TeamSolutionSlider index={index} slides={tab.slides} /> : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Agentic({ block }: { block: AiBlock }) {
  return (
    <section id="agentic-workflow">
      {block.background?.url ? <img loading="lazy" decoding="async" src={block.background.url} alt={block.background.alt || ""} className="ai-service-vector-bg" /> : null}
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-6 mb-5">
            <Title html={block.title} className="text-center section-title-spacing" />
            {block.description ? <p className="text-center">{block.description}</p> : null}
          </div>
          <div className="col-12">
            <div className="image-wrapper text-center">
              {block.image?.url ? <img loading="lazy" decoding="async" src={block.image.url} alt={block.image.alt || ""} className="img-fluid" /> : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EnterpriseReady({ block }: { block: AiBlock }) {
  return (
    <section id="enterprise-ready-ai-workflows">
      {block.background?.url ? <img loading="lazy" decoding="async" src={block.background.url} alt="" className="ai-service-vector-bg" /> : null}
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 mb-5">
            {block.detail?.eyebrow ? <p className="text-center text-xl-start col-xl-6 mb-3">{block.detail.eyebrow}</p> : null}
            <div className="d-flex justify-content-between flex-xl-row flex-column align-items-center align-items-xl-end">
              <Title html={block.title} className="text-center text-xl-start col-xl-8 section-title-spacing" />
              <Btn text={block.buttons?.[0]?.text} url={block.buttons?.[0]?.url} className="primary-btn rounded-pill" />
            </div>
          </div>
          <div className="col-12">
            <div className="image-wrapper text-center">
              {block.image?.url ? <img loading="lazy" decoding="async" src={block.image.url} alt="" className="img-fluid" /> : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** ACF gallery dedupes IDs; pad to 1+3+5 pyramid (9) like the theme templates. */
function padPyramidIcons(icons: Packed[], target = 9): Packed[] {
  if (!icons.length) return icons;
  return Array.from({ length: target }, (_, index) => icons[index % icons.length]);
}

function EnterpriseGrade({ block }: { block: AiBlock }) {
  if (isTemplate(block, "generative-ai")) return <GenEnterpriseGrade block={block} />;
  const detail = block.detail;
  const workflow = block.variant === "grade_security_section";
  const pyramidLogos = padPyramidIcons(detail?.logos || []);
  return (
    <section id="enterprise-grade-security" className="rsw-bg-gray">
      <div className="container">
        {workflow && pyramidLogos.length ? (
          <div className="row grade-securitty-inner-card2 grade-security-logos-block row-gap-4 align-items-center">
            <div className="col-lg-5 col-md-12">
              <Pyramid icons={pyramidLogos} />
            </div>
            <div className="col-lg-7 col-md-12">
              <div className="inner-content">
                {detail?.asideTitle ? <h2 {...htmlProps(detail.asideTitle)} /> : null}
                {detail?.lead ? <p>{detail.lead}</p> : null}
                <Btn text={detail?.bannerText} url={detail?.bannerUrl} className="secondary-btn rounded-pill" />
              </div>
            </div>
          </div>
        ) : null}
        {workflow ? (
          <div className="grade-security-trust-block">
            <div className="row justify-content-center">
              <div className="col-12">
                {(detail?.eyebrow || block.eyebrow) ? <p className="text-center text-xl-start col-xl-6 mb-3">{detail?.eyebrow || block.eyebrow}</p> : null}
                <div className="d-flex justify-content-between flex-xl-row flex-column align-items-center align-items-xl-end">
                  <Title html={block.title} className="text-center text-xl-start col-xl-8 mb-3 mb-xl-0" />
                  <Btn text={block.buttons?.[0]?.text} url={block.buttons?.[0]?.url} className="primary-btn rounded-pill" />
                </div>
              </div>
            </div>
            {(detail?.rowTitle || detail?.cards?.length || detail?.stats?.length) ? (
              <div className="row row-gap-3">
                {detail?.rowTitle || detail?.cards?.length ? (
                  <div className="col-lg-6 col-md-12">
                    <div className="grade-securitty-inner-card">
                      <div className="card-head">
                        {detail?.rowTitle ? <h4 {...htmlProps(detail.rowTitle)} /> : null}
                        {detail?.rowText ? <p>{detail.rowText}</p> : null}
                        <Btn text={detail?.cardText} url={detail?.cardUrl} className="secondary-btn rounded-pill" />
                      </div>
                      {detail?.cards?.length ? (
                        <div className="card-bottom">
                          <div className="image-grid">
                            {detail.cards.map((logo) => (logo.image?.url ? <img loading="lazy" decoding="async" key={logo.image.url} src={logo.image.url} alt="" /> : null))}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                ) : null}
                {detail?.stats?.map((stat) => (
                  <div className="col-lg-3 col-md-6" key={`${stat.stat}-${stat.description}`}>
                    <div className="grade-securitty-inner-card">
                      <div className="card-head">
                        <p className="text-center">{stat.description || stat.title}</p>
                      </div>
                      <div className="card-bottom text-center">
                        <h2 className="fw-normal">{stat.stat}</h2>
                        <p>{stat.statText}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          <>
            <div className="row justify-content-center">
              <div className="col-12">
                {(detail?.eyebrow || block.eyebrow) ? <p className="text-center text-xl-start col-xl-6 mb-3">{detail?.eyebrow || block.eyebrow}</p> : null}
                <div className="d-flex justify-content-between flex-xl-row flex-column align-items-center align-items-xl-end">
                  <Title html={block.title} className="text-center text-xl-start col-xl-8 section-title-spacing" />
                  <Btn text={block.buttons?.[0]?.text} url={block.buttons?.[0]?.url} className="primary-btn rounded-pill" />
                </div>
              </div>
            </div>
            <div className="row my-5 row-gap-3">
              {detail?.leadTitle ? (
                <div className="col-lg-6 col-md-12">
                  <div className="grade-securitty-inner-card">
                    <div className="card-head">
                      <h4 {...htmlProps(detail.leadTitle)} />
                      <Btn text={detail?.cardText} url={detail?.cardUrl} className="secondary-btn rounded-pill" />
                    </div>
                    {detail.logos?.length ? (
                      <div className="card-bottom">
                        <div className="image-grid">
                          {detail.logos.map((logo) =>
                            logo.image?.url ? <img loading="lazy" decoding="async" key={logo.image.url} src={logo.image.url} alt={logo.image.alt || ""} /> : null,
                          )}
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
              ) : null}
              {detail?.stats?.map((stat) => (
                <div className="col-lg-3 col-md-6" key={`${stat.stat}-${stat.description}`}>
                  <div className="grade-securitty-inner-card">
                    <div className="card-head">
                      <p className="text-center">{stat.description || stat.title}</p>
                    </div>
                    <div className="card-bottom text-center">
                      <h2 className="fw-normal">{stat.stat}</h2>
                      <p>{stat.statText}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {detail?.icons?.length || detail?.asideTitle ? (
              <div className="row grade-securitty-inner-card2 mx-1 row-gap-4">
                <div className="col-xl-5 col-lg-6 col-md-12">
                  <Pyramid icons={detail?.icons || []} />
                </div>
                <div className="col-xl-7 col-lg-6 col-md-12">
                  <div className="inner-content">
                    {detail?.asideTitle ? <h2 {...htmlProps(detail.asideTitle)} /> : null}
                    {detail?.banner ? <p>{detail.banner}</p> : null}
                    <Btn text={detail?.bannerText} url={detail?.bannerUrl} className="secondary-btn rounded-pill" />
                  </div>
                </div>
              </div>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
}

function WhyMulti({ block }: { block: AiBlock }) {
  return (
    <section id="why-multi-agent-section" className="rsw-bg-gray">
      <div className="container">
        <div className="row justify-content-center mb-4">
          <div className="col-12 text-center">
            <Title html={block.title} className="section-title-spacing" />
          </div>
        </div>
        <div className="row row-gap-3">
          {block.detail?.cards?.map((card) => {
            const left = card.type === "left";
            return (
              <div key={card.title} className={left ? "d-none d-lg-block col-lg-4" : "col-lg-8"}>
                <div className={`multi-agent-card ${left ? "rsw-bg-white" : "rsw-bg-dark"}`}>
                  <div className="icon-wrapper">
                    {card.image?.url ? <img loading="lazy" decoding="async" src={card.image.url} alt="" className="icon" /> : null}
                  </div>
                  <div className="content-wrapper">
                    <h4>{left ? <del>{card.title}</del> : card.title}</h4>
                    <p>{card.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SolveWork({ block }: { block: AiBlock }) {
  const stats = block.detail?.stats || [];
  // Local WP sometimes returns this block with empty fields — skip the blank shell.
  if (!block.title && stats.length === 0) return null;
  const narrow = !isTemplate(block, "generative-ai");
  const spaced = isTemplate(block, "multi-agent");
  return (
    <section id="solve-work-challanges" className="new-index-page rsw-bg-gray">
      <div className="container">
        <div className="content-wrapper rsw-bg-white">
          <div className="row justify-content-center mb-3 mb-md-4 mb-lg-5">
            <div className={narrow ? "col-lg-9 col-xl-6" : "col-lg-9"}>
              <Title html={block.title} className={spaced ? "text-center section-title-spacing" : "text-center"} />
            </div>
          </div>
          <div className="row row-gap-2">
            {stats.map((item) => (
              <div className="col-md-6 col-xl-3 solve-work-challanges-items" key={`${item.stat}-${item.description}`}>
                <div className="inner-wrapper">
                  <h2 className="primary-text">{item.stat}</h2>
                  <p>{item.description || item.statText}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Traditional({ block }: { block: AiBlock }) {
  return (
    <section id="traditional-automation" className="rsw-bg-gray">
      <div className="container">
        <div className="inner-wrapper">
          {block.background?.url ? <img loading="lazy" decoding="async" src={block.background.url} alt="" className="traditional-automation-bg-image" /> : null}
          <div className="row align-items-center row-gap-3">
            <div className="col-xl-6 col-lg-5 text-center">
              <Title html={block.title} className="section-title-spacing" />
              {block.description ? <p>{block.description}</p> : null}
            </div>
            <div className="col-xl-6 col-lg-7">
              <div className="row row-gap-3">
                {block.detail?.stats?.map((item) => (
                  <div className="col-6" key={`${item.stat}-${item.description}`}>
                    <div className="traditional-automation-item">
                      <h2 className="primary-text">{item.stat}</h2>
                      <p>{item.description}</p>
                    </div>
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

function CoreTech({ block }: { block: AiBlock }) {
  return (
    <section id="core-tech-functionality">
      {block.background?.url ? <img loading="lazy" decoding="async" src={block.background.url} alt="" className="core-tech-bg" /> : null}
      <div className="container">
        <div className="row mb-4">
          <div className="col-12 text-light text-center text-lg-start">
            <Title html={block.title} className="section-title-spacing" />
            {block.description ? <p className="col-lg-7 text-light">{block.description}</p> : null}
          </div>
        </div>
        <div className="row row-gap-3">
          {block.detail?.cards?.map((card) => (
            <div className="col-md-6" key={card.title}>
              <div className="core-tech-card">
                <div className="icon-wrapper">{card.image?.url ? <img loading="lazy" decoding="async" src={card.image.url} alt="" /> : null}</div>
                <div className="content-wrapper">
                  <h4 {...htmlProps(card.title)} />
                  <p>{card.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SolveEvery({ block }: { block: AiBlock }) {
  if (isTemplate(block, "generative-ai")) return <GenSolveEvery block={block} />;
  const imageFirst = block.detail?.position === "right";
  const copy = (
    <div className="col-md-6 content-details">
      <Title html={block.title} />
      {block.description ? <p>{block.description}</p> : null}
      <ul className="custom-list">
        {block.detail?.items?.map((item) => (
          <li key={item.title || item.description}>{item.title || item.description}</li>
        ))}
      </ul>
      <Btn text={block.buttons?.[0]?.text} url={block.buttons?.[0]?.url} className="primary-btn" />
    </div>
  );
  const picture = (
    <div className="col-md-6">
      <div className="image-wrapper">{block.image?.url ? <img loading="lazy" decoding="async" src={block.image.url} alt="" /> : null}</div>
    </div>
  );
  return (
    <section id="solve-evry-challanges" className="new-index-page rsw-bg-gray">
      <div className="container">
        <div className="row align-items-center row-gap-3">
          {imageFirst ? picture : copy}
          {imageFirst ? copy : picture}
        </div>
      </div>
    </section>
  );
}

function SolveFeatures({ block }: { block: AiBlock }) {
  const imageFirst = block.detail?.position === "right";
  const picture = (
    <div className="col-md-6 d-none d-md-block">
      <div className="image-wrapper">{block.image?.url ? <img loading="lazy" decoding="async" src={block.image.url} alt="" /> : null}</div>
    </div>
  );
  const copy = (
    <div className={`col-md-6${imageFirst ? " mb-4 mb-md-0" : ""}`}>
      <Title html={block.title} className="section-title-spacing" />
      <div className="content-wrapper section-title-spacing">
        {block.detail?.cards?.map((card) => (
          <div className="content-wrapper-inner" key={card.title}>
            <div className="image-div">{card.image?.url ? <img loading="lazy" decoding="async" src={card.image.url} alt="" /> : null}</div>
            <div className="content-text">
              <h4 {...htmlProps(card.title)} />
              <p>{card.description}</p>
            </div>
          </div>
        ))}
      </div>
      <Btn text={block.buttons?.[0]?.text} url={block.buttons?.[0]?.url} className="primary-btn" />
    </div>
  );
  return (
    <section id="solve-evry-challanges" className="new-index-page rsw-bg-gray">
      <div className="container">
        <div className="row align-items-center row-gap-3">
          {imageFirst ? picture : null}
          {copy}
          {imageFirst ? null : picture}
        </div>
      </div>
    </section>
  );
}

function Seamless({ block }: { block: AiBlock }) {
  const cards = [...(block.detail?.cards || []), ...(block.detail?.cards || []), ...(block.detail?.cards || [])];
  return (
    <section id="seamless-integration-section" className="rsw-bg-white">
      <div className="container">
        <div className="row mb-4">
          <div className="col-12 text-center text-lg-start">
            <Title html={block.title} className="section-title-spacing" />
            {block.description ? <p className="col-lg-7">{block.description}</p> : null}
          </div>
        </div>
      </div>
      <div className="marquee">
        <div className="gradient-left" />
        <div className="marquee-track">
          {cards.map((card, index) => (
            <div className="sliding-card" key={`${card.title}-${index}`}>
              <div className="image-wrapper">{card.image?.url ? <img loading="lazy" decoding="async" src={card.image.url} alt="" /> : null}</div>
              <div className="text-wrapper">
                <h5 {...htmlProps(card.title)} />
                <p>{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function IntegrationScale({ block }: { block: AiBlock }) {
  const detail = block.detail;
  return (
    <section id="integration-and-scalability-section">
      <div className="container">
        <div className="row row-gap-4">
          <div className="col-md-6">
            <div className="integration-and-scalability-content">
              {detail?.leadLabel ? <h4 className="primary-text">{detail.leadLabel}</h4> : null}
              {detail?.leadTitle ? <h2 {...htmlProps(detail.leadTitle)} /> : null}
              {detail?.lead ? <p>{detail.lead}</p> : null}
              <ul className="custom-list">
                {detail?.items?.map((item) => (
                  <li key={item.title || item.description}>{item.title || item.description}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="col-md-6">
            <div className="integration-and-scalability-content">
              {detail?.asideLabel ? <h4 className="primary-text">{detail.asideLabel}</h4> : null}
              {detail?.asideTitle ? <h2 {...htmlProps(detail.asideTitle)} /> : null}
              {detail?.aside ? <p>{detail.aside}</p> : null}
              <div className="scalability-list">
                {detail?.cards?.map((card) => (
                  <div className="scalability-item" key={card.title || card.description}>
                    <div className="image-div">{card.image?.url ? <img loading="lazy" decoding="async" src={card.image.url} alt="" /> : null}</div>
                    <p>{card.description || card.title}</p>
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

function GenServices({ block }: { block: AiBlock }) {
  const tabs = block.detail?.tabs || [];
  const [active, setActive] = useState(0);
  return (
    <section id="gen-ai-dev-service-section" className="new-index-page rsw-bg-gray">
      <div className="container">
        <div className="row justify-content-center mb-3">
          <div className="col-lg-10 col-xl-8">
            <Title html={block.title} className="text-center section-title-spacing" />
            {block.description ? <p className="text-center">{block.description}</p> : null}
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div id="gen-ai-dev-service-section-tabs-wrapper">
              {tabs.map((tab, index) => (
                <button id="gen-ai-dev-service-section-tab" key={tab.title} type="button" className={`service-tab${index === active ? " active" : ""}`} data-service-id={`service-${index}`} onClick={() => setActive(index)}>
                  <h4 id="gen-ai-dev-service-section-tab-text" {...htmlProps(tab.title)} />
                </button>
              ))}
            </div>
            <div id="gen-ai-dev-service-section-content-wrapper">
              {tabs.map((tab, index) => (
                <div key={`${tab.title}-content`} className={`gen-ai-dev-service-section-content${index === active ? " active" : ""}`} data-service-id={`service-${index}`}>
                  <div className="gen-ai-dev-service-section-image-container">
                    {tab.image?.url ? <img loading="lazy" decoding="async" className="gen-ai-dev-service-section-image" src={tab.image.url} alt={tab.title || ""} /> : null}
                  </div>
                  <div id="gen-ai-dev-service-section-card-content-container">
                    <h4 {...htmlProps(tab.title)} />
                    <p>{tab.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <GenServiceCards tabs={tabs} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Expertise({ block }: { block: AiBlock }) {
  const dark = block.className?.includes("rsw-bg-dark") || block.detail?.theme === "dark";
  return (
    <section id="our-expertise-section" className={block.className}>
      <div className="container">
        <div className="row mb-5">
          <div className="col-12">
            <div className="inner-content">
              <Title html={block.title} className="section-title-spacing" />
              {block.description ? <p>{block.description}</p> : null}
            </div>
          </div>
        </div>
        <div className="row row-gap-3 justify-content-center">
          {block.detail?.cards?.map((card) => (
            <div className="col-6 col-md-4 col-xl-3" key={card.title}>
              <div className="ai-agent-card">
                <div className="img-wrapper">{card.image?.url ? <img loading="lazy" decoding="async" src={card.image.url} alt="" /> : null}</div>
                <div className="ai-agent-info">
                  <h5 {...htmlProps(card.title)} />
                  {!dark && card.description ? <p>{card.description}</p> : null}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tailored({ block }: { block: AiBlock }) {
  return (
    <section id="tailored-solutions-section" className="new-index-page rsw-bg-gray">
      <div className="container">
        <div className="row mb-5">
          <div className="col-12">
            <div className="inner-content">
              <Title html={block.title} className="section-title-spacing" />
              {block.description ? <p>{block.description}</p> : null}
            </div>
          </div>
        </div>
        <div className="solution-tailored-grid">
          {block.detail?.cards?.map((card) => (
            <div key={card.title}>
              <div className="solution-tailored-card" style={{ background: `linear-gradient(180deg, ${card.startColor || "#212529"} 0%, ${card.endColor || "#fc3342"} 100%)` }}>
                <div className="solution-tailored-card-content">
                  <h6>{card.label || "AI Solutions"}</h6>
                  <h4 {...htmlProps(card.title)} />
                  {card.bottom ? <h6 className="fw-normal">{card.bottom}</h6> : null}
                </div>
                <a href={hrefFor(card.url)} className="secondary-btn rounded-pill solution-tailored-card-link">
                  <i className="fa-solid fa-arrow-right" />
                </a>
                {card.image?.url ? <img loading="lazy" decoding="async" src={card.image.url} alt="" /> : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BusinessChallenges({ block }: { block: AiBlock }) {
  return (
    <section id="solve-business-challanges" className="new-index-page rsw-bg-gray">
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div className="col-lg-9">
            <Title html={block.title} className="text-center section-title-spacing" />
            {block.description ? <p className="text-center">{block.description}</p> : null}
          </div>
        </div>
        <div className="row bg-dark rounded-4 overflow-hidden">
          <div className="col-lg-6 col-xl-4 p-0">
            <div className="image-wrapper">{block.image?.url ? <img loading="lazy" decoding="async" src={block.image.url} alt="" /> : null}</div>
          </div>
          <div className="col-lg-6 col-xl-8">
            <div className="content-wrapper">
              <div className="content-wrapper-grid">
                {block.detail?.cards?.map((card) => (
                  <div className="content-wrapper-grid-inner" key={card.title}>
                    <div className="image-div" style={card.image?.url ? { backgroundImage: `url('${card.image.url}')` } : undefined} />
                    <div className="content-text">
                      <h5 {...htmlProps(card.title)} />
                      <p>{card.description}</p>
                    </div>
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

function AiDevPanelSlider({ index, slides }: { index: number; slides: Packed[] }) {
  const swiperRef = useThemeSwiper(aiDevSwiper(index), slides.length > 0);
  return (
    <div className={`swiper-container ai-dev-swiper-${index} overflow-hidden`} ref={swiperRef}>
      <div className="swiper-wrapper">
        {slides.map((slide, slideIndex) => (
          <div className="swiper-slide" key={`${slide.title}-${slideIndex}`}>
            <div className="ai-dev-slide-inner">
              <div className="ai-dev-slider-col">
                {slide.image?.url ? <img loading="lazy" decoding="async" src={slide.image.url} alt={slide.image.alt || slide.title || ""} className="img-fluid rounded-3 w-100" /> : null}
              </div>
              <div className="ai-dev-text-col">
                {slide.title ? <h4 className="section-title-spacing" {...htmlProps(slide.title)} /> : null}
                {slide.description ? <p>{slide.description}</p> : null}
                {slide.urlText && slide.url ? (
                  <a href={hrefFor(slide.url)} className="primary-btn mt-3">
                    {slide.urlText} <i className="fa-solid fa-arrow-right ms-1" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Tab labels use `||` for line breaks, as in the theme. */
function lineBreaks(text = "") {
  return text.split("||").map((part, index) => (
    <span key={index}>
      {index > 0 ? <br /> : null}
      {part}
    </span>
  ));
}

function AiAgentServices({ block }: { block: AiBlock }) {
  const tabs = block.detail?.tabs || [];
  const [active, setActive] = useState(0);
  // Local WP sometimes returns this block with empty fields — skip the blank shell.
  if (!block.title && tabs.length === 0) return null;
  return (
    <section id="ai-agent-development-services" className="rsw-bg-dark">
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div className="col-12">
            <Title html={block.title} className="text-center text-lg-start text-white section-title-spacing" />
            {block.description ? <p className="text-center text-lg-start text-white-50">{block.description}</p> : null}
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="ai-dev-tabs-wrapper" role="tablist">
              {tabs.map((tab, index) => (
                <button
                  key={tab.title}
                  type="button"
                  role="tab"
                  className={`ai-dev-tab-btn${index === active ? " active" : ""}`}
                  aria-selected={index === active}
                  data-ai-tab={index}
                  onClick={() => setActive(index)}
                >
                  {tab.image?.url ? (
                    <span>
                      <img loading="lazy" decoding="async" src={tab.image.url} alt={tab.image.alt || "icon"} style={{ width: 40, filter: "brightness(0) invert(1)" }} />
                    </span>
                  ) : null}
                  {lineBreaks(tab.title)}
                </button>
              ))}
            </div>
            <div className="ai-dev-panels-container">
              {tabs.map((tab, index) => (
                <div key={`${tab.label}-panel`} className={`ai-dev-tab-panel${index === active ? " active" : ""}`} data-ai-panel={index}>
                  <div className="ai-dev-panel-inner">
                    <div className="ai-dev-panel-header">
                      <h4>{tab.label || tab.title}</h4>
                      <div className="ai-dev-slider-nav">
                        <button type="button" className={`ai-dev-prev-${index}`} aria-label="Previous">
                          <i className="fa-solid fa-chevron-left" />
                        </button>
                        <button type="button" className={`ai-dev-next-${index}`} aria-label="Next">
                          <i className="fa-solid fa-chevron-right" />
                        </button>
                      </div>
                    </div>
                    <div className="ai-dev-panel-body">
                      <AiDevPanelSlider index={index} slides={tab.slides || []} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CustomAgents({ block }: { block: AiBlock }) {
  return (
    <section id="custom-ai-agent-development" className="rsw-bg-gray">
      <div className="container">
        <div className="row align-items-center mb-5">
          <div className="col-lg-6">
            <Title html={block.title} className="section-title-spacing" />
          </div>
          <div className="col-lg-6">
            {block.description ? <p className="custom-ai-section-desc">{block.description}</p> : null}
          </div>
        </div>
        <div className="custom-ai-card-grid">
          {block.detail?.cards?.map((card) => (
            <div className="custom-ai-card" key={card.title}>
              <p>{card.title}</p>
              {card.image?.url ? <img loading="lazy" decoding="async" src={card.image.url} alt="" className="custom-ai-card-hover-img" /> : null}
              <div className="custom-ai-card-stat">
                <h3>{card.stat}</h3>
                <p>{card.statText || card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Horizontal({ block }: { block: AiBlock }) {
  return (
    <section id="horizontal-scoll" className="rsw-bg-dark">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="horiz-title-block">
              <Title html={block.title} className="text-light section-title-spacing" />
              <div className="horiz-section-header">
                <p className="text-light mb-0">{block.description}</p>
                <div className="horiz-slider-nav">
                  <button type="button" className="horiz-prev" aria-label="Previous">
                    <i className="fa-solid fa-chevron-left" />
                  </button>
                  <button type="button" className="horiz-next" aria-label="Next">
                    <i className="fa-solid fa-chevron-right" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="horizontal-scoll-wrapper horiz-swiper">
        <div className="horizontal swiper-wrapper">
          {block.detail?.cards?.map((card) => (
            <div className="swiper-slide" key={card.title}>
              <div className="card">
                <div className="card-inner-wrapper">
                  <div className="image-wrapper">{card.image?.url ? <img loading="lazy" decoding="async" src={card.image.url} alt="agent-for-business-function" className="w-100" /> : null}</div>
                  <div className="content-wrapper">
                    <h4 className="section-title-spacing" {...htmlProps(card.title)} />
                    <p>{card.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Problem({ block }: { block: AiBlock }) {
  return (
    <section id="ai-wf-problem" className="new-index-page rsw-bg-gray">
      <div className="container">
        <div className="row align-items-end row-gap-3">
          <div className="col-lg-6">
            {block.detail?.eyebrow ? <p className="mb-2">{block.detail.eyebrow}</p> : null}
            <h2>
              <RichText html={block.title || ""} /> <span className="ai-wf-title-muted">{block.detail?.muted}</span>
            </h2>
          </div>
          <div className="col-lg-6">{block.description ? <p>{block.description}</p> : null}</div>
        </div>
        <div className="row g-0 mt-5 ai-wf-stats">
          {block.detail?.stats?.map((item) => (
            <div className="col-md-6 col-xl-3" key={`${item.stat}-${item.description}`}>
              <div className="ai-wf-stat">
                <h2 className="primary-text">{item.stat}</h2>
                <p>{item.description || item.statText}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks({ block }: { block: AiBlock }) {
  const cards = block.detail?.cards || [];
  const columns = [cards.filter((_, index) => index % 2 === 0), cards.filter((_, index) => index % 2 === 1)];
  return (
    <section id="ai-wf-how-it-works" className="new-index-page rsw-bg-gray">
      <div className="container">
        <div className="row align-items-center row-gap-4">
          <div className="col-lg-5">
            {block.detail?.eyebrow ? <p className="mb-2">{block.detail.eyebrow}</p> : null}
            <Title html={block.title} className="section-title-spacing" />
            {block.description ? <p>{block.description}</p> : null}
          </div>
          <div className="col-lg-7 ps-xl-5">
            <div className="row row-gap-3">
              {columns.map((column, index) => (
                <div className="col-md-6 ai-wf-stage-col" key={index}>
                  {column.map((card) => (
                    <div className={`ai-wf-stage-card${card.expanded ? " is-expanded" : ""}`} key={card.title}>
                      <h4 {...htmlProps(card.title)} />
                      <p>{card.description}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Same dashed connectors as commonIndustrySection() when ACF gallery is empty. */
function industryConnectorUrls(seedUrl?: string, connectors?: string[]) {
  if (connectors?.length) return connectors;
  let base = (process.env.NEXT_PUBLIC_WORDPRESS_URL ?? "http://localhost/rsw-web").replace(/\/$/, "");
  if (seedUrl) {
    try {
      const parsed = new URL(seedUrl);
      const cut = parsed.pathname.indexOf("/wp-content/");
      if (cut >= 0) base = `${parsed.origin}${parsed.pathname.slice(0, cut)}`;
    } catch {
      /* keep env base */
    }
  }
  return [1, 2, 3].map((n) => `${base}/wp-content/uploads/2026/08/ai-workflow-connector-${n}.svg`);
}

function Industry({ block }: { block: AiBlock }) {
  const tabs = block.detail?.tabs || [];
  const [active, setActive] = useState(0);
  return (
    <section id="ai-wf-industry" className="rsw-bg-dark">
      <div className="container">
        <div className="row justify-content-center text-center">
          <div className="col-lg-10 col-xl-8">
            <Title html={block.title} className="text-white section-title-spacing" />
            {block.description ? <p className="text-white-50">{block.description}</p> : null}
          </div>
        </div>
        <div className="row justify-content-center row-gap-3 ai-wf-industry-tabs" role="tablist">
          {tabs.map((tab, index) => (
            <div className="col-md-6 col-xl-3" key={tab.title}>
              <button
                type="button"
                role="tab"
                className={`ai-wf-industry-tab text-white${index === active ? " active" : ""}`}
                aria-selected={index === active}
                data-industry-tab={index}
                onClick={() => setActive(index)}
              >
                <RichText html={tab.title || ""} />
              </button>
            </div>
          ))}
        </div>
      </div>
      {tabs.length ? (
        <div className="ai-wf-industry-panels">
          {tabs.map((tab, index) => {
            const connectors = industryConnectorUrls(tab.image?.url, tab.connectors);
            return (
              <div className={`ai-wf-industry-panel${index === active ? " active" : ""}`} data-industry-panel={index} key={`${tab.title}-panel`}>
                <div className="container">
                  <div className="row align-items-start row-gap-4">
                    <div className="col-lg-6">
                      <div className="ai-wf-industry-intro">
                        <h3 className="text-white section-title-spacing">
                          <RichText html={tab.label || tab.bottom || ""} />
                        </h3>
                        <RichParagraph html={tab.description || ""} className="text-white-50" />
                      </div>
                      {tab.slides?.length ? (
                        <div className="ai-wf-industry-steps">
                          {tab.slides.map((step, stepIndex) => (
                            <div className="ai-wf-industry-step" key={`${step.description}-${stepIndex}`}>
                              <img loading="lazy" decoding="async" src={connectors[stepIndex % connectors.length]} alt="" className="ai-wf-step-line" />
                              <RichParagraph html={step.description || step.title || ""} className="text-white-50" />
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                    <div className="col-lg-6 ai-wf-industry-visual">
                      {tab.image?.url ? <img loading="lazy" decoding="async" src={tab.image.url} alt={tab.image.alt || ""} /> : null}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}

function Software({ block }: { block: AiBlock }) {
  return (
    <section id="ai-wf-software" className="new-index-page rsw-bg-gray">
      <div className="container">
        <div className="row align-items-end row-gap-3">
          <div className="col-lg-6">
            <Title html={block.title} />
          </div>
          <div className="col-lg-6">
            {block.description ? <p className="section-title-spacing">{block.description}</p> : null}
            <Btn text={block.buttons?.[0]?.text} url={block.buttons?.[0]?.url} className="primary-btn" />
          </div>
        </div>
        <div className="row g-0 mt-5 ai-wf-software-grid row-gap-3">
          {block.detail?.cards?.map((card) => (
            <div className="col-md-6 col-xl-4" key={card.title}>
              <div className="ai-wf-software-card">
                {card.number ? <span className="ai-wf-card-number">{card.number}</span> : null}
                <h4 {...htmlProps(card.title)} />
                <p>{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Diagram({ block }: { block: AiBlock }) {
  return (
    <section id="ai-wf-workflow-diagram" className="new-index-page">
      {block.background?.url ? <img loading="lazy" decoding="async" src={block.background.url} alt="" className="ai-wf-workflow-diagram-bg" /> : null}
      <div className="container">
        <div className="row align-items-end row-gap-3">
          <div className="col-lg-6">
            {block.detail?.eyebrow ? <p className="mb-2">{block.detail.eyebrow}</p> : null}
            <h2>
              <RichText html={block.title || ""} /> {block.detail?.muted ? <span className="ai-wf-title-muted">{block.detail.muted}</span> : null}
            </h2>
          </div>
          <div className="col-lg-6">{block.description ? <p>{block.description}</p> : null}</div>
        </div>
        <div className="row justify-content-center mt-5">
          <div className="col-xl-10">{block.image?.url ? <img loading="lazy" decoding="async" src={block.image.url} className="img-fluid w-100" alt={block.image.alt || ""} /> : null}</div>
        </div>
      </div>
    </section>
  );
}

function McpSplit({ block }: { block: AiBlock }) {
  return (
    <section id={block.id} className={block.className}>
      <div className="container">
        <div className="row align-items-center mb-5">
          <div className="col-lg-6 mb-md-0 mb-4">
            <Title html={block.title} className="text-center text-lg-start" />
          </div>
          <div className="col-lg-6">{block.description ? <p className="text-center text-lg-start">{block.description}</p> : null}</div>
        </div>
        <div className="row align-items-center">
          <div className="col-md-6 mb-md-0 mb-4">
            <div className="image-wrapper">
              {block.image?.url ? <img loading="lazy" decoding="async" id="mcpMainImage" src={block.image.url} alt={block.image.alt || "main image"} /> : null}
            </div>
          </div>
          <div className="col-md-6">
            <div className="content-wrapper">
              {block.detail?.cards?.map((card) => (
                <div className="content-details" data-image={block.image?.url || ""} key={card.title}>
                  {card.image?.url ? <img loading="lazy" decoding="async" src={card.image.url} alt={card.image.alt || ""} className="icon" /> : null}
                  {/* Image is static across cards — keep every title bold/active */}
                  <h5 className="active" {...htmlProps(card.title)} />
                  <p>{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const MCP_HELP_HIGHLIGHT = "Rainstream's MCP service";

function McpHelp({ block }: { block: AiBlock }) {
  const [before, after] = (block.title || "").split(MCP_HELP_HIGHLIGHT);
  return (
    <section id="let-us-help-new-mcp" className="rsw-bg-dark">
      <div className="container">
        <div className="row">
          <div className="col-lg-9 mb-4">
            <h3 className="text-center text-lg-start">
              <RichText html={before} />
              {after !== undefined ? (
                <>
                  <span className="primary-text">{MCP_HELP_HIGHLIGHT}</span>
                  <RichText html={after} />
                </>
              ) : null}
            </h3>
          </div>
        </div>
        <div className="row g-3">
          {block.detail?.cards?.map((card, index) => (
            <div className={`col-lg-${Math.max(6, 10 - index * 2)}`} key={card.title}>
              <div className="let-us-help-list">
                <RichParagraph html={card.title || card.description || ""} className="text-center text-lg-start" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function McpDiagram({ block }: { block: AiBlock }) {
  return (
    <section id="mcp-protocol-section" className="mcp-section rsw-bg-gray">
      <div className="container">
        <div className="diagram">
          <div className="core">{block.title}</div>
          {block.detail?.cards?.map((card) => (
            <div className="box" id={card.boxId || undefined} key={card.title}>
              <h5 {...htmlProps(card.title)} />
              <p>{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function McpBenefits({ block }: { block: AiBlock }) {
  return (
    <section id="grow-solution-section" className="new-mcp-page rsw-bg-gray">
      <div className="container">
        <div className="row">
          <div className="col-12 mt-5">
            <div className="services-inner">
              <div className="tabs-col" id="tabsCol">
                <Title html={block.title} className="text-center text-lg-start" />
                {block.detail?.left?.map((item) => (
                  <p className="text-center text-lg-start" key={item.description}>{item.description}</p>
                ))}
              </div>
              <div className="panels-col" id="panelsCol">
                {block.detail?.cards?.map((card, index) => (
                  <div className="panel" id={`panel-${index}`} key={card.title}>
                    <div className="panel-body">
                      <h4 className="text-center text-lg-start" {...htmlProps(card.title)} />
                      <p className="text-center text-lg-start">{card.description}</p>
                    </div>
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

function McpMatter({ block }: { block: AiBlock }) {
  return (
    <section id="why-mcp-matter" className="rsw-bg-gray">
      <div className="container">
        <div className="row">
          <div className="col-12 mb-4">
            <Title html={block.title} className="m-0 text-center text-lg-start" />
            {block.description ? <p className="my-4 text-center text-lg-start">{block.description}</p> : null}
          </div>
        </div>
        <div className="row g-4 mb-4">
          {block.detail?.cards?.map((card) => (
            <div className="col-md-6" key={card.title}>
              <div className="why-mcp-matter-card">
                <div className="why-mcp-matter-title">
                  {card.image?.url ? <img loading="lazy" decoding="async" src={card.image.url} alt="title-image" /> : null}
                  <h5 {...htmlProps(card.title)} />
                </div>
                <p>{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function McpApproach({ block }: { block: AiBlock }) {
  return (
    <section id="our-approach-section" className="mcp-page-section rsw-bg-gray">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9 section-title-spacing text-center">
            <h2 className="section-title-spacing">
              <strong><RichText html={block.title || ""} /></strong>
            </h2>
            {block.description ? <p>{block.description}</p> : null}
          </div>
        </div>
        <div className="row px-lg-5">
          <div className="col-12 px-lg-5">
            <ul className="p-0">
              {block.detail?.cards?.map((card, index) => (
                <li key={card.title}>
                  <div className="excuation-main">
                    <p className="cunt">{String(index + 1).padStart(2, "0")}</p>
                    <div className="excuation-img">{card.image?.url ? <img loading="lazy" decoding="async" src={card.image.url} alt="" /> : null}</div>
                    <div className="excuation-text">
                      <h4 {...htmlProps(card.title)} />
                      <p>{card.description}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChooseMcp({ block }: { block: AiBlock }) {
  return (
    <section id="why-choose-rainstream-new-mcp" className="rsw-bg-dark">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5 mb-4 mb-lg-0">
            <div className="hero-title">
              <Title html={block.title} className="text-center text-lg-start section-title-spacing" />
              {block.description ? <p className="text-center text-lg-start">{block.description}</p> : null}
            </div>
          </div>
          <div className="col-lg-7">
            <div className="row g-3 g-lg-4">
              {block.detail?.cards?.map((card) => (
                <div className="col-md-6" key={card.title}>
                  <div className="why-choose-rainstream-new-mcp-list">
                    {card.image?.url ? <img loading="lazy" decoding="async" src={card.image.url} alt={card.image.alt || "icon"} className="icon" /> : null}
                    <RichText html={card.title || card.description || ""} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function VoiceHowItWorks({ block }: { block: AiBlock }) {
  const cards = block.detail?.cards || [];
  return (
    <section id="ai-voice-how-it-works" className={block.className || "rsw-bg-gray"}>
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            <Title html={block.title} className="mb-2" />
            {block.description ? <p>{block.description}</p> : null}
          </div>
        </div>
        {cards.length ? (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xxl-5 g-4 mt-4">
            {cards.map((card, index) => (
              <div className="col" key={`${card.title}-${index}`}>
                <div className="ai-voice-step-card">
                  {card.image?.url ? <img loading="lazy" decoding="async" src={card.image.url} alt={card.image.alt || ""} /> : null}
                  <h4 {...htmlProps(card.title || "")} />
                  {card.description ? <p>{card.description}</p> : null}
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function VoiceCases({ block }: { block: AiBlock }) {
  const cards = block.detail?.cards || [];
  const swiperRef = useThemeSwiper(aiVoiceCaseSwiper, cards.length > 0);
  return (
    <section id="ai-voice-cases" className={block.className || "rsw-bg-gray"}>
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            {block.eyebrow ? <p className="mb-2">{block.eyebrow}</p> : null}
            <Title html={block.title} />
          </div>
        </div>
        {cards.length ? (
          <div className="swiper ai-voice-case-swiper mt-5" ref={swiperRef}>
            <div className="swiper-wrapper">
              {cards.map((card, index) => (
                <div className="swiper-slide" key={`${card.title}-${index}`}>
                  <div className="ai-voice-case-card">
                    <div className="ai-voice-case-body">
                      <div className="ai-voice-case-info">
                        <h3 {...htmlProps(card.title || "")} />
                        {card.description ? <p>{card.description}</p> : null}
                        {card.label ? <p className="fw-medium text-dark">{card.label}</p> : null}
                        {card.tags?.length ? (
                          <ul className="ai-voice-case-list">
                            {card.tags.map((tag) => (
                              <li key={tag}>{tag}</li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                      <div className="ai-voice-case-results">
                        <p className="fw-medium">Results:</p>
                        {card.slides?.length ? (
                          <div className="ai-voice-result-grid">
                            {card.slides.map((result, resultIndex) => (
                              <div className="ai-voice-result-card" key={`${result.stat}-${resultIndex}`}>
                                <h4 className="primary-text">{result.stat}</h4>
                                <p>{result.description || result.statText}</p>
                              </div>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
        <div className="ai-voice-case-arrows">
          <button type="button" className="arrow-btn ai-voice-case-prev" aria-label="Previous example">
            <i className="fa-solid fa-chevron-left" />
          </button>
          <button type="button" className="arrow-btn ai-voice-case-next" aria-label="Next example">
            <i className="fa-solid fa-chevron-right" />
          </button>
        </div>
      </div>
    </section>
  );
}

function VoiceWhy({ block }: { block: AiBlock }) {
  const cards = block.detail?.cards || [];
  return (
    <section id="ai-voice-why" className={block.className || "rsw-bg-dark"}>
      <div className="container">
        <div className="row row-gap-4">
          <div className="col-lg-6">
            <Title html={block.title} className="text-white" />
          </div>
          <div className="col-lg-6 d-flex flex-column justify-content-between">
            {block.description ? <p className="text-white-50 section-title-spacing">{block.description}</p> : null}
            <Btn text={block.buttons?.[0]?.text} url={block.buttons?.[0]?.url} className="primary-btn" />
          </div>
        </div>
        {cards.length ? (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-4 g-4 mt-4">
            {cards.map((card, index) => {
              const variant = card.type || "blue";
              return (
                <div className="col" key={`${card.title}-${index}`}>
                  <div className={`ai-voice-feature-card ai-voice-feature-card-${variant}`}>
                    {card.image?.url ? <img loading="lazy" decoding="async" src={card.image.url} alt={card.image.alt || ""} /> : null}
                    <div className="ai-voice-feature-text">
                      <h4 className="text-white">{card.title}</h4>
                      {card.description ? <p className="text-white-50">{card.description}</p> : null}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function AiBlockView({ block }: { block: AiBlock }) {
  switch (block.variant) {
    case "work_done_with_ai":
      return <WorkDone block={block} />;
    case "our_ai_service_section":
      return <OurAiServices block={block} />;
    case "solve_change_with_ai_section":
      return <SolveChange block={block} />;
    case "team_solutions_section":
      return <TeamSolutions block={block} />;
    case "agentic_workflow_section":
      return <Agentic block={block} />;
    case "enterprise_ready_ai_workflows_section":
      return <EnterpriseReady block={block} />;
    case "enterprise_grade_security_section":
    case "grade_security_section":
      return <EnterpriseGrade block={block} />;
    case "why_multi_agent_section":
      return <WhyMulti block={block} />;
    case "solve_work_challenges_section":
    case "solve_work_challanges":
      return <SolveWork block={block} />;
    case "solve_challange_with_ai":
      return <Traditional block={block} />;
    case "core_tech_functionality_section":
      return <CoreTech block={block} />;
    case "solve_every_challenges_section":
      return <SolveEvery block={block} />;
    case "solve_every_challenges_with_features_section":
      return <SolveFeatures block={block} />;
    case "seamless_integration_section":
      return <Seamless block={block} />;
    case "integration_and_scalability_section":
      return <IntegrationScale block={block} />;
    case "gen_ai_dev_service_section":
      return <GenServices block={block} />;
    case "our_expertise_section":
      return <Expertise block={block} />;
    case "tailored_solutions_section":
      return <Tailored block={block} />;
    case "solve_business_challenges_section":
      return <BusinessChallenges block={block} />;
    case "ai_agent_development_services":
      return <AiAgentServices block={block} />;
    case "custom_ai_agent_section":
      return <CustomAgents block={block} />;
    case "horizontal_scroll_section":
      return <Horizontal block={block} />;
    case "problem_section":
      return <Problem block={block} />;
    case "how_it_works_section":
      return <HowItWorks block={block} />;
    case "industry_section":
      return <Industry block={block} />;
    case "software_section":
      return <Software block={block} />;
    case "workflow_diagram_section":
      return <Diagram block={block} />;
    case "agile_development_section":
      return <McpSplit block={block} />;
    case "financial_software_section":
      return <McpHelp block={block} />;
    case "mcp_section":
      return <McpDiagram block={block} />;
    case "benefits_section":
      return <McpBenefits block={block} />;
    case "ecommerce_hiring_section":
      return <McpMatter block={block} />;
    case "approach_section":
      return <McpApproach block={block} />;
    case "why_choose_rainstream_mcp":
      return <WhyChooseMcp block={block} />;
    case "voice_how_it_works_section":
      return <VoiceHowItWorks block={block} />;
    case "voice_cases_section":
      return <VoiceCases block={block} />;
    case "voice_why_section":
      return <VoiceWhy block={block} />;
    default:
      return null;
  }
}
