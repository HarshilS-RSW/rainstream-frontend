"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/ui/NavLink";
import { DeferredHoverImage } from "@/components/ui/DeferredHoverImage";
import { blogFallbackImage, portfolioFallbackImage, siteHref, themeAsset } from "@/lib/site";
import { GenericSection } from "@/components/sections/GenericSection";
import { RichParagraph, RichText } from "@/components/ui/RichText";
import { useThemeSwiper } from "@/lib/theme-behaviors/useThemeSwiper";
import { blogSwiper, caseStudySwiper, clientTestimonialSwiper } from "@/lib/theme-behaviors/swiper-options";
import { htmlProps } from "@/lib/html";
import { CountUp } from "@/components/ui/CountUp";
import type { FormConfig, Section } from "@/types/content";

const industryColors = ["bg-violet", "bg-green", "bg-red", "bg-blue"];
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function ctaHref(url: string | undefined) {
  if (!url) return "#";
  return siteHref(url);
}

/** Keeps the active chip visible in a horizontal strip without scrolling the page. */
function revealInStrip(strip: HTMLElement, item: HTMLElement, edge = 0) {
  if (strip.scrollWidth <= strip.clientWidth + 1) return;
  const box = strip.getBoundingClientRect();
  const rect = item.getBoundingClientRect();
  if (rect.left >= box.left + edge && rect.right <= box.right - edge) return;
  const left = strip.scrollLeft + rect.left - box.left - (box.width - rect.width) / 2;
  strip.scrollTo({ left: Math.max(0, left), behavior: window.matchMedia(REDUCED_MOTION).matches ? "auto" : "smooth" });
}

function ArrowIcon() {
  return <i className="fa-solid fa-arrow-right" aria-hidden="true" />;
}

/** CTA copy: CMS sometimes duplicates the service title into `urlTitle` — keep "Find Out More". */
function serviceCtaLabel(urlTitle: string | undefined, title: string | undefined) {
  const label = (urlTitle || "").trim();
  const name = (title || "").trim();
  if (!label || (name && label.toLowerCase() === name.toLowerCase())) return "Find Out More";
  return label;
}

/** "https://www.upwork.com/agencies/x" → "Upwork" for logo-only link names. */
function siteName(url: string | undefined) {
  if (!url) return "";
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    const name = host.split(".")[0] || host;
    return name.charAt(0).toUpperCase() + name.slice(1);
  } catch {
    return "";
  }
}

/**
 * Badges that need a CMS score painted into the slot left of the stars.
 * Local WP still ships empty slots for these filenames; production copies of the
 * same files may bake a score in — the CSS plate behind `.rsw-hero__score` covers
 * either case so digits never double.
 */
const SCORELESS_BADGES = new Set(["Frame-1618874295.svg", "Frame-1618874291.svg", "Frame-1618874293.svg"]);

function badgeFile(url: string) {
  return url.split("?")[0].split("/").pop() ?? "";
}

function HomeHero({
  props,
  ratings = [],
}: {
  props: Extract<Section, { type: "hero_home" }>["props"];
  ratings?: RatingCard[];
}) {
  const slides = props.slides.filter((slide) => slide.text);
  const [laterSlidesReady, setLaterSlidesReady] = useState(false);

  // Only the first slide is visible at load; the rest wait so they do not compete with the hero image.
  useEffect(() => {
    const ready = () => setLaterSlidesReady(true);
    if (document.readyState === "complete") {
      const timer = window.setTimeout(ready, 0);
      return () => window.clearTimeout(timer);
    }
    window.addEventListener("load", ready, { once: true });
    return () => window.removeEventListener("load", ready);
  }, []);

  useEffect(() => {
    const hero = document.getElementById("new-hero-section");
    const textWrapper = hero?.querySelector<HTMLElement>(".animated-text");
    const textInner = hero?.querySelector<HTMLElement>(".animated-text-inner");
    const imgWrapper = hero?.querySelector<HTMLElement>(".animated-image-wrapper");
    const descriptionContainer = hero?.querySelector<HTMLElement>(".animated-description-container");
    const descriptionInner = hero?.querySelector<HTMLElement>(".description-inner");
    if (!hero || !textWrapper || !textInner || !imgWrapper || !descriptionContainer || !descriptionInner) return;

    const total = Math.min(textInner.children.length, imgWrapper.children.length, descriptionInner.children.length);
    if (total < 1) return;

    const clones: HTMLElement[] = [];
    if (total >= 2) {
      while (textInner.children.length > total) textInner.lastElementChild?.remove();
      while (imgWrapper.children.length > total) imgWrapper.lastElementChild?.remove();
      while (descriptionInner.children.length > total) descriptionInner.lastElementChild?.remove();
      [textInner, imgWrapper, descriptionInner].forEach((parent) => {
        const clone = parent.children[0].cloneNode(true) as HTMLElement;
        clone.dataset.rswClone = "true";
        parent.appendChild(clone);
        clones.push(clone);
      });
    }

    const spans = Array.from(textInner.children) as HTMLElement[];
    const descriptions = Array.from(descriptionInner.children) as HTMLElement[];
    const widths: number[] = [];
    const descriptionHeights: number[] = [];
    const descriptionOffsets: number[] = [];
    let current = 0;
    let isTransitioning = false;
    let paused = false;
    let timer = 0;

    const measure = () => {
      widths.length = 0;
      const h1 = textWrapper.closest("h1");
      const h1Style = h1 ? getComputedStyle(h1) : getComputedStyle(textWrapper);
      const ruler = document.createElement("div");
      ruler.style.cssText = `position:absolute;visibility:hidden;white-space:nowrap;font-size:${h1Style.fontSize};font-family:${h1Style.fontFamily};font-weight:${h1Style.fontWeight};letter-spacing:${h1Style.letterSpacing};top:-9999px;left:-9999px;`;
      document.body.appendChild(ruler);
      spans.forEach((span) => {
        ruler.textContent = span.textContent?.trim() ?? "";
        widths.push(ruler.getBoundingClientRect().width);
      });
      ruler.remove();

      descriptionHeights.length = 0;
      descriptionOffsets.length = 0;
      let offset = 0;
      descriptions.forEach((desc) => {
        const height = desc.offsetHeight;
        descriptionHeights.push(height);
        descriptionOffsets.push(offset);
        offset += height;
      });
    };

    const move = (index: number, animate: boolean) => {
      if (widths[index] == null) return;
      const transition = animate ? "transform 0.6s cubic-bezier(0.77, 0, 0.18, 1)" : "none";
      const widthTransition = animate ? "width 0.6s cubic-bezier(0.77, 0, 0.18, 1)" : "none";
      textInner.style.transition = transition;
      textWrapper.style.transition = widthTransition;
      descriptionInner.style.transition = transition;
      descriptionContainer.style.transition = animate ? "height 0.6s cubic-bezier(0.77, 0, 0.18, 1)" : "none";
      imgWrapper.style.transition = transition;
      textInner.style.transform = `translateY(calc(-${index} * 1.2em))`;
      textWrapper.style.width = `${widths[index]}px`;
      if (descriptionOffsets[index] != null) {
        descriptionInner.style.transform = `translateY(-${descriptionOffsets[index]}px)`;
        descriptionContainer.style.height = `${descriptionHeights[index]}px`;
      }
      imgWrapper.style.transform = `translateX(calc(-${index} * 100%))`;
    };

    const next = () => {
      if (isTransitioning || paused || total < 2) return;
      isTransitioning = true;
      current += 1;
      move(current, true);
      window.setTimeout(() => {
        if (current === total) {
          current = 0;
          move(0, false);
        }
        isTransitioning = false;
      }, 650);
    };

    const start = () => {
      if (total < 2) return;
      window.clearInterval(timer);
      timer = window.setInterval(next, 3000);
    };

    const onEnter = () => {
      paused = true;
      window.clearInterval(timer);
    };
    const onLeave = () => {
      paused = false;
      next();
      start();
    };

    hero.classList.add("js-ready");
    measure();
    move(0, false);
    start();
    imgWrapper.addEventListener("mouseenter", onEnter);
    imgWrapper.addEventListener("mouseleave", onLeave);

    const onResize = () => {
      measure();
      move(current, false);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("resize", onResize);
      imgWrapper.removeEventListener("mouseenter", onEnter);
      imgWrapper.removeEventListener("mouseleave", onLeave);
      clones.forEach((clone) => clone.remove());
      hero.classList.remove("js-ready");
    };
  }, [slides.length]);

  return (
    <section id="new-hero-section" className="new-index-page">
      {props.background?.url ? (
        <div className="bg-image">
          <img fetchPriority="high" src={props.background.url} alt={props.background.alt} className="skip-lazy" />
        </div>
      ) : null}
      <div className="container">
        <div className="row align-items-center row-gap-4">
          <div className="col-xl-6">
            <div className="hero-content">
              {props.eyebrow ? <h5 className="text-center text-xl-start">{props.eyebrow}</h5> : null}
              <h1>
                <RichText html={props.titleBefore} />{" "}
                <span className="primary-text animated-text">
                  <span className="animated-text-inner">
                    {slides.map((slide) => (
                      <span key={slide.text}>{slide.text}</span>
                    ))}
                  </span>
                </span>{" "}
                <RichText html={props.titleAfter} />
              </h1>
              <div className="animated-description-container">
                <span className="description-inner">
                  {slides.map((slide) => (
                    <span key={`${slide.text}-desc`} className="desc-text">
                      {slide.description}
                    </span>
                  ))}
                </span>
              </div>
              <div className="d-flex align-items-center flex-wrap justify-content-center justify-content-xl-start gap-3">
                {props.buttons.map((button, index) => (
                  <Link key={button.text} href={siteHref(button.url)} className={index === 0 ? "primary-btn" : "secondary-btn"}>
                    {button.text} <i className="fa-solid fa-arrow-right" />
                  </Link>
                ))}
              </div>
              {props.platforms.length ? (
                <div className="online-platforms-image">
                  {props.platforms.map((platform) => {
                    const href = platform.link || platform.url;
                    const name = platform.alt || siteName(href);
                    const card = ratings.find((item) => item.url && siteName(item.url) === siteName(href));
                    const rating = card && /^\d(?:\.\d)?$/.test(card.rating.trim()) ? card.rating.trim() : "";
                    const addScore = Boolean(rating) && SCORELESS_BADGES.has(badgeFile(platform.url));
                    const label = name ? `${name}${rating ? `, rated ${rating}` : ""} (opens in a new tab)` : undefined;
                    return (
                      <a key={platform.url} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                        <img src={platform.url} alt={platform.alt} />
                        {addScore ? (
                          <span className="rsw-hero__score" aria-hidden="true">
                            {rating}
                          </span>
                        ) : null}
                      </a>
                    );
                  })}
                </div>
              ) : null}
            </div>
          </div>
          <div className="col-xl-6">
            <div className="hero-image">
              <div className="animated-image-wrapper">
                {slides.map((slide, index) =>
                  slide.image?.url ? (
                    <img decoding="async" key={slide.text} src={index === 0 || laterSlidesReady ? slide.image.url : undefined} alt={slide.image.alt || slide.text} />
                  ) : (
                    <span key={slide.text} />
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LogoCloud({ props }: { props: Extract<Section, { type: "logo_cloud" }>["props"] }) {
  return (
    <section id="trusted-clients" className={props.className || "rsw-bg-gray"}>
      <div className="container">
        <div className="fade-effect-clients left" />
        <h3 className="text-center">
          <RichText html={props.title} />
        </h3>
        <div className="client-logo-slider">
          <div className="slider-track">
            {props.logos.map((logo, index) => (
              <p className="logo" key={`${logo.url}-${index}`}>
                <img loading="lazy" decoding="async" src={logo.url} alt={logo.alt || "client logo"} className="logo" />
              </p>
            ))}
          </div>
        </div>
        <div className="fade-effect-clients right" />
      </div>
    </section>
  );
}

/**
 * Services We Offer — sticky tab + scroll-driven panels layout.
 */
function ServiceGroups({ props }: { props: Extract<Section, { type: "service_groups" }>["props"] }) {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const panelRefs = useRef<Array<HTMLElement | null>>([]);
  const groupCount = props.groups.length;

  useEffect(() => {
    const panels = panelRefs.current.slice(0, groupCount).filter((panel): panel is HTMLElement => Boolean(panel));
    if (!panels.length) return;
    const reduced = window.matchMedia(REDUCED_MOTION).matches;
    let frame = 0;
    let lastActive = -1;

    const update = () => {
      frame = 0;
      const viewportCenter = window.innerHeight / 2;
      const maxDistance = window.innerHeight * 0.5;
      let nearest = 0;
      let nearestDistance = Infinity;
      let crossing = -1;
      panels.forEach((panel, panelIndex) => {
        const rect = panel.getBoundingClientRect();
        const offset = rect.top + rect.height / 2 - viewportCenter;
        const distance = Math.abs(offset);
        const opacity = Math.max(0, Math.min(1, 1.5 - distance / maxDistance));
        panel.style.opacity = String(opacity);
        panel.style.transform = reduced ? "" : `translate3d(0, ${(Math.sign(offset) * (1 - opacity) * 28).toFixed(1)}px, 0)`;
        if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) crossing = panelIndex;
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearest = panelIndex;
        }
      });
      if (crossing >= 0) nearest = crossing;
      if (nearest !== lastActive) {
        lastActive = nearest;
        setActive(nearest);
      }
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
      panels.forEach((panel) => {
        panel.style.removeProperty("opacity");
        panel.style.removeProperty("transform");
      });
    };
  }, [groupCount]);

  useEffect(() => {
    const tab = tabRefs.current[active];
    const indicator = indicatorRef.current;
    const tabs = tabsRef.current;
    if (!tab || !tabs) return;
    if (indicator) {
      indicator.style.height = `${tab.offsetHeight}px`;
      indicator.style.transform = `translate3d(0, ${tab.offsetTop}px, 0)`;
    }
    if (tabs.scrollWidth > tabs.clientWidth + 1) revealInStrip(tabs, tab, 24);
  }, [active]);

  function goToPanel(index: number) {
    const target = panelRefs.current[index];
    if (!target) return;
    setActive(index);
    const headerHeight = document.querySelector("header")?.getBoundingClientRect().height || 0;
    const rect = target.getBoundingClientRect();
    const offset = Math.max(headerHeight + 24, (window.innerHeight + headerHeight - rect.height) / 2);
    const y = rect.top + window.scrollY - offset;
    window.scrollTo({ top: y, behavior: window.matchMedia(REDUCED_MOTION).matches ? "auto" : "smooth" });
    target.focus({ preventScroll: true });
  }

  return (
    <section id="grow-solution-section" className="new-index-page rsw-services rsw-bg-gray">
      <div className="container">
        <div className="rsw-services__layout">
          <div className="rsw-services__aside">
            <div className="rsw-services__intro">
              <h2 className="section-title-spacing">
                <RichText html={props.title} />
              </h2>
              {props.description ? <p>{props.description}</p> : null}
            </div>
            <nav className="rsw-services__tabs" id="tabsCol" ref={tabsRef} aria-label="Service categories">
              <span className="rsw-services__indicator" ref={indicatorRef} aria-hidden="true" />
              {props.groups.map((group, index) => (
                <a
                  key={group.title}
                  href={`#panel-${index}`}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  className={`rsw-tab${index === active ? " is-active" : ""}`}
                  aria-current={index === active ? "location" : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    goToPanel(index);
                  }}
                >
                  <span className="rsw-tab__label">{group.title}</span>
                  <span className="rsw-tab__arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </a>
              ))}
            </nav>
          </div>
          <div className="rsw-services__panels" id="panelsCol">
            {props.groups.map((group, index) => (
              <article
                key={group.title}
                className="rsw-panel"
                id={`panel-${index}`}
                aria-labelledby={`panel-title-${index}`}
                tabIndex={-1}
                ref={(node) => {
                  panelRefs.current[index] = node;
                }}
              >
                <div className="rsw-panel__body">
                  <h3 className="rsw-panel__title" id={`panel-title-${index}`}>
                    {group.icon?.url ? <img loading="lazy" decoding="async" src={group.icon.url} alt="" /> : null}
                    {group.title}
                  </h3>
                  <RichText html={group.description} className="rsw-panel__text" />
                  {group.links.length ? (
                    <ul className="rsw-panel__links">
                      {group.links.map((link) => (
                        <li key={link}>
                          <img loading="lazy" decoding="async" src={themeAsset("images/chevron-right.svg")} className="icon" alt="" />
                          {link}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <a href={group.url || "#"} className="primary-btn" target="_blank" rel="noreferrer">
                    {serviceCtaLabel(group.urlTitle, group.title)} <ArrowIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function IndustryBand({ props }: { props: Extract<Section, { type: "industry_band" }>["props"] }) {
  const [active, setActive] = useState(0);
  return (
    <section id="new-serving-industries" className="new-index-page rsw-bg-dark">
      <div className="container">
        <div className="row">
          <div className="col-12 col-xl-9 text-center text-xl-start">
            <h2 className="section-title-spacing">
              <RichText html={props.title} />
            </h2>
            {props.description ? <p>{props.description}</p> : null}
          </div>
          <div className="col-12 mt-3 mt-lg-5">
            <div className="expanding-cards-container">
              {props.cards.map((card, index) => (
                <div
                  key={card.title}
                  className={`exp-card ${industryColors[index % industryColors.length]}${index === active ? " exp-card--active" : ""}`}
                  data-index={index}
                  onMouseEnter={() => setActive(index)}
                >
                  <a href={card.url || "#"}>
                    <div className="exp-card__inner">
                      <h4 className="exp-card__title" {...htmlProps(card.title)} />
                      {card.image?.url ? (
                        <div className="exp-card__image">
                          <img loading="lazy" decoding="async" src={card.image.url} alt={card.title || ""} />
                        </div>
                      ) : null}
                      <div className="exp-card__content">
                        <span className="exp-card__arrow exp-card__arrow--accent">
                          <i className="fa-solid fa-arrow-right" />
                        </span>
                        {card.excerpt ? <p className="exp-card__desc">{card.excerpt}</p> : null}
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function processButton(text: string | undefined, url: string | undefined, className = "primary-btn mx-auto mx-lg-0 w-lg-100") {
  if (!text) return null;
  if (url) {
    return (
      <a href={url} className={className}>
        {text}
      </a>
    );
  }
  return <div className={className}>{text}</div>;
}

export type RatingCard = Extract<Section, { type: "stats_band" }>["props"]["cards"][number];

/** Output of the theme's `[common_review type="card"]` shortcode (`render_rating_cards()`). */
export function RatingCards({ cards }: { cards?: RatingCard[] }) {
  if (!cards?.length) return null;
  return (
    <div className="new-ratings-wrap">
      {cards.map((card) => (
        <a key={card.label || card.url} href={card.url || "#"} className="new-rating-card" target="_blank" rel="noreferrer">
          <div className="image-wrappe">
            {card.logo?.url ? <img loading="lazy" decoding="async" src={card.logo.url} alt="rating platform" className="img-fluid" /> : null}
          </div>
          <div className="content-wrapper">
            <div className="ratings">
              <i className="fa-solid fa-star" />
              <span className="average-rating">{card.rating}</span>
              {card.count ? <span className="ratings-count">/&nbsp;{card.count}</span> : null}
            </div>
            <div className="platform">
              <span>{card.label}</span>
            </div>
          </div>
        </a>
      ))}
    </div>
  );
}

/** "500+" → "500" plus a branded "+" span. Values that already contain markup are left alone. */
function emphasizeSuffix(value: string) {
  if (value.includes("<")) return value;
  const match = /^(\D*?)(\d[\d,]*(?:\.\d+)?)(\D*)$/.exec(value.trim());
  if (!match || !match[3].trim()) return value;
  return `${match[1]}${match[2]}<span class="rsw-stat__suffix">${match[3]}</span>`;
}

function descriptionLines(text: string | undefined) {
  return (text ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

/**
 * Why Choose — editorial layout: heading + lede, then one white sheet with a
 * ruled figures row and platform ratings beneath (CMS stats / cards / actions unchanged).
 */
export function WhyChoose({ props }: { props: Extract<Section, { type: "stats_band" }>["props"] }) {
  const description = descriptionLines(props.description).join(" ");
  return (
    <section className="new-index-page rsw-why rsw-bg-gray" id="new-why-choose-rsw-section">
      <div className="container">
        <div className="rsw-why__head">
          <h2 className="rsw-why__title">
            <RichText html={props.title} />
          </h2>
          {description ? <p className="rsw-why__lede">{description}</p> : null}
        </div>
        {props.stats.length || props.cards?.length ? (
          <div className="rsw-why__sheet">
            {props.stats.length ? (
              <dl className="rsw-why__figures">
                {props.stats.map((stat) => (
                  <div key={stat.value || stat.label} className="rsw-why__figure">
                    <dt className="rsw-why__label" {...htmlProps(stat.label)} />
                    <dd className="rsw-why__value">
                      <CountUp html={emphasizeSuffix(stat.value)} />
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {props.cards?.length ? (
              <div className="rsw-why__proof">
                <ul className="rsw-ratings">
                  {props.cards.map((card) => (
                    <li key={card.label || card.url}>
                      {card.url && card.url !== "#" ? (
                        <a href={card.url} className="rsw-rating" target="_blank" rel="noreferrer">
                          <span className="rsw-rating__logo">
                            {card.logo?.url ? <img loading="lazy" decoding="async" src={card.logo.url} alt="" /> : null}
                          </span>
                          <span className="rsw-rating__body">
                            <span className="rsw-rating__score">
                              <i className="fa-solid fa-star" aria-hidden="true" />
                              <span className="average-rating">{card.rating}</span>
                              {card.count ? <span className="ratings-count">/&nbsp;{card.count}</span> : null}
                            </span>
                            <span className="rsw-rating__platform">{card.label}</span>
                          </span>
                        </a>
                      ) : (
                        <div className="rsw-rating">
                          <span className="rsw-rating__logo">
                            {card.logo?.url ? <img loading="lazy" decoding="async" src={card.logo.url} alt="" /> : null}
                          </span>
                          <span className="rsw-rating__body">
                            <span className="rsw-rating__score">
                              <i className="fa-solid fa-star" aria-hidden="true" />
                              <span className="average-rating">{card.rating}</span>
                              {card.count ? <span className="ratings-count">/&nbsp;{card.count}</span> : null}
                            </span>
                            <span className="rsw-rating__platform">{card.label}</span>
                          </span>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        ) : null}
        {props.actions?.length ? (
          <div className="online-platform">
            {props.actions.map((action) => (
              <a key={action.name} href={action.url || "#"} className={`${action.className}-btn`} target="_blank" rel="noreferrer">
                {action.icon ? <img loading="lazy" decoding="async" src={action.icon} alt="" /> : null}
                {action.name}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProcessSteps({ props }: { props: Extract<Section, { type: "process_steps" }>["props"] }) {
  return (
    <section className="new-index-page rsw-bg-gray" id="new-development-process-section">
      <div className="container">
        <div className="row">
          <div className="col-12 col-xl-9 text-center text-xl-start">
            <h2 className="section-title-spacing">
              <RichText html={props.title} />
            </h2>
            {props.description ? <p>{props.description}</p> : null}
          </div>
        </div>
        <div className="row justify-content-between align-items-center process-container">
          <div className="col-lg-2 p-0">{processButton(props.startText, props.startUrl)}</div>
          <div className="col-lg-7">
            <div className="design-process-steps">
              {props.designTitle ? <h4 className="text-center" {...htmlProps(props.designTitle)} /> : null}
              <div className="steps-grid">
                {props.steps.map((step) => (
                  <div key={step.step || step.label} className="step-item">
                    {step.step}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="col-lg-2 p-0">{processButton(props.endText, props.endUrl, "primary-btn mx-auto m-lg-0 ms-lg-auto w-lg-100")}</div>
        </div>
        <div className="row justify-content-center new-development-process-content">
          {props.steps.map((step, index) => (
            <div key={step.label || step.step} className="col-sm-6 col-md-4 col-xl-2 p-0">
              <div className="development-stack">
                <div className="development-fileld">
                  <h4>
                    <span className="primary-text">{String(index + 1).padStart(2, "0")}</span>
                  </h4>
                  <h4 className="border-left">{step.label}</h4>
                </div>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials({ props }: { props: Extract<Section, { type: "testimonials" }>["props"] }) {
  const swiperRef = useThemeSwiper(clientTestimonialSwiper, props.items.length > 0);

  if (!props.items.length) return null;
  return (
    <section id="new-testimonials" className="rsw-bg-gray">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-xl-3 mb-4 mb-xl-0">
            <div className="left-part">
              <div className="vector-image d-none d-xl-block">
                <img loading="lazy" decoding="async" src={themeAsset("images/testimonial-vector.svg")} alt="vector image" />
              </div>
              <div className="d-flex flex-column text-center text-xl-start">
                <h2 {...htmlProps(props.title || "Clients <span class=\"primary-text\">Testimonials</span>")} />
                {props.description ? <p className="mt-3 mt-xl-4">{props.description}</p> : null}
              </div>
            </div>
          </div>
          <div className="col-xl-9 position-relative overflow-hidden py-md-5 py-3 ps-xl-5 ps-0">
            <div className="testimonials-container">
              <div className="testimonials-arrows">
                <div className="arrow-btn swiper-button-prev-custom" id="customPrevBtn">
                  <i className="fa-solid fa-chevron-left" />
                </div>
                <div className="arrow-btn swiper-button-next-custom" id="customNextBtn">
                  <i className="fa-solid fa-chevron-right" />
                </div>
              </div>
              <div className="testimonials-swiper swiper" id="testimonialSwiper" ref={swiperRef}>
                <div className="swiper-wrapper">
                  {props.items.map((item) => (
                    <div key={item.name || item.title} className="swiper-slide">
                      <div className="testimonial-card">
                        <div className="author-wrapper">
                          <div className="testimonial-image-area">
                            {item.image?.url ? <img loading="lazy" decoding="async" src={item.image.url} alt="client photo" /> : null}
                          </div>
                          <div className="testimonial-author">
                            <h6>{item.name || item.title}</h6>
                            {item.platform ? <span>{item.platform}</span> : null}
                          </div>
                        </div>
                        <div className="testimonial-content-area">
                          <div className="testimonial-quote">
                            <p>{item.review || item.excerpt}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute-bg-image">
              <img loading="lazy" decoding="async" src={themeAsset("images/Vector.png")} alt="bg-vector-image" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Portfolio({ props }: { props: Extract<Section, { type: "portfolio_cards" }>["props"] }) {
  const swiperRef = useThemeSwiper(caseStudySwiper, props.items.length > 0);

  return (
    <section className="new-index-page rsw-bg-gray" id="new-case-study-section">
      <div id="new-portfolio-list-grid">
        <div className="container">
          <div className="row">
            <div className="col-12 section-title-spacing">
              <div className="new-case-study-content">
                <div className="new-case-study-title">
                  <h2 className="section-title-spacing">
                    <RichText html={props.eyebrow || props.title} />
                  </h2>
                  {props.title ? <p>{props.title}</p> : null}
                </div>
                {props.ctaText ? (
                  <div className="new-case-study-btn">
                    <Link href={siteHref(props.ctaUrl)} className="primary-btn">
                      {props.ctaText} <i className="fa-solid fa-arrow-right" />
                    </Link>
                  </div>
                ) : null}
              </div>
            </div>
            <div className="col-12">
              <div className="swiper case-study-swiper" ref={swiperRef}>
                <div className="swiper-wrapper">
                  {props.items.map((item) => (
                    <div key={item.title || item.url} className="swiper-slide">
                      <div className="protfolio-box">
                        <a href={item.url || "#"} className="portfolio-detail-link">
                          <div className={`portfolio-image${item.hoverImage ? " has-hover-image" : ""}`}>
                            <img loading="lazy" src={item.image?.url || portfolioFallbackImage} className="img-fluid portfolio-image-default" alt={item.title || ""} />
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
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Blog({ props }: { props: Extract<Section, { type: "blog_cards" }>["props"] }) {
  const swiperRef = useThemeSwiper(blogSwiper, props.items.length > 0);
  const stacked = props.layout === "stacked";
  const below = props.layout === "below";
  const MetaTag = props.metaTag ?? "h5";
  const button = props.ctaText ? (
    <Link href={siteHref(props.ctaUrl)} className="primary-btn mx-auto mt-4">
      {props.ctaText} <i className={stacked || below ? "fas fa-arrow-right" : "fa-solid fa-arrow-right"} />
    </Link>
  ) : null;
  const slider = (
    <div className="post-section-content">
      <div className="swiper blog-swiper" ref={swiperRef}>
        <div className="swiper-wrapper">
          {props.items.map((item) => {
            const card = (
              <>
                <img loading="lazy" decoding="async" src={item.image?.url || blogFallbackImage} alt={item.title || ""} className="image-fluid" />
                <div className="post-content">
                  {item.meta ? <MetaTag className="text-white">{item.meta}</MetaTag> : null}
                  <p className={props.selected ? undefined : "text-white"}>{item.title}</p>
                  <a href={item.url || "#"} className="learn-more-btn">
                    Learn More <i className="fa fa-arrow-right" />
                  </a>
                </div>
              </>
            );
            return (
              <div key={item.title} className="swiper-slide">
                {props.selected ? (
                  <article className="post-item">
                    <div className="post-image">{card}</div>
                  </article>
                ) : (
                  <article className="post-image">{card}</article>
                )}
              </div>
            );
          })}
        </div>
        {stacked || below ? null : button}
      </div>
      {below ? button : null}
    </div>
  );

  return (
    <section id="blog-section" className="rsw-bg-gray">
      <div className="container">
        <div className={`row justify-content-center${stacked ? " mb-4" : ""}`}>
          <div className={stacked ? "col-lg-9" : "col-lg-9 section-title-spacing"}>
            <h2 className={props.titleClass || (stacked ? "text-center section-title-spacing" : "text-center m-0")}>
              <strong>
                <RichText html={props.title} />
              </strong>
            </h2>
          </div>
        </div>
        {stacked ? (
          <div className="col-12">
            {slider}
            {button}
          </div>
        ) : (
          slider
        )}
      </div>
    </section>
  );
}

/** Markup of the theme's commonFaqSection(); the Bootstrap bundle animates the collapse via data-bs-*. */
export function Faq({ props }: { props: Extract<Section, { type: "faq" }>["props"] }) {
  return (
    <section id="faq-section" className="rsw-bg-gray">
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div className="col-lg-9 text-center">
            <h2 className="section-title-spacing">
              <RichText html={props.title} />
            </h2>
            {props.description ? <RichParagraph html={props.description} /> : <p />}
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="accordion col-xl-9 xol-lg-10" id="faqAccordion">
            {props.items.map((item, index) => {
              const n = index + 1;
              const first = index === 0;
              return (
                <div key={item.question} className="accordion-item">
                  <h2 className="accordion-header" id={`heading${n}`}>
                    <button
                      className={`accordion-button${first ? "" : " collapsed"}`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#collapse${n}`}
                      aria-expanded={first}
                      aria-controls={`collapse${n}`}
                    >
                      <RichText html={item.question} />
                    </button>
                  </h2>
                  <div id={`collapse${n}`} className={`accordion-collapse collapse${first ? " show" : ""}`} aria-labelledby={`heading${n}`} data-bs-parent="#faqAccordion">
                    <div className="accordion-body" dangerouslySetInnerHTML={{ __html: item.answer }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Innovative({ props }: { props: Extract<Section, { type: "innovative_band" }>["props"] }) {
  return (
    <section className="new-index-page rsw-bg-gray">
      <div className="container">
        <div
          className="row solution-cta-banner desktop-block mobile-block"
          style={props.image?.url ? { backgroundImage: `url(${props.image.url})` } : undefined}
        >
          <div className="col-md-6 text-center text-md-start">
            <h2>
              <RichText html={props.title} />
            </h2>
            {props.description ? <p className="mx-auto my-3 my-xl-4">{props.description}</p> : null}
            {props.linkText ? (
              <a href={props.linkUrl || "#"} className="primary-btn mx-auto ms-md-0 me-md-auto" target="_blank" rel="noreferrer">
                {props.linkText} <i className="fa-solid fa-arrow-right" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Cta({ props }: { props: Extract<Section, { type: "cta_banner" }>["props"] }) {
  return (
    <section className="new-index-page rsw-bg-gray">
      <div className="container">
        <div
          className="row solution-cta-banner desktop-block mobile-block"
          style={props.image?.url ? { backgroundImage: `url(${props.image.url})` } : undefined}
        >
          <div className="col-md-11 col-lg-9 multi-agent-page p-0">
            <h2 className="mb-0">
              <RichText html={props.heading} />
            </h2>
            {props.description ? (
              <RichParagraph html={props.description} />
            ) : null}
            <div className="d-flex align-items-center justify-content-center flex-wrap gap-2">
              {props.primaryText ? (
                <a href={ctaHref(props.primaryUrl)} className="primary-btn">
                  {props.primaryText} <i className="fa fa-arrow-right" />
                </a>
              ) : null}
              {props.secondaryText ? (
                <a href={ctaHref(props.secondaryUrl)} className="white-btn">
                  {props.secondaryText} <i className="fa fa-arrow-right" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeTheme({ sections }: { sections: Section[]; form: FormConfig }) {
  const statsBand = sections.find((section): section is Extract<Section, { type: "stats_band" }> => section.type === "stats_band");
  const ratingCards = statsBand?.props.cards ?? [];

  return (
    <>
      {sections.map((section, index) => {
        const key = `${section.type}-${index}`;
        switch (section.type) {
          case "hero_home":
            return <HomeHero key={key} props={section.props} ratings={ratingCards} />;
          case "logo_cloud":
            return <LogoCloud key={key} props={section.props} />;
          case "service_groups":
            return <ServiceGroups key={key} props={section.props} />;
          case "industry_band":
            return <IndustryBand key={key} props={section.props} />;
          case "stats_band":
            return <WhyChoose key={key} props={section.props} />;
          case "process_steps":
            return <ProcessSteps key={key} props={section.props} />;
          case "testimonials":
            return <Testimonials key={key} props={section.props} />;
          case "portfolio_cards":
            return <Portfolio key={key} props={section.props} />;
          case "blog_cards":
            return <Blog key={key} props={section.props} />;
          case "faq":
            return <Faq key={key} props={section.props} />;
          case "innovative_band":
            return <Innovative key={key} props={section.props} />;
          case "cta_banner":
            return <Cta key={key} props={section.props} />;
          case "generic":
            return <GenericSection key={key} section={section} />;
          default:
            return null;
        }
      })}
    </>
  );
}
