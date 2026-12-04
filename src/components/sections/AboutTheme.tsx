"use client";

import { useEffect } from "react";
import { siteHref, themeAsset } from "@/lib/site";
import { RichParagraph, RichText } from "@/components/ui/RichText";
import { Cta, LogoCloud, Testimonials, WhyChoose } from "@/components/sections/HomeTheme";
import { GenericSection } from "@/components/sections/GenericSection";
import { htmlProps } from "@/lib/html";
import type { Section } from "@/types/content";


function ctaHref(url: string | undefined) {
  if (!url) return "#";
  return siteHref(url);
}

function AboutHero({ props }: { props: Extract<Section, { type: "hero_about" }>["props"] }) {
  return (
    <section id="hero-section" className="rsw-bg-white">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-xl-8 col-md-6 col-12">
            <div className="hero-content text-center text-md-start">
              {props.eyebrow ? <h5>{props.eyebrow}</h5> : null}
              <h1>
                <strong>
                  <RichText html={props.title} />
                </strong>
              </h1>
              {props.ctaText && props.ctaUrl ? (
                <a href={ctaHref(props.ctaUrl)} className="primary-btn mx-auto ms-md-0 me-md-auto">
                  {props.ctaText}
                  <i className="fa-solid fa-arrow-right" />
                </a>
              ) : null}
            </div>
          </div>
          <div className="col-xl-4 col-md-6 col-12 d-none d-md-block">
            <div className="hero-image">
              {props.image?.url ? (
                <img src={props.image.url} className="image-fluid animated-banner" alt={props.image.alt || "services banner"} />
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutIntro({ props }: { props: Extract<Section, { type: "split_band" }>["props"] }) {
  return (
    <section id="mobile-app-development" className="about-us-hire rsw-bg-gray">
      <div className="container">
        <div className="row align-items-center gap-4 gap-lg-0">
          <div className="col-12 d-block d-lg-none text-center">
            {props.eyebrow ? <h5 className="section-title-spacing">{props.eyebrow}</h5> : null}
            <h2 className="section-title-spacing">
              <RichText html={props.title} />
            </h2>
          </div>
          <div className="col-12 col-xl-5">
            <div className="mobile-app-image-wrapper">
              <div className="mobile-app-image">
                {props.image?.url ? <img loading="lazy" decoding="async" src={props.image.url} className="img-fluid default-image" alt={props.image.alt || ""} /> : null}
              </div>
            </div>
          </div>
          <div className="col-12 col-xl-7 p-lg-4">
            <div className="mobile-app-content">
              <div className="d-none d-lg-block">
                {props.eyebrow ? <h5 className="section-sub-title section-title-spacing">{props.eyebrow}</h5> : null}
                <h2 className="section-title section-title-spacing">
                  <RichText html={props.title} />
                </h2>
              </div>
              {props.description ? (
                <RichParagraph html={props.description} />
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutFacts({ props }: { props: Extract<Section, { type: "stats_band" }>["props"] }) {
  useEffect(() => {
    const root = document.getElementById("why-trust-section");
    if (!root) return;
    const videos = Array.from(root.querySelectorAll("video"));
    const onClick = (event: Event) => {
      const target = event.target as HTMLElement;
      const button = target.closest(".play-button");
      if (!button) return;
      const wrapper = button.closest(".trust-image-wrapper");
      const video = wrapper?.querySelector("video");
      if (!video) return;
      if (button.classList.contains("pause-video-btn")) {
        video.pause();
      } else {
        void video.play();
      }
      wrapper?.querySelectorAll(".play-button").forEach((item) => item.classList.toggle("d-none"));
    };
    root.addEventListener("click", onClick);
    videos.forEach((video) => {
      video.play().catch(() => undefined);
    });
    return () => root.removeEventListener("click", onClick);
  }, []);

  const media = () => (
    <>
      <div className="trust-image-container">
        {props.video ? (
          <video autoPlay muted playsInline>
            <source src={props.video} type="video/mp4" />
          </video>
        ) : props.media?.url ? (
          <img loading="lazy" decoding="async" src={props.media.url} alt={props.media.alt || "Enterprise Trust"} className="img-fluid" />
        ) : null}
      </div>
      {props.video ? (
        <>
          <div className="play-button play-video-btn d-none">
            <img loading="lazy" decoding="async" src={themeAsset("images/icons/why-trust-us-play.svg")} alt="play-icon" />
          </div>
          <div className="play-button pause-video-btn">
            <img loading="lazy" decoding="async" src={themeAsset("images/icons/why-trust-us-pause.png")} alt="pause-icon" />
          </div>
        </>
      ) : null}
    </>
  );

  return (
    <section id="why-trust-section" className="about-us-lead rsw-bg-gray">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-12 col-xl-6 p-lg-3">
            <div className="trust-content">
              <h2 className="text-center text-xl-start">
                <strong>
                  <RichText html={props.title} />
                </strong>
              </h2>
              <div className="trust-image-wrapper d-block d-lg-none">
                {media()}
                <div className="vector-image d-none d-lg-block">
                  <img loading="lazy" decoding="async" src={themeAsset("images/why-trust-rectangle-vector.png")} alt="vector rectangle image" />
                </div>
              </div>
              {props.description ? <p className="mt-3 mt-lg-0 text-center text-xl-start">{props.description}</p> : null}
              {props.linkText && props.linkUrl ? (
                <a href={ctaHref(props.linkUrl)} className="read-more-btn primary-btn mx-auto mx-lg-0">
                  {props.linkText}
                  <i className="fas fa-arrow-right" />
                </a>
              ) : null}
              <div className="stats-grid">
                {props.stats.map((stat) => (
                  <div className="stat-item" key={`${stat.value}-${stat.label}`}>
                    <h2 className="stat-number">
                      {stat.value}
                      {stat.notation ? <sup>{stat.notation}</sup> : null}
                    </h2>
                    <p className="stat-text">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="col-12 col-xl-6 d-none d-lg-block p-lg-3">
            <div className="trust-image-wrapper">
              {media()}
              <div className="vector-image">
                <img loading="lazy" decoding="async" src={themeAsset("images/why-trust-rectangle-vector.png")} alt="vector rectangle image" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutPurpose({ props }: { props: Extract<Section, { type: "feature_grid" }>["props"] }) {
  return (
    <section id="our-purpose-section" className="rsw-bg-gray">
      <div className="container">
        <div className="row justify-content-center">
          {props.items.map((item) => (
            <div className="col-12 col-md-6 col-xl-5 p-3" key={item.title}>
              <div className="our-purpose-card">
                {item.icon?.url ? <img loading="lazy" decoding="async" src={item.icon.url} alt="icon" /> : null}
                <h4 {...htmlProps(item.title)} />
                {item.description ? <p>{item.description}</p> : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutValues({ props }: { props: Extract<Section, { type: "feature_grid" }>["props"] }) {
  return (
    <section id="our-core-values-section" className="rsw-bg-gray">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 section-title-spacing">
            <h2 className="text-center section-title-spacing">
              <strong>
                <RichText html={props.title} />
              </strong>
            </h2>
            {props.description ? <p className="text-center">{props.description}</p> : null}
          </div>
        </div>
        <div className="row justify-content-center">
          {props.items.map((item) => (
            <div className="col-12 col-md-6 col-xl-4 p-3" key={item.title}>
              <div className="core-value-card">
                {item.icon?.url ? <img loading="lazy" decoding="async" src={item.icon.url} alt={item.title} /> : null}
                <h4 {...htmlProps(item.title)} />
                {item.description ? <p>{item.description}</p> : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutJoin({ props }: { props: Extract<Section, { type: "split_band" }>["props"] }) {
  return (
    <section id="join-us-section" className="about-us-join-us rsw-bg-gray">
      <div className="container">
        <div className="row grow-business-wrapper gap-4 gap-lg-0 mx-1 mx-lg-0">
          <div className="col-lg-9 position-relative text-center text-lg-start">
            <h2 className="section-title-spacing">
              <RichText html={props.title} />
            </h2>
            {props.description ? (
              <RichParagraph html={props.description} className="pe-0 pe-lg-5" />
            ) : null}
            <img loading="lazy" decoding="async" src={themeAsset("images/join-us-vector-arrow.svg")} alt="vector arrow image" className="join-us-vector-img" />
          </div>
          <div className="col-lg-3 d-flex flex-column flex-sm-row flex-lg-column justify-content-center gap-3 align-items-center">
            {props.buttons?.map((button) => (
              <a key={button.text} href={ctaHref(button.url)} className="white-btn">
                {button.text} <i className="fas fa-arrow-right" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutProcess({ props }: { props: Extract<Section, { type: "process_steps" }>["props"] }) {
  return (
    <section id="software-development-section" className="about-us-software-development rsw-bg-gray">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 section-title-spacing">
            <h2 className="text-center section-title-spacing">
              <strong>
                <RichText html={props.title} />
              </strong>
            </h2>
            {props.description ? <p className="text-center">{props.description}</p> : null}
          </div>
        </div>
        <div className="row justify-content-center">
          {props.steps.map((step, index) => (
            <div className="col-12 col-md-6 col-xl-4 p-3" key={`${step.label}-${index}`}>
              <div className="software-development-process-card">
                <h2>
                  <strong>{`0${index + 1}`}</strong>
                </h2>
                <h4>
                  <strong>{step.label}</strong>
                </h4>
                {step.description ? <p>{step.description}</p> : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutTheme({ sections }: { sections: Section[] }) {
  return (
    <div className="main">
      {sections.map((section, index) => {
        const key = `${section.type}-${index}`;
        switch (section.type) {
          case "hero_about":
            return <AboutHero key={key} props={section.props} />;
          case "logo_cloud":
            return <LogoCloud key={key} props={section.props} />;
          case "split_band":
            return section.props.buttons?.length && !section.props.image ? (
              <AboutJoin key={key} props={section.props} />
            ) : (
              <AboutIntro key={key} props={section.props} />
            );
          case "stats_band":
            return section.props.cards.length ? <WhyChoose key={key} props={section.props} /> : <AboutFacts key={key} props={section.props} />;
          case "feature_grid":
            return section.props.description ? <AboutValues key={key} props={section.props} /> : <AboutPurpose key={key} props={section.props} />;
          case "cta_banner":
            return <Cta key={key} props={section.props} />;
          case "process_steps":
            return <AboutProcess key={key} props={section.props} />;
          case "testimonials":
            return <Testimonials key={key} props={section.props} />;
          case "generic":
            return <GenericSection key={key} section={section} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
