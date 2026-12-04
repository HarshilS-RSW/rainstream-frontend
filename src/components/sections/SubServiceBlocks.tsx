import { QuoteForm } from "@/components/sections/QuoteForm";
import { RichParagraph, RichText } from "@/components/ui/RichText";
import { serviceModalHash, siteHref, themeAsset } from "@/lib/site";
import { htmlProps } from "@/lib/html";
import type { ButtonLink, Cf7FormData, FormConfig } from "@/types/content";

/** Props from includes/sub-service.php; markup mirrors templates/template-sub-service.php. */
export type SubServiceBlock = {
  kind?: string;
  id?: string;
  className?: string;
  title?: string;
  description?: string;
  paragraphs?: string[];
  showHeading?: boolean;
  headingStyle?: "center" | "block" | "title";
  button?: ButtonLink | null;
  overview?: string[];
  icon?: "hexagon" | "circle";
  column?: string;
  cards?: Array<{ title?: string; description?: string; paragraphs?: string[]; imageUrl?: string }>;
  eyebrow?: string;
  ctaText?: string;
  withForm?: boolean;
  formTitle?: string;
  cf7?: Cf7FormData | null;
  imageUrl?: string;
  position?: string;
  contentTitle?: string;
  points?: string[];
  steps?: Array<{ title?: string; description?: string }>;
};

/** wrap_text_in_paragraphs() output. */
function Paragraphs({ lines }: { lines?: string[] }) {
  return (
    <>
      {lines?.map((line, index) => (
        <p className="para-content" key={index}>
          {line}
        </p>
      ))}
    </>
  );
}

function Banner({ block, form }: { block: SubServiceBlock; form: FormConfig }) {
  const hasText = Boolean(block.eyebrow?.trim() || block.title?.trim() || block.description?.trim());
  if (block.withForm) {
    return (
      <section id="hero-section" className={block.className}>
        <div className="container">
          <div className="row align-items-center row-gap-3">
            <div className="col-xl-7 col-12">
              <div className="hero-content">
                {block.eyebrow?.trim() ? (
                  <h5 className="custom-banner-heading">
                    <RichText html={block.eyebrow} />
                  </h5>
                ) : null}
                {block.title?.trim() ? (
                  <h1 className="custom-banner-heading">
                    <strong>
                      <RichText html={block.title} />
                    </strong>
                  </h1>
                ) : null}
                {block.description?.trim() ? <RichParagraph html={block.description} className="" /> : null}
              </div>
            </div>
            <div className="col-xl-5 col-12">
              <div className="new-v2-contact-form">
                <h4 {...htmlProps(block.formTitle)} />
                <QuoteForm form={form} cf7={block.cf7} title="" />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section id="hero-section" className={block.className}>
      <div className="container">
        <div className="banner-content mb-4 text-center text-lg-start">
          {hasText ? (
            <div className=" row justify-content-center">
              <div className="col-lg-12 section-title-spacing text-center">
                {block.title?.trim() ? (
                  <h1 className="custom-banner-heading">
                    <strong>
                      <RichText html={block.title} />
                    </strong>
                  </h1>
                ) : null}
              </div>
              {block.description?.trim() ? <RichParagraph html={block.description} className="section-title-spacing text-center" /> : null}
            </div>
          ) : null}
          {block.ctaText ? (
            <a href={serviceModalHash} className="primary-btn mx-auto">
              {block.ctaText}
              <i className="fas fa-arrow-right" />
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function BenefitsHeading({ block }: { block: SubServiceBlock }) {
  if (!block.showHeading) return null;
  const title = block.title?.trim() ? (
    <h2 className={block.headingStyle === "block" ? "text-center section-title-spacing" : "section-title-spacing"}>
      <strong>
        <RichText html={block.title} />
      </strong>
    </h2>
  ) : null;
  return (
    <div className="row justify-content-center">
      <div className={block.headingStyle === "block" ? "col-lg-9 section-title-spacing" : "col-lg-9 section-title-spacing text-center"}>
        {title}
        {block.headingStyle === "title" ? null : (
          <div className={block.headingStyle === "block" ? "row justify-content-center gap-md-0 text-center" : "row justify-content-center gap-md-0"}>
            <Paragraphs lines={block.paragraphs} />
          </div>
        )}
        {block.button ? (
          <div className="mt-3">
            <a href={siteHref(block.button.url)} className="primary-btn mx-auto">
              {block.button.text}
              <i className="fas fa-arrow-right" />
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Benefits({ block }: { block: SubServiceBlock }) {
  const icon = block.icon === "circle" ? themeAsset("images/icons/select-circle-white.svg") : themeAsset("images/hexagon-check.svg");
  return (
    <section id="hiring-benefits" className={block.className}>
      <div className="container">
        <BenefitsHeading block={block} />
        {block.overview?.length ? (
          <div className="row justify-content-center gap-md-0 mb-0 mb-md-3 text-center text-md-start">
            {block.overview.map((html, index) => (
              <div className="col-12 col-md-6 p-md-3 p-2" key={index}>
                <RichParagraph html={html} />
              </div>
            ))}
          </div>
        ) : null}
        {block.cards?.length || block.headingStyle !== "block" ? (
          <div className="row justify-content-center gap-md-0 mb-0 mb-md-3">
            {block.cards?.map((card, index) => (
              <div className={block.column} key={`${card.title}-${index}`}>
                <div className="benefits-content">
                  {card.title?.trim() ? (
                    <h5>
                      <img loading="lazy" decoding="async" src={icon} alt="icon" className="icon" />
                      {card.title}
                    </h5>
                  ) : null}
                  {card.description?.trim() ? <p>{card.description}</p> : null}
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function DetailsContent({ block }: { block: SubServiceBlock }) {
  return (
    <div className="mobile-app-content service-details-page">
      {block.eyebrow?.trim() ? (
        <h5 className="section-sub-title section-title-spacing">
          <RichText html={block.eyebrow} />
        </h5>
      ) : null}
      {block.contentTitle?.trim() ? (
        <h2 className="section-title section-title-spacing">
          <RichText html={block.contentTitle} />
        </h2>
      ) : null}
      <Paragraphs lines={block.paragraphs} />
      {block.points?.length ? (
        <ul>
          {block.points.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function Details({ block }: { block: SubServiceBlock }) {
  const right = block.position === "right";
  const image = block.imageUrl ? <img loading="lazy" decoding="async" src={block.imageUrl} className="img-fluid default-image" alt="Service Image" /> : null;
  return (
    <section id="mobile-app-development" className={block.className}>
      <div className="container">
        {block.showHeading ? (
          <div className="row justify-content-center text-center pb-4">
            <div className="col-lg-9 section-title-spacing">
              {block.title?.trim() ? (
                <h2>
                  <RichText html={block.title} />
                </h2>
              ) : null}
              {block.description?.trim() ? <RichParagraph html={block.description} /> : null}
            </div>
          </div>
        ) : null}
        {block.position === "left" || right ? (
          <div className="row align-items-center gap-4 gap-lg-0">
            <div className={right ? "col-12 col-xl-5 order-xl-2" : "col-12 col-xl-5"}>
              <div className="mobile-app-image-wrapper">
                <div className={right ? "mobile-app-image2" : "mobile-app-image"}>{image}</div>
              </div>
            </div>
            <div className={right ? "col-12 col-xl-7 p-lg-4 order-1 mb-4" : "col-12 col-xl-7 p-lg-4"}>
              <DetailsContent block={block} />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function CoreInfo({ block }: { block: SubServiceBlock }) {
  return (
    <section id="ecommerce-designer-section" className={block.className}>
      <div className="container">
        {block.showHeading ? (
          <div className="row justify-content-center">
            <div className="col-lg-9 section-title-spacing text-center">
              {block.title?.trim() ? (
                <h2 className="section-title-spacing">
                  <strong>
                    <RichText html={block.title} />
                  </strong>
                </h2>
              ) : null}
              {block.paragraphs?.length ? <Paragraphs lines={block.paragraphs} /> : null}
            </div>
          </div>
        ) : null}
        {block.cards?.length ? (
          <div className="row justify-content-center mb-3">
            {block.cards.map((card, index) => (
              <div className="col-12 col-md-6 gap-5 gap-md-0 p-3" key={`${card.title}-${index}`}>
                <div className="card-content">
                  {card.imageUrl ? <img loading="lazy" decoding="async" src={card.imageUrl} className="image-fluid hover-image" width={100} height={100} alt="icon" /> : null}
                  {card.title?.trim() ? <h4 {...htmlProps(card.title)} /> : null}
                  <Paragraphs lines={card.paragraphs} />
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Process({ block }: { block: SubServiceBlock }) {
  return (
    <section id="software-development-section" className={block.className}>
      <div className="container">
        {block.showHeading ? (
          <div className="row justify-content-center">
            <div className="col-lg-8 section-title-spacing">
              {block.title?.trim() ? (
                <h2 className="text-center section-title-spacing">
                  <strong>
                    <RichText html={block.title} />
                  </strong>
                </h2>
              ) : null}
              {block.description?.trim() ? <RichParagraph html={block.description} className="text-center" /> : null}
            </div>
          </div>
        ) : null}
        <div className="row justify-content-center">
          {block.steps?.map((step, index) => (
            <div className="col-12 col-md-6 col-xl-4 p-3" key={`${step.title}-${index}`}>
              <div className="software-development-process-card">
                <h2>
                  <strong>{String(index + 1).padStart(2, "0")}</strong>
                </h2>
                {step.title?.trim() ? (
                  <h4>
                    <strong {...htmlProps(step.title)} />
                  </h4>
                ) : null}
                {step.description?.trim() ? <p>{step.description}</p> : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SubServiceBlockView({ block, form }: { block: SubServiceBlock; form: FormConfig }) {
  switch (block.kind) {
    case "sub_banner":
      return <Banner block={block} form={form} />;
    case "sub_benefits":
      return <Benefits block={block} />;
    case "sub_details":
      return <Details block={block} />;
    case "sub_core_info":
      return <CoreInfo block={block} />;
    case "sub_process":
      return <Process block={block} />;
    default:
      return null;
  }
}
