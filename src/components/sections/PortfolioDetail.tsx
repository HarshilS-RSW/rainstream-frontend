import { siteHref, themeAsset } from "@/lib/site";
import { htmlProps } from "@/lib/html";
import type { PortfolioDetail as Detail } from "@/types/content";

type Insight = NonNullable<Detail["insights"]>[number];

const CHECK_ICON = themeAsset("images/select-circle-white.svg");

/** Fields hold theme HTML (spans, <p>, <br>), printed unescaped by single-portfolio.php. */
function Html({ as: Tag = "span", html, className }: { as?: "span" | "p" | "h2" | "h5" | "strong"; html?: string; className?: string }) {
  if (Tag === "p" && /<(p|div|ul|ol|h[1-6]|table|blockquote|figure)\b/i.test(html || "")) {
    // WordPress prints <p><p>..</p></p>; browsers split it into an empty <p>, the content and an empty <p>.
    // Render that same DOM, since a nested <p> breaks hydration.
    return (
      <>
        <p className={className} />
        <div dangerouslySetInnerHTML={{ __html: html || "" }} />
        <p />
      </>
    );
  }
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html || "" }} />;
}

function Hero({ detail }: { detail: Detail }) {
  return (
    <section id="hero-section" className="portfolio-details-hero-section rsw-bg-white">
      <div className="container">
        <div className="banner-content mb-4 text-center text-lg-start">
          <div className="row justify-content-center">
            <div className="col-lg-9 mb-0 text-center">
              <h1 className="custom-banner-heading section-title-spacing">
                <Html as="strong" html={detail.title} />
              </h1>
              <p className="section-title-spacing">{detail.description}</p>
            </div>
          </div>
          {detail.ctaText ? (
            <a href={siteHref(detail.ctaUrl)} className="primary-btn mx-auto">
              {detail.ctaText}
              <i className="fas fa-arrow-right" />
            </a>
          ) : null}
        </div>
        {detail.introImage ? (
          <div className="banner-image">
            <img fetchPriority="high" src={detail.introImage} alt="Case Study Banner Image" className="image-fluid" />
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Agile({ agile }: { agile: NonNullable<Detail["agile"]> }) {
  return (
    <section id="agile-development-steps-section" className="rsw-bg-gray">
      <div className="container">
        <div className="row align-items-center gap-3 gap-md-0">
          <div className="col-12 col-md-6 text-center text-md-start">
            <Html as="h5" html={agile.eyebrow} />
            <h2 className="mb-3">
              <Html as="strong" html={agile.title} />
            </h2>
            <Html as="p" className="mb-3" html={agile.descriptionOne} />
            <Html as="p" className="mb-3" html={agile.descriptionTwo} />
          </div>
          <div className="col-12 col-md-6 mb-3">
            {agile.steps?.map((step, index) => (
              <div className="agile-steps" key={index}>
                <img loading="lazy" decoding="async" src={step.image} className="icon" alt="icon" />
                <Html as="p" html={step.title} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Overview({ insight, technology }: { insight: Insight; technology: Detail["technology"] }) {
  return (
    <section id="project-overview-section" className="rsw-bg-dark">
      <div className="container">
        <div className="row text-center text-lg-start">
          <div className="col-12 col-lg-6 p-2 ps-4 mb-md-0">
            <h2 className="mb-3">
              Project <span className="primary-text">Overview</span>
            </h2>
            {technology ? (
              <div className="used-technologies">
                <h3 className="mb-3">
                  <Html as="strong" html={technology.title} />
                </h3>
                <div className="used-technology-btns">
                  {technology.items?.map((item, index) => (
                    <a className="white-btn" key={index}>
                      <img loading="lazy" decoding="async" src={item.icon} className="icon" alt="" />
                      <Html html={item.title} />
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          <div className="col-12 col-lg-6">
            <Html as="p" className="mb-3 p-2" html={insight.detailsHtml} />
          </div>
        </div>
      </div>
    </section>
  );
}

const POINT_SECTIONS = {
  challenges: { id: "project-challanges-section", className: "rsw-bg-gray", card: "project-challange", lead: "Project", accent: "Challenges" },
  solutions: { id: "idea-solution-section", className: "rsw-bg-dark", card: "solution-card", lead: "Ideas and", accent: "Solutions" },
  results: { id: "result-benefits-section", className: "rsw-bg-gray", card: "project-challange", lead: "Results and", accent: "Benefits" },
} as const;

function Points({ insight }: { insight: Insight }) {
  const config = POINT_SECTIONS[insight.kind as keyof typeof POINT_SECTIONS];
  return (
    <section id={config.id} className={config.className}>
      <div className="container">
        <h2 className="mb-3 text-center text-lg-start">
          {config.lead} <span className="primary-text">{config.accent}</span>
        </h2>
        <div className="row gap-4">
          {insight.points?.map((point, index) => (
            <div className="col-12" key={index}>
              <div className={config.card}>
                <div className="title">
                  <img loading="lazy" decoding="async" src={CHECK_ICON} className="icon" alt="" />
                  <div className="">{insight.list ? <p>{point.text}</p> : <h4 {...htmlProps(point.title)} />}</div>
                </div>
                {insight.list ? null : <Html as="p" html={point.html} />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CoreFeatures({ features }: { features: NonNullable<Detail["coreFeatures"]> }) {
  return (
    <section id="hiring-benefits" className="portfolio-detail-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9 section-title-spacing text-center">
            <h2 className="mb-3">
              <Html as="strong" html={features.title} />
            </h2>
            <Html as="p" className="mb-3" html={features.description} />
          </div>
        </div>
        <div className="row justify-content-center gap-md-0 mb-0 mb-md-3">
          {features.items?.map((item, index) => (
            <div className="col-12 col-md-6 p-md-3 p-2" key={index}>
              <div className="benefits-content">
                <h5>
                  <img loading="lazy" decoding="async" src={item.icon} alt="icon" className="icon" />
                  <Html html={item.title} />
                </h5>
                <Html as="p" html={item.description} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Band({ band, className, boxClass }: { band: NonNullable<Detail["proposal"]>; className?: string; boxClass: string }) {
  return (
    <section id="free-proposal-section" className={className}>
      <div className="container">
        <div className={boxClass}>
          <div className="">
            <Html as="p" html={band.eyebrow} />
            <Html as="h2" html={band.title} />
          </div>
          {band.buttonText ? (
            <div className="">
              <a href={siteHref(band.buttonUrl)} className="white-btn">
                {band.buttonText} <i className="fas fa-arrow-right" />
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/** single-portfolio.php from the hero down to the CTA band; the portfolio and blog sliders are separate sections. */
export function PortfolioDetail({ detail }: { detail: Detail }) {
  return (
    <>
      <Hero detail={detail} />
      {detail.agile ? <Agile agile={detail.agile} /> : null}
      {detail.insights?.map((insight, index) =>
        insight.kind === "overview" ? (
          <Overview key={index} insight={insight} technology={detail.technology} />
        ) : (
          <Points key={index} insight={insight} />
        ),
      )}
      {detail.coreFeatures ? <CoreFeatures features={detail.coreFeatures} /> : null}
      {detail.proposal ? <Band band={detail.proposal} className="rsw-bg-gray" boxClass="free-proposal-box" /> : null}
      {detail.cta ? <Band band={detail.cta} boxClass="free-proposal-box mb-4" /> : null}
    </>
  );
}
