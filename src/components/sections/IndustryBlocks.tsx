"use client";

import { useState } from "react";
import { RichText } from "@/components/ui/RichText";
import { stripOuterP } from "@/components/sections/AiPrimitives";
import { siteHref } from "@/lib/site";
import { htmlProps } from "@/lib/html";
import type { ButtonLink, ImageRef } from "@/types/content";
import type { AiDetail, Packed } from "@/components/sections/AiBlocks";

type IndustryShape = {
  variant?: string;
  template?: string;
  id?: string;
  className?: string;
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

function McpCards({ block }: { block: IndustryShape }) {
  const cards = block.detail?.cards ?? [];
  const button = block.buttons?.[0];
  // Voice template: centered intro + full-bleed card art (template-ai-voice-agent-development.php).
  // Health-care / other MCP pages: title + side CTA, 72px icon box (template-health-care.php).
  const voiceArt = block.template === "template-ai-voice-agent-development";
  return (
    <section id="why-mcp-integration" className={block.className || "rsw-bg-gray"}>
      <div className="container">
        {voiceArt ? (
          <div className="row">
            <div className="col-lg-9 mb-4 mx-auto text-center">
              <h2 className="mb-3">
                <RichText html={stripOuterP(block.title || "")} />
              </h2>
              {block.description ? <p>{block.description}</p> : null}
              {button?.text ? <ArrowLink text={button.text} url={button.url} className="primary-btn mt-3" /> : null}
            </div>
          </div>
        ) : (
          <div className="row">
            <div className="col-lg-9 section-title-spacing">
              <h2 className="text-center text-lg-start">
                <RichText html={block.title || ""} />
              </h2>
            </div>
            {button?.text ? (
              <div className="col-lg-3 mb-4 d-flex align-items-end justify-content-center justify-content-lg-end">
                <ArrowLink text={button.text} url={button.url} className="primary-btn" />
              </div>
            ) : null}
          </div>
        )}
        <div className="dragable-card-grid">
          {cards.map((card, index) => (
            <div className="dragable-card" key={`${card.title}-${index}`}>
              {card.image?.url ? (
                <div className={voiceArt ? "img-wrapper voice-agent-img-wrapper" : "img-wrapper"}>
                  <img loading="lazy" decoding="async" src={card.image.url} alt={card.image.alt || "image-icon"} />
                </div>
              ) : null}
              <h4 className="text-start" {...htmlProps(card.title)} />
              <p className="text-start">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SoftwareTypes({ block }: { block: IndustryShape }) {
  return (
    <section id="type-of-software">
      {block.background?.url ? (
        <div className="bg-image">
          <img loading="lazy" decoding="async" src={block.background.url} alt={block.background.alt || "bg-vector-image"} />
        </div>
      ) : null}
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-9 col-xl-6 text-center">
            <h2 className="section-title-spacing">
              <RichText html={block.title || ""} />
            </h2>
          </div>
        </div>
        {block.image?.url ? (
          <div className="row">
            <div className="col-12">
              <div className="image-wrapper">
                <img loading="lazy" decoding="async" src={block.image.url} alt={block.image.alt || "our-software-type"} />
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Capabilities({ block }: { block: IndustryShape }) {
  const cards = block.detail?.cards ?? [];
  return (
    <section id="rainstream-capabilities" className="rsw-bg-gray">
      <div className="container">
        <div className="row mb-4">
          <div className="col-12 text-center text-xl-start">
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
                    <img loading="lazy" decoding="async" src={card.image.url} alt="" />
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

function DetailCards({ block }: { block: IndustryShape }) {
  const cards = block.detail?.cards ?? [];
  const initial = block.image?.url || cards.find((card) => card.side?.url)?.side?.url || "";
  const [image, setImage] = useState(initial);
  const [hovered, setHovered] = useState(-1);
  const button = block.buttons?.[0];
  return (
    <section id="what-is-mcp-section" className="rsw-bg-gray">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-lg-0 mb-4">
            <h2 className="text-center text-lg-start section-title-spacing">
              <RichText html={block.title || ""} />
            </h2>
            {button ? <ArrowLink text={button.text} url={button.url} className="primary-btn section-title-spacing mx-auto mx-lg-0" /> : null}
            {image ? (
              <div className="image-wrapper mx-auto mx-lg-0">
                <img loading="lazy" decoding="async" id="mcpMainImage" src={image} alt="" />
              </div>
            ) : null}
          </div>
          <div className="col-lg-6">
            <div className="content-wrapper industry-detail-page">
              {cards.map((card, index) => (
                <div
                  className="content-details industry-detail-card"
                  key={`${card.title}-${index}`}
                  onMouseEnter={() => {
                    setHovered(index);
                    if (card.side?.url) setImage(card.side.url);
                  }}
                >
                  {card.image?.url ? (
                    <div className="img-wrapper">
                      <img loading="lazy" decoding="async" src={card.image.url} alt="image-icon" />
                    </div>
                  ) : null}
                  <h5 className={index === hovered ? "active" : ""} {...htmlProps(card.title)} />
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

function ChallengeStats({ block }: { block: IndustryShape }) {
  const notes = (block.detail?.left ?? []).filter((item) => item.description);
  const stats = block.detail?.stats ?? [];
  return (
    <section id="solve-challange-with-ai" className="rsw-bg-gray">
      <div className="container">
        <div className="row mb-4">
          <div className="col-xl-6">
            <h2 className="text-center text-xl-start mb-3 mb-xl-0">
              <RichText html={block.title || ""} />
            </h2>
          </div>
          <div className="col-xl-6">
            {block.description ? <p className="text-center text-xl-start mb-3 mb-xl-0">{block.description.replace(/<[^>]+>/g, "")}</p> : null}
          </div>
        </div>
        <div className="row g-5">
          <div className="col-12 col-lg-6">
            <div className="row g-4">
              {notes.map((note: Packed, index) => (
                <div className="col-12" key={`${note.description}-${index}`}>
                  <p className="text-center text-lg-start">{note.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <div className="row g-4">
              {stats.map((stat, index) => (
                <div className="col-6 col-sm-4 col-lg-6" key={`${stat.stat}-${index}`}>
                  <h2 className="primary-text fw-normal text-center text-lg-start">{stat.stat}</h2>
                  <p className="text-center text-lg-start">{stat.statText || stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function IndustryBlock({ block }: { block: IndustryShape }) {
  if (block.variant === "mcp_integration_section") return <McpCards block={block} />;
  if (block.variant === "type_of_software_section") return <SoftwareTypes block={block} />;
  if (block.variant === "rainstream_capabilities_section") return <Capabilities block={block} />;
  if (block.variant === "what_is_mcp_section") return <DetailCards block={block} />;
  if (block.variant === "solve_challange_with_ai_section") return <ChallengeStats block={block} />;
  return null;
}
