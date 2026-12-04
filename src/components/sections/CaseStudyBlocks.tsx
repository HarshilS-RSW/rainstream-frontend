import { RichText } from "@/components/ui/RichText";
import { StickyNav } from "@/components/ui/StickyNav";
import { siteHref } from "@/lib/site";
import { htmlProps } from "@/lib/html";
import type { ButtonLink, ImageRef } from "@/types/content";
import type { AiDetail } from "@/components/sections/AiBlocks";

type StudyBlock = {
  variant?: string;
  title?: string;
  description?: string;
  image?: ImageRef | null;
  background?: ImageRef | null;
  buttons?: ButtonLink[];
  detail?: AiDetail;
};

function ArrowLink({ text, url, className }: { text: string; url?: string; className: string }) {
  return (
    <a href={siteHref(url)} className={className}>
      {text} <i className="fa-solid fa-arrow-right" />
    </a>
  );
}



function AboutProject({ block }: { block: StudyBlock }) {
  const points = block.detail?.cards ?? [];
  return (
    <section id="about-project-section" className="rsw-bg-gray">
      <div className="container">
        <div className="row">
          <div className="col-xl-7 col-lg-6">
            <div className="about-text section-title-spacing mb-xl-0">
              <h2>
                <RichText html={block.title || ""} />
              </h2>
              {block.description ? (
                <div>
                  <p>{block.description.replace(/<[^>]+>/g, "")}</p>
                </div>
              ) : null}
              {block.detail?.asideTitle ? (
                <div>
                  <h3 className="fw-medium mb-3">
                    <RichText html={block.detail.asideTitle} />
                  </h3>
                  <p>{block.detail.aside}</p>
                </div>
              ) : null}
            </div>
          </div>
          <div className="col-xl-5 col-lg-6">
            <div className="about-image">
              {block.background?.url ? <img loading="lazy" decoding="async" src={block.background.url} alt={block.background.alt || ""} className="bg-image" /> : null}
              <div className="image-text">
                {block.detail?.leadTitle ? (
                  <h3 className="fw-medium">
                    <RichText html={block.detail.leadTitle} />
                  </h3>
                ) : null}
                {points.length ? (
                  <ul>
                    {points.map((point) => (
                      <li key={point.title}>{point.title}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
              {block.image?.url ? <img loading="lazy" decoding="async" src={block.image.url} alt={block.image.alt || ""} className="iphone-image" /> : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function UiUx({ block }: { block: StudyBlock }) {
  return (
    <section id="elevate-the-ui-ux-section" className="rsw-bg-white">
      {block.background?.url ? <img loading="lazy" decoding="async" src={block.background.url} alt={block.background.alt || ""} className="ui-ux-background-image" /> : null}
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h2 className="section-title-spacing">
              <RichText html={block.title || ""} />
            </h2>
          </div>
          <div className="col-md-6">
            <div className="elevate-text">{block.description ? <p>{block.description.replace(/<[^>]+>/g, "")}</p> : null}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Challenges({ block }: { block: StudyBlock }) {
  return (
    <section id="project-key-challanges-section" className="rsw-bg-gray">
      <div className="container">
        <div className="row row-gap-4">
          <div className="col-12">
            <h2 className="section-title-spacing text-center text-lg-start">
              <RichText html={block.title || ""} />
            </h2>
          </div>
          {block.detail?.cards?.map((card) => (
            <div className="col-lg-6" key={card.title}>
              <div className="challenge-card">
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

function Solutions({ block }: { block: StudyBlock }) {
  const button = block.buttons?.[0];
  return (
    <section id="our-solution-section" className="rsw-bg-dark">
      {block.background?.url ? <img loading="lazy" decoding="async" src={block.background.url} alt={block.background.alt || ""} className="solution-background-image" /> : null}
      <div className="container">
        <div className="row row-gap-4">
          <div className="col-12">
            <div className="solutions-header">
              <h2 className="section-title-spacing text-light">
                <RichText html={block.title || ""} />
              </h2>
              {button ? <ArrowLink text={button.text} url={button.url} className="primary-btn" /> : null}
            </div>
          </div>
          {block.detail?.stats?.map((item) => (
            <div className="col-lg-6" key={`${item.stat}-${item.title}`}>
              <div className="solution-item">
                <h2 className="primary-text">{item.stat}</h2>
                <h4 {...htmlProps(item.title)} />
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechStack({ block }: { block: StudyBlock }) {
  const button = block.buttons?.[0];
  return (
    <section id="project-tech-stack-section" className="rsw-bg-gray">
      <div className="container">
        <div className="tech-stack-section-bg">
          {block.background?.url ? <img loading="lazy" decoding="async" src={block.background.url} alt={block.background.alt || ""} className="bg-image" /> : null}
          <div className="row">
            <div className="col-xl-6 text-center text-xl-start section-title-spacing mb-xl-0">
              <h2 className="section-title-spacing">
                <RichText html={block.title || ""} />
              </h2>
              {block.description ? <p className="section-title-spacing">{block.description.replace(/<[^>]+>/g, "")}</p> : null}
              {button ? <ArrowLink text={button.text} url={button.url} className="primary-btn mx-auto mx-xl-0" /> : null}
            </div>
            <div className="col-xl-6">{block.image?.url ? <img loading="lazy" decoding="async" src={block.image.url} alt={block.image.alt || ""} className="right-pannel" /> : null}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Capabilities({ block }: { block: StudyBlock }) {
  const cards = block.detail?.cards ?? [];
  return (
    <section id="rainstream-capabilities" className="rsw-bg-gray">
      <div className="container">
        <div className="row mb-4">
          <div className="col-12 text-center text-lg-start">
            <h2 className="section-title-spacing">
              <RichText html={block.title || ""} />
            </h2>
            {block.description ? <p>{block.description.replace(/<[^>]+>/g, "")}</p> : null}
          </div>
        </div>
        <div className="row justify-content-center row-gap-4">
          {cards.map((card, index) => (
            <div className="col-lg-6" key={`${card.title}-${index}`}>
              <div className="capability-card">
                <h4 className="primary-text">{String(index + 1).padStart(2, "0")}</h4>
                {card.image?.url ? (
                  <div className="card-image">
                    <img loading="lazy" decoding="async" src={card.image.url} alt={card.image.alt || ""} />
                  </div>
                ) : null}
                <div className="card-content">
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

export function CaseStudyBlock({ block }: { block: StudyBlock }) {
  if (block.variant === "sticky_nav_section") {
    const tabs = (block.detail?.items ?? [])
      .filter((item) => item.title)
      .map((item) => ({ title: item.title!, url: item.url }));
    return <StickyNav tabs={tabs} />;
  }
  if (block.variant === "about_project_section") return <AboutProject block={block} />;
  if (block.variant === "ui_ux_section") return <UiUx block={block} />;
  if (block.variant === "key_challenges_section") return <Challenges block={block} />;
  if (block.variant === "our_solutions_section") return <Solutions block={block} />;
  if (block.variant === "tech_stack_section") return <TechStack block={block} />;
  if (block.variant === "capabilities_section") return <Capabilities block={block} />;
  return null;
}
