"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { siteHref, themeAsset } from "@/lib/site";
import { RichParagraph, RichText } from "@/components/ui/RichText";
import { Blog, Cta, Faq, LogoCloud, Testimonials, WhyChoose } from "@/components/sections/HomeTheme";
import { GenericSection } from "@/components/sections/GenericSection";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { CareerModal } from "@/components/forms/CareerModal";
import { ClutchBanner } from "@/components/sections/ClutchBanner";
import { EventGallery } from "@/components/sections/EventGallery";
import { useScrollReveal } from "@/lib/theme-behaviors/useScrollReveal";
import { useThemeSwiper } from "@/lib/theme-behaviors/useThemeSwiper";
import { videoTestimonialSwiper } from "@/lib/theme-behaviors/swiper-options";
import { bindTestimonialVideos, videoSwiperEvents } from "@/lib/theme-behaviors/testimonial-videos";
import { htmlProps } from "@/lib/html";
import type { Cf7FormData, FormConfig, Section } from "@/types/content";


function text(value: unknown) {
  return typeof value === "string" ? value : "";
}

function cf7Of(value: unknown): Cf7FormData | null {
  const form = value as Partial<Cf7FormData> | null;
  return form && typeof form.id === "number" && typeof form.html === "string" ? (form as Cf7FormData) : null;
}

function rows(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is Record<string, unknown> => !!item && typeof item === "object" && !Array.isArray(item)) : [];
}

function strings(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string" && item !== "") : [];
}

function ctaHref(url: string) {
  if (!url) return "#";
  if (url.startsWith("#")) return url;
  return siteHref(url);
}

function Stars({ rating, starIcon, halfIcon, alt = "icon", bare = false }: { rating: number; starIcon: string; halfIcon: string; alt?: string; bare?: boolean }) {
  const icons = [];
  for (let i = 1; i <= 5; i += 1) {
    if (rating >= i) icons.push(starIcon);
    else if (rating >= i - 0.5) icons.push(halfIcon);
  }
  const images = icons.map((src, index) => <img loading="lazy" decoding="async" key={`${src}-${index}`} src={src} alt={alt} className="icon" />);
  return bare ? <>{images}</> : <div className="stars">{images}</div>;
}

function Hero({ props }: { props: Record<string, unknown> }) {
  const image = text(props.image);
  return (
    <section id="hero-section" className={`${text(props.className)} rsw-bg-white`.trim()}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-xl-8 col-md-6 col-12">
            <div className="hero-content text-center text-md-start">
              {text(props.eyebrow) ? <h5>{text(props.eyebrow)}</h5> : null}
              <h1>
                <strong>
                  <RichText html={text(props.title)} />
                </strong>
              </h1>
              {text(props.ctaText) ? (
                <a href={ctaHref(text(props.ctaUrl))} className="primary-btn mx-auto ms-md-0 me-md-auto">
                  {text(props.ctaText)} <i className="fa-solid fa-arrow-right" />
                </a>
              ) : null}
            </div>
          </div>
          <div className="col-xl-4 col-md-6 col-12 d-none d-md-block">
            <div className="hero-image">{image ? <img src={image} alt="hero-vector-image" className="image-fluid animated-banner" /> : null}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesBanner({ props }: { props: Record<string, unknown> }) {
  return (
    <section id="info-banner" className="services-banner-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-7 mb-lg-0">
            <div className="banner-text">
              {text(props.eyebrow) ? <span className="sub-heading">{text(props.eyebrow)}</span> : null}
              <h1 className="main-quote">
                <div className="banner-link-text">
                  <span dangerouslySetInnerHTML={{ __html: text(props.title) }} />
                </div>
              </h1>
              {text(props.ctaText) && text(props.ctaUrl) ? (
                <div className="banner-link services-banner-link">
                  <div className="get-in-touch-link">
                    <a href={ctaHref(text(props.ctaUrl))} className="primary-btn">
                      <span className="link-content">{text(props.ctaText)}</span>
                      <i className="fas fa-arrow-right" />
                    </a>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
          <div className="col-lg-5">
            <div className="services-banner-image">
              {text(props.image) ? <img src={text(props.image)} className="img-fluid animated-banner" alt="services banner" width={500} height={576} /> : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EmployeeWall({ props }: { props: Record<string, unknown> }) {
  const people = rows(props.people);
  const [shown, setShown] = useState(18);
  const sentinel = useRef<HTMLDivElement>(null);
  const visible = people.slice(0, shown);
  useEffect(() => {
    const node = sentinel.current;
    if (!node || shown >= people.length) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setShown((count) => Math.min(count + 18, people.length));
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [shown, people.length]);
  const left = visible.filter((_, index) => index % 2 === 0);
  const right = visible.filter((_, index) => index % 2 === 1);
  const card = (person: Record<string, unknown>, index: number) => (
    <div className="box employee-box" data-index={index + 1} key={`${text(person.name)}-${index}`}>
      <div className="people-say-box">
        <div className="person-name mb-3 gap-3">
          <div className="person-image">{text(person.image) ? <img loading="lazy" decoding="async" src={text(person.image)} width={100} height={100} alt="Employee" /> : null}</div>
          <div className="name-part-area">
            <div className="name-part">
              <span className="name para-content">{text(person.name)}</span>
              <span className="position">{text(person.role)}</span>
            </div>
          </div>
        </div>
        <p className="para-content">
          <q>{text(person.quote)}</q>
        </p>
      </div>
    </div>
  );
  return (
    <>
    <section id="employee-speak-section" className="section-margin-bottom box-container-setion rsw-bg-gray">
      <div className="container">
        <div className="row">
          <div className="col-md-12 employe-main-text-part">
            <div className="emp-cols-wrapper" id="employeeContainer">
              <div className="emp-col emp-col-left">{left.map(card)}</div>
              <div className="emp-col emp-col-right">{right.map(card)}</div>
            </div>
          </div>
        </div>
      </div>
      {shown < people.length ? <div ref={sentinel} id="loadMoreEmployess" /> : null}
    </section>
    <div className="bg-first-circle-development-approach top-bg-speaks-part" />
    </>
  );
}

function Split({ props }: { props: Record<string, unknown> }) {
  return (
    <section id="mobile-app-development" className={`${text(props.className)} rsw-bg-gray`.trim()}>
      <div className="container">
        <div className="row align-items-center gap-4 gap-lg-0">
          <div className="col-12 d-block d-lg-none text-center">
            {text(props.eyebrow) ? <h5 className="section-title-spacing">{text(props.eyebrow)}</h5> : null}
            <h2 className="section-title-spacing">
              <RichText html={text(props.title)} />
            </h2>
          </div>
          <div className="col-12 col-xl-5">
            <div className="mobile-app-image-wrapper">
              <div className="mobile-app-image">{text(props.image) ? <img loading="lazy" decoding="async" src={text(props.image)} alt="" className="img-fluid default-image" /> : null}</div>
            </div>
          </div>
          <div className="col-12 col-xl-7 p-lg-4">
            <div className="mobile-app-content">
              <div className="d-none d-lg-block">
                {text(props.eyebrow) ? <h5 className="section-sub-title section-title-spacing">{text(props.eyebrow)}</h5> : null}
                <h2 className="section-title section-title-spacing">
                  <strong>
                    <RichText html={text(props.title)} />
                  </strong>
                </h2>
              </div>
              <RichParagraph html={text(props.description)} className="mb-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PerkGrid({ props }: { props: Record<string, unknown> }) {
  return (
    <section id="our-services-section" className="career-page rsw-bg-gray">
      <div className="container text-center">
        <div className="row justify-content-center">
          <div className="col-lg-9 section-title-spacing text-center">
            <h2 className="section-title-spacing">
              <strong>
                <RichText html={text(props.title)} />
              </strong>
            </h2>
            {text(props.description) ? <p>{text(props.description)}</p> : null}
          </div>
        </div>
        <div className="row justify-content-center">
          {rows(props.items).map((item) => (
            <div className="col-12 col-sm-6 col-xl-4 p-3" key={text(item.title)}>
              <div className="service-card">
                <div className="service-card-icon">{text(item.icon) ? <img loading="lazy" decoding="async" src={text(item.icon)} alt="icon" /> : null}</div>
                <h4 {...htmlProps(text(item.title))} />
                <p>{text(item.description)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function JobList({ props, form }: { props: Record<string, unknown>; form: FormConfig }) {
  const [open, setOpen] = useState<number | null>(null);
  const [applyFor, setApplyFor] = useState<string | null>(null);
  const closeApply = useCallback(() => setApplyFor(null), []);
  const jobs = rows(props.jobs);
  const applyForm = cf7Of(props.cf7);
  return (
    <div className="services-bg-circle-part">
      <section id="current-opening-section" className="rsw-bg-white">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9 section-title-spacing text-center">
              <h2 className="section-title-spacing">
                <strong {...htmlProps(text(props.title))} />
              </h2>
              {text(props.description) ? <p>{text(props.description)}</p> : null}
            </div>
          </div>
          <div className="opening-position-wrapper">
            {jobs.map((job, index) => (
              <div className="job-card" key={text(job.title)}>
                <div className="job-header">
                  <div className="job-icon">{text(job.logo) ? <img loading="lazy" decoding="async" src={text(job.logo)} alt="icon" /> : null}</div>
                  <div className="job-info">
                    <h3>{text(job.title)}</h3>
                    <div className="job-meta">
                      <p>
                        <img loading="lazy" decoding="async" src={themeAsset("images/career/map-marker.svg")} alt="icon" className="icon" />
                        {text(job.location)}
                      </p>
                      <p>
                        <img loading="lazy" decoding="async" src={themeAsset("images/career/briefcase.svg")} alt="icon" className="icon" />
                        {text(job.experience)}
                      </p>
                      <p>
                        <img loading="lazy" decoding="async" src={themeAsset("images/career/watch.svg")} alt="icon" className="icon" />
                        {text(job.method)}
                      </p>
                    </div>
                  </div>
                  <button className="view-more-btn primary-btn" type="button" onClick={() => setOpen(open === index ? null : index)}>
                    <span className="btn-text">More Details</span>
                  </button>
                </div>
                <div className={`job-details${open === index ? " show" : ""}`}>
                  <div className="row">
                    <div className="col-12 col-lg-8">
                      {text(job.roleTitle) || text(job.roleDescription) ? (
                        <div className="job-section">
                          {text(job.roleTitle) ? <h3 className="mb-2" {...htmlProps(text(job.roleTitle))} /> : null}
                          {text(job.roleDescription) ? <p>{text(job.roleDescription)}</p> : null}
                        </div>
                      ) : null}
                      {applyForm ? (
                        <button type="button" className="mb-3 primary-btn open-job-modal" onClick={() => setApplyFor(text(job.title))}>
                          Apply Now
                        </button>
                      ) : null}
                      <div className="job-section">
                        <h4 className="mb-2">Role and Responsibilities</h4>
                        {strings(job.responsibilities).map((point) => (
                          <p key={point}>
                            <img loading="lazy" decoding="async" src={themeAsset("images/career/hexagon-check 1.png")} alt="icon" className="icon" />
                            {point}
                          </p>
                        ))}
                      </div>
                      {strings(job.requirements).length ? (
                        <div className="job-section">
                          <h4 className="mb-2">Requirements</h4>
                          {strings(job.requirements).map((point) => (
                            <p key={point}>
                              <img loading="lazy" decoding="async" src={themeAsset("images/career/hexagon-check 1.png")} alt="icon" className="icon" />
                              {point}
                            </p>
                          ))}
                        </div>
                      ) : null}
                      <div className="job-section">
                        <h4 className="mb-2">Key Skills</h4>
                        <p>
                          <img loading="lazy" decoding="async" src={themeAsset("images/career/hexagon-check 1.png")} alt="icon" className="icon" />
                          {text(job.skills)}
                        </p>
                      </div>
                      <div className="job-section">
                        <h4 className="mb-2">Qualification</h4>
                        <p>
                          <img loading="lazy" decoding="async" src={themeAsset("images/career/hexagon-check 1.png")} alt="icon" className="icon" />
                          {text(job.qualification)}
                        </p>
                      </div>
                    </div>
                    <div className="col-12 col-lg-4 d-none d-lg-block">
                      <div className="career-card">
                        <div className="overlay-bg" />
                        <div className="career-content">
                          <div className="career-header">
                            <div className="accent-line" />
                            <div>
                              <h1 {...htmlProps(text(job.cardTitle))} />
                              <p className="mb-0">{text(job.cardDescription)}</p>
                            </div>
                          </div>
                          <div>
                            <div className="profile-name">{text(job.profileName)}</div>
                            <div className="profile-divider" />
                            <p className="profile-role">{text(job.profileRole)}</p>
                          </div>
                          <div className="d-flex flex-column gap-1 pt-4">
                            <div className="contact-item d-flex align-items-center gap-3">
                              <span>
                                <a href={`tel:${text(job.contact)}`}>{text(job.contact)}</a>
                              </span>
                            </div>
                            <div className="contact-item d-flex align-items-center gap-3">
                              <span>
                                <a href={`mailto:${text(job.email)}`}>{text(job.email)}</a>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {applyForm ? (
        <CareerModal open={applyFor !== null} form={form} cf7={applyForm} values={{ position: applyFor ?? "" }} onClose={closeApply} />
      ) : null}
    </div>
  );
}

function CareerJoin({ props, form }: { props: Record<string, unknown>; form: FormConfig }) {
  const [applying, setApplying] = useState(false);
  const closeApply = useCallback(() => setApplying(false), []);
  const applyForm = cf7Of(props.cf7);
  const openApply = (event: React.MouseEvent) => {
    if (!applyForm) return;
    event.preventDefault();
    setApplying(true);
  };
  return (
    <section id="join-us-section" className="rsw-bg-gray">
      <div className="container">
        <div className="row grow-business-wrapper align-items-center gap-4 gap-lg-0 mx-1 mx-lg-0">
          <div className="col-xl-9 position-relative text-center text-lg-start">
            <h2 className="section-title-spacing">
              <RichText html={text(props.title)} />
            </h2>
            <RichParagraph html={text(props.description)} className="pe-0 pe-lg-5" />
            {text(props.image) ? <img loading="lazy" decoding="async" src={text(props.image)} alt="vector arrow image" className="join-us-vector-img" /> : null}
          </div>
          <div className="col-xl-3 d-flex flex-column gap-3">
            <a href="tel:9512566601" className="mx-auto white-btn open-common-modal" onClick={openApply}>
              +91 9512566601
            </a>
            <a href="mailto:hr@rainstreamweb.com" className="mx-auto white-btn open-common-modal" onClick={openApply}>
              hr@rainstreamweb.com
            </a>
          </div>
        </div>
      </div>
      {applyForm ? <CareerModal open={applying} form={form} cf7={applyForm} onClose={closeApply} /> : null}
    </section>
  );
}

function PhotoGrid({ props }: { props: Record<string, unknown> }) {
  const images = Array.isArray(props.images) ? props.images.filter((item): item is string => typeof item === "string") : [];
  return (
    <section id="life-at-rainstream-section" className="rsw-bg-gray">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9 section-title-spacing text-center">
            <h2>
              <strong>
                Life at Rainstream <span className="primary-text">Technologies</span>
              </strong>
            </h2>
          </div>
        </div>
        <div className="image-grid">
          {images.slice(0, 5).map((src, index) => (
            <div className={`grid-item grid-item-${index + 1}`} key={src}>
              <img loading="lazy" decoding="async" src={src} alt="Life at Rainstream" />
            </div>
          ))}
        </div>
        {text(props.ctaText) ? (
          <a href={ctaHref(text(props.ctaUrl))} className="primary-btn mx-auto mt-4">
            {text(props.ctaText)}
            <i className="fas fa-arrow-right" />
          </a>
        ) : null}
      </div>
    </section>
  );
}

function ModelCards({ props }: { props: Record<string, unknown> }) {
  return (
    <section id="our-delivery-modals-section" className="rsw-bg-gray">
      <div className="container">
        <div className="row justify-content-center text-center">
          <div className="col-lg-9 section-title-spacing">
            <h2>
              <RichText html={text(props.title)} />
              {text(props.highlight) ? <span className="primary-text"> {text(props.highlight)}</span> : null}
            </h2>
          </div>
        </div>
        <div className="row justify-content-center">
          {rows(props.cards).map((card) => (
            <div className="col-12 col-md-6 col-xl-4 p-3" key={text(card.title)}>
              <div className="delivery-modals-card">
                <h4 className="mb-2 mb-xl-3">
                  <strong {...htmlProps(text(card.title))} />
                </h4>
                <ul>
                  {(Array.isArray(card.points) ? card.points : []).map((point) => (
                    <li key={String(point)}>{String(point)}</li>
                  ))}
                </ul>
                {text(card.buttonUrl) ? (
                  <a href={ctaHref(text(card.buttonUrl))} className="white-btn mt-3 mt-xl-4">
                    {text(card.buttonText)} <i className="fas fa-arrow-right" />
                  </a>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PurposeGrid({ props }: { props: Extract<Section, { type: "feature_grid" }>["props"] }) {
  return (
    <section id="our-purpose-section" className="rsw-bg-gray">
      <div className="container">
        <div className="row justify-content-center">
          {props.items.map((item) => (
            <div className="col-12 col-md-6 col-lg-4 p-3" key={item.title}>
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

function AgileSplit({ props }: { props: Record<string, unknown> }) {
  const paragraphs = Array.isArray(props.paragraphs) ? props.paragraphs.filter((item): item is string => typeof item === "string" && item !== "") : [];
  const steps = Array.isArray(props.steps) ? props.steps.filter((item): item is string => typeof item === "string") : [];
  const stepItems = rows(props.stepItems);
  // template-hiring.php splits at md; template-engagement-model.php at lg.
  const hiring = text(props.layout) === "hiring";
  return (
    <section id="agile-development-steps-section" className="rsw-bg-gray">
      <div className="container">
        <div className="row align-items-center gap-3 gap-md-0">
          <div className={hiring ? "col-12 col-md-6 text-center text-md-start" : "col-12 col-lg-6 text-center text-lg-start"}>
            {text(props.eyebrow) ? <h5 className="section-title-spacing">{text(props.eyebrow)}</h5> : null}
            <h2 className="section-title-spacing">
              <strong {...htmlProps(text(props.title))} />
            </h2>
            {paragraphs.map((paragraph) => (
              <p className="mb-3" key={paragraph} {...htmlProps(paragraph)} />
            ))}
          </div>
          <div className={hiring ? "col-12 col-md-6 mb-3" : "col-12 col-lg-6"}>
            {steps.map((step) => (
              <div className="agile-steps" key={step}>
                {text(props.icon) ? <img loading="lazy" decoding="async" src={text(props.icon)} className="icon" alt="icon" /> : null}
                <p>{step}</p>
              </div>
            ))}
            {stepItems.map((step) => (
              <div className="agile-steps" key={text(step.text)}>
                {text(step.icon) ? <img loading="lazy" decoding="async" src={text(step.icon)} className="icon" alt="icon" /> : null}
                <p {...htmlProps(text(step.text))} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EventBoard({ props }: { props: Record<string, unknown> }) {
  const events = rows(props.events);
  const [year, setYear] = useState("All");
  const [title, setTitle] = useState("All Events");
  const years = Array.isArray(props.years) ? props.years.filter((item): item is string => typeof item === "string") : [];
  const titles = Array.isArray(props.titles) ? props.titles.filter((item): item is string => typeof item === "string") : [];
  const visible = events.filter((event) => (year === "All" || text(event.year) === year) && (title === "All Events" || text(event.title) === title));
  return (
    <section id="rainstream-event-section" className="rsw-bg-gray">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12">
            <div className="event-filter">
              <select className="filter-dropdown lar-page" id="yearFilter" value={year} onChange={(event) => setYear(event.target.value)}>
                <option>All</option>
                {years.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <select className="filter-dropdown lar-page" id="eventFilter" value={title} onChange={(event) => setTitle(event.target.value)}>
                <option>All Events</option>
                {titles.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <div id="event-list-container">
          {visible.length ? (
            visible.map((event, index) => {
              const images = Array.isArray(event.images) ? event.images.filter((item): item is string => typeof item === "string") : [];
              const imageFirst = index % 2 === 0;
              const gallery = (
                <div className={imageFirst ? "col-md-6 mb-4 mb-md-0" : "col-md-6 order-md-2 mb-4 mb-md-0"}>
                  <EventGallery images={images} />
                </div>
              );
              const copy = (
                <div className={imageFirst ? "col-md-6" : "col-md-6 order-2 order-md-1"}>
                  <div className="event-description">
                    {text(event.date) ? (
                      <div className="event-date">
                        {text(props.calendar) ? <img loading="lazy" decoding="async" src={text(props.calendar)} alt="icon" className="icon" /> : null}
                        <p className="text-uppercase">{text(event.date)}</p>
                      </div>
                    ) : null}
                    <h2>{text(event.title)}</h2>
                    <RichParagraph html={text(event.description)} />
                    {text(event.quote) ? (
                      <p>
                        <q>{text(event.quote)}</q>
                      </p>
                    ) : null}
                  </div>
                </div>
              );
              return (
                <div className="row align-items-center pt-md-5 pt-4" key={`${text(event.title)}-${index}`}>
                  {imageFirst ? gallery : copy}
                  {imageFirst ? copy : gallery}
                </div>
              );
            })
          ) : (
            <div className="row">
              <div className="col-12 text-center py-5">
                <p className="no-records-message">No records found</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ReviewVideos({ props }: { props: Record<string, unknown> }) {
  const items = rows(props.items);
  const playIcon = text(props.playIcon);
  const pauseIcon = text(props.pauseIcon);
  const swiperRef = useThemeSwiper(videoTestimonialSwiper, items.length > 0, videoSwiperEvents);
  useEffect(() => bindTestimonialVideos(swiperRef.current, playIcon, pauseIcon), [swiperRef, playIcon, pauseIcon]);

  return (
    <section id="video-testimonial-slider" className="rsw-bg-gray">
      <div className="container">
        <div className="swiper video-testimonial-swiper" ref={swiperRef} data-play-icon={playIcon} data-pause-icon={pauseIcon}>
          <div className="swiper-wrapper">
            {items.map((item) => (
              <div className="swiper-slide" key={text(item.name)}>
                <div className="video-testimonial-slide">
                  <div className="video-testimonial-content row gap-4 gap-md-0">
                    <div className="testimonial-text col-12 col-md-6">
                      <div className="company-logo">{text(item.logo) ? <img loading="lazy" decoding="async" src={text(item.logo)} alt={text(item.platform)} /> : null}</div>
                      <p className="testimonial-quote">&quot; {text(item.quote)} &quot;</p>
                      <div className="client-stars">
                        <ul>
                          <Stars
                            rating={Number(item.rating) || 0}
                            starIcon={themeAsset("images/icons/star -icon.png")}
                            halfIcon={themeAsset("images/icons/star-red-half.svg")}
                            alt="star-icon"
                            bare
                          />
                        </ul>
                      </div>
                      <p className="client-info">
                        <strong>{text(item.name)}</strong> | {text(item.platform)}
                      </p>
                    </div>
                    <div className="video-wrapper col-12 col-md-6">
                      <div className="video-thumbnail">
                        <video className={text(item.title)} id={`video-${text(item.id)}`} poster={text(item.image) || themeAsset("images/default_white_profile.png")}>
                          {text(item.video) ? <source src={text(item.video)} type="video/mp4" /> : null}
                        </video>
                        {text(item.video) ? (
                          <button className="play-btn" type="button">
                            <img loading="lazy" decoding="async" src={playIcon} alt="Play Video" />
                          </button>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="nav-pagination-part">
            <div className="swiper-button-prev">
              <i className="fas fa-chevron-left" />
            </div>
            <div className="swiper-pagination" />
            <div className="swiper-button-next">
              <i className="fas fa-chevron-right" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewGrid({ props }: { props: Record<string, unknown> }) {
  const items = rows(props.items);
  const { containerRef, visible } = useScrollReveal(items.length);
  return (
    <section id="testimonial-grid-section" className="rsw-bg-gray">
      <div className="container">
        <div className="testimonials justify-content-center" id="testimonials-container" ref={containerRef}>
          <div className="testimonial-column w-100 mx-auto" data-column="1">
            {items.slice(0, visible).map((item) => (
              <div className="testimonial-card" key={`${text(item.name)}-${text(item.quote).slice(0, 24)}`}>
                <div>
                  <div className="client-image">
                    <img loading="lazy" decoding="async" src={text(item.image) || themeAsset("images/default_profile.png")} alt="" className="image-fluid" />
                  </div>
                </div>
                <div className="d-flex flex-column gap-3">
                  {text(item.darkLogo) ? (
                    <div className="company-logo">
                      <img loading="lazy" decoding="async" src={text(item.darkLogo)} alt="company-logo" className="image-fluid" />
                    </div>
                  ) : null}
                  <p>&quot;{text(item.quote)}&quot;</p>
                  <div className="client-detail">
                    <div className="client-ratings">
                      <Stars rating={Number(item.rating) || 0} starIcon={text(props.starIcon)} halfIcon={text(props.halfIcon)} />
                      <p>
                        {text(item.name)}
                        {text(item.platform) ? ` | ${text(item.platform)}` : ""}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div id="scroll-loader">
          <div className="loader-spinner" />
        </div>
      </div>
    </section>
  );
}

function HiringHero({ props, form }: { props: Record<string, unknown>; form: FormConfig }) {
  return (
    <section id="hero-section" className="hiring-hero-section rsw-bg-white">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-7 col-md-6 col-12">
            <div className="hero-content">
              <h1>
                <strong {...htmlProps(text(props.title))} />
              </h1>
              <p className="" {...htmlProps(text(props.description))} />
              <div className="plan-steps-grid">
                {rows(props.steps).map((step, index) => (
                  <div className="plan-steps" key={text(step.title)}>
                    <h4>
                      {String(index + 1).padStart(2, "0")}
                      {text(step.image) ? <img loading="lazy" decoding="async" src={text(step.image)} alt="icon" className="icon" /> : null}
                    </h4>
                    <p {...htmlProps(text(step.title))} />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="col-lg-5 col-md-6 col-12">
            <div className="new-v2-contact-form">
              <h4 {...htmlProps(text(props.formTitle))} />
              <QuoteForm form={form} cf7={cf7Of(props.cf7)} title="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CopyBlock({ props }: { props: Record<string, unknown> }) {
  const paragraphs = Array.isArray(props.paragraphs) ? props.paragraphs.filter((item): item is string => typeof item === "string") : [];
  return (
    <section id={text(props.sectionId) || undefined} className="rsw-bg-gray">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9 section-title-spacing text-center">
            <h2>
              <strong {...htmlProps(text(props.title))} />
            </h2>
          </div>
        </div>
        {paragraphs.map((paragraph) => (
          <p className="section-title-spacing" key={paragraph} {...htmlProps(paragraph)} />
        ))}
        {text(props.ctaText) ? (
          <a href={ctaHref(text(props.ctaUrl))} className="primary-btn mx-auto mb-3">
            {text(props.ctaText)} <i className="fas fa-arrow-right" />
          </a>
        ) : null}
      </div>
    </section>
  );
}

function ProcessCards({ props }: { props: Record<string, unknown> }) {
  return (
    <section id="hiring-process-section" className="rsw-bg-dark">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9 section-title-spacing section-header text-center">
            <h2 className="section-title-spacing">
              <strong {...htmlProps(text(props.title))} />
            </h2>
            {text(props.description) ? <p className="hiring-page-para" {...htmlProps(text(props.description))} /> : null}
          </div>
        </div>
        <div className="row g-3 mb-5">
          {rows(props.items).map((item) => (
            <div className="col-12 col-lg-6 col-xl-3" key={text(item.title)}>
              <div className="process-card active">
                {text(item.icon) ? <img loading="lazy" decoding="async" src={text(item.icon)} alt="icon" className="icon" /> : null}
                <h4 className="" {...htmlProps(text(item.title))} />
                <p {...htmlProps(text(item.description))} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitList({ props }: { props: Record<string, unknown> }) {
  const paragraphs = Array.isArray(props.paragraphs) ? props.paragraphs.filter((item): item is string => typeof item === "string") : [];
  const twoColumn = Boolean(props.twoColumn);
  return (
    <section id="hiring-benefits" className="hiring-page rsw-bg-gray">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9 section-title-spacing text-center">
            <h2>
              <strong>
                {text(props.eyebrow)} <br className="d-none d-md-block" />
                <span className="primary-text" {...htmlProps(text(props.title))} />
              </strong>
            </h2>
          </div>
        </div>
        <div className="row gap-4 gap-md-0 mb-3 text-center text-md-start">
          {paragraphs.map((paragraph) => (
            <div className="col-12 col-md-6 p-3" key={paragraph}>
              <p {...htmlProps(paragraph)} />
            </div>
          ))}
        </div>
        <div className={`row ${twoColumn ? "row-gap-4" : ""} mb-3`}>
          {rows(props.items).map((item) => (
            <div className={twoColumn ? "col-12 col-md-6" : "col-12 p-3"} key={text(item.title)}>
              <div className="benefits-content">
                <h5>
                  {text(item.icon) ? <img loading="lazy" decoding="async" src={text(item.icon)} alt="icon" className="icon" /> : null}
                  {text(item.title)}
                </h5>
                <p {...htmlProps(text(item.description))} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function IconCards({ props }: { props: Record<string, unknown> }) {
  return (
    <section id="ecommerce-designer-section" className="rsw-bg-gray">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9 section-title-spacing text-center">
            <h2 className="section-title-spacing">
              <strong {...htmlProps(text(props.title))} />
            </h2>
            {text(props.description) ? <p>{text(props.description)}</p> : null}
          </div>
        </div>
        <div className="row justify-content-center mb-3">
          {rows(props.items).map((item) => (
            <div className="col-12 col-md-6 gap-5 gap-md-0 p-3" key={text(item.title)}>
              <div className="card-content">
                {text(item.icon) ? <img loading="lazy" decoding="async" src={text(item.icon)} alt="icon" className="image-fluid" /> : null}
                <h4 {...htmlProps(text(item.title))} />
                <p>{text(item.description)}</p>
              </div>
            </div>
          ))}
        </div>
        {text(props.ctaText) ? (
          <div className="row mb-3">
            <div className="col-12">
              <a href="#new-v2-request-a-quote" className="primary-btn mx-auto">
                {text(props.ctaText)} <i className="fas fa-arrow-right" />
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function AboutHero({ props }: { props: Extract<Section, { type: "hero_about" }>["props"] }) {
  return <Hero props={{ eyebrow: props.eyebrow, title: props.title, ctaText: props.ctaText, ctaUrl: props.ctaUrl, image: props.image?.url || "" }} />;
}

function CompanyBlock({ props, form }: { props: Record<string, unknown>; form: FormConfig }) {
  switch (text(props.variant)) {
    case "hero":
      return <Hero props={props} />;
    case "services_banner":
      return <ServicesBanner props={props} />;
    case "employee_wall":
      return <EmployeeWall props={props} />;
    case "split":
      return <Split props={props} />;
    case "perk_grid":
      return <PerkGrid props={props} />;
    case "job_list":
      return <JobList props={props} form={form} />;
    case "career_join":
      return <CareerJoin props={props} form={form} />;
    case "photo_grid":
      return <PhotoGrid props={props} />;
    case "model_cards":
      return <ModelCards props={props} />;
    case "agile_split":
      return <AgileSplit props={props} />;
    case "event_board":
      return <EventBoard props={props} />;
    case "review_videos":
      return <ReviewVideos props={props} />;
    case "review_grid":
      return <ReviewGrid props={props} />;
    case "clutch_banner":
      return <ClutchBanner />;
    case "hiring_hero":
      return <HiringHero props={props} form={form} />;
    case "copy_block":
      return <CopyBlock props={props} />;
    case "process_cards":
      return <ProcessCards props={props} />;
    case "benefit_list":
      return <BenefitList props={props} />;
    case "icon_cards":
      return <IconCards props={props} />;
    default:
      return null;
  }
}

export function CompanyTheme({ sections, form }: { sections: Section[]; form: FormConfig }) {
  return (
    <>
      {sections.map((section, index) => {
        const key = `${section.type}-${index}`;
        switch (section.type) {
          case "company_block":
            return <CompanyBlock key={key} props={section.props} form={form} />;
          case "hero_about":
            return <AboutHero key={key} props={section.props} />;
          case "logo_cloud":
            return <LogoCloud key={key} props={section.props} />;
          case "feature_grid":
            return <PurposeGrid key={key} props={section.props} />;
          case "testimonials":
            return <Testimonials key={key} props={section.props} />;
          case "cta_banner":
            return <Cta key={key} props={section.props} />;
          case "faq":
            return <Faq key={key} props={section.props} />;
          case "blog_cards":
            return <Blog key={key} props={section.props} />;
          case "stats_band":
            return <WhyChoose key={key} props={section.props} />;
          case "generic":
            return <GenericSection key={key} section={section} />;
          default:
            return null;
        }
      })}
    </>
  );
}
