"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "@/components/ui/NavLink";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { visitorOffice } from "@/lib/geo-office";
import { whenNearViewport } from "@/lib/when-near-viewport";
import { siteHref } from "@/lib/site";
import type { Chrome } from "@/types/content";

function slug(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

type Phone = { label: string; text: string; href: string };

/**
 * CMS phone fields are hand-written HTML (stray tags, pipes, empty <p>). Parse tel
 * links + labels so Sales / HR can stack cleanly instead of wrapping mid-number.
 */
function parsePhones(html: string): { phones: Phone[]; fallback: string } {
  const phones: Phone[] = [];
  const marked = html.replace(/<\/?(?!a\b)[a-z][^>]*>/gi, "\u0000");
  const anchor = /<a\b[^>]*href=["']tel:([^"']+)["'][^>]*>([^<]*)(?:<\/a>)?/gi;
  const clean = (value: string) =>
    value.replace(/\u0000/g, " ").replace(/&nbsp;/gi, " ").replace(/\|/g, " ").replace(/\s+/g, " ").trim();
  let cursor = 0;
  for (const match of marked.matchAll(anchor)) {
    const before = clean(marked.slice(cursor, match.index).replace(/<[^>]*>/g, " "));
    cursor = (match.index ?? 0) + match[0].length;
    const text = clean(match[2]);
    if (!text) continue;
    phones.push({ label: before.replace(/:$/, ""), text, href: `tel:${match[1].replace(/[^\d+]/g, "")}` });
  }
  return { phones, fallback: phones.length ? "" : clean(marked.replace(/<[^>]*>/g, " ")) };
}

export function Footer({ chrome, showQuote }: { chrome: Chrome; showQuote: boolean }) {
  const footerRef = useRef<HTMLElement>(null);
  const [geoOffice, setGeoOffice] = useState<string | null>(null);
  const [selected, setActive] = useState<string | null>(null);
  /** Mobile menu columns start collapsed; desktop CSS keeps every panel open. */
  const [openCols, setOpenCols] = useState<Record<string, boolean>>({});
  const year = new Date().getFullYear();
  const badges = chrome.footerBadges ?? [];

  function toggleCol(title: string) {
    if (typeof window !== "undefined" && !window.matchMedia("(max-width: 767.98px)").matches) return;
    setOpenCols((current) => ({ ...current, [title]: !current[title] }));
  }

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    let cancelled = false;
    const cancelLookup = whenNearViewport(
      footer,
      () => {
        visitorOffice().then((office) => {
          if (!cancelled) setGeoOffice(office);
        });
      },
      "1000px",
    );
    return () => {
      cancelled = true;
      cancelLookup();
    };
  }, []);

  const offices = useMemo(() => {
    const target = chrome.offices.find((item) => item.country.toLowerCase() === geoOffice);
    return target ? [target, ...chrome.offices.filter((item) => item !== target)] : chrome.offices;
  }, [chrome.offices, geoOffice]);
  const activeCountry = selected ?? offices[0]?.country;

  return (
    <>
      {showQuote ? (
        <section id="new-v2-request-a-quote" className="rsw-bg-white">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 left-part">
                <h2 className="mb-2 text-center text-lg-start">
                  Request A <span className="primary-text">Free Quote</span>
                </h2>
                <p className="text-center text-lg-start">{chrome.quote.description}</p>
                <div className="connect-with-us-section">
                  <h3 className="text-center text-lg-start">
                    Connect <span className="primary-text">With Us</span>
                  </h3>
                  <div className="contact-box">
                    <div className="contact-icon">
                      <i className="fa-solid fa-envelope" />
                    </div>
                    <div className="contact-info">
                      <h4>Sales & Marketing</h4>
                      <a href="mailto:info@rainstreamweb.com" className="text-white text-decoration-underline">
                        info@rainstreamweb.com
                      </a>
                    </div>
                  </div>
                  <div className="contact-box">
                    <div className="contact-icon">
                      <i className="fa-solid fa-phone" />
                    </div>
                    <div className="contact-info">
                      <h4>Give us a Call</h4>
                      <p>
                        Sales{" "}
                        <a href="tel:+917984561299" className="text-white text-decoration-underline">
                          +91 7984561299
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 mt-4 mt-lg-0">
                <div className="new-v2-contact-form rsw-cf7-height-reserve">
                  <QuoteForm form={chrome.form} title="Contact Us" />
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}
      <footer id="footer-section" ref={footerRef}>
        <div className="container">
          <div className="row pb-5">
            <div className="col-lg-5 col-xl-4 footerCinfo">
              <div className="footer-logo">
                {chrome.footerLogo?.url ? (
                  <img src={chrome.footerLogo.url} className="img-fluid" alt="footer logo" width={270} height={63} loading="lazy" />
                ) : null}
              </div>
              {offices.length ? (
                <>
                  <ul className="nav nav-tabs footer-address-tab" id="myTab" role="tablist">
                    {offices.map((item) => (
                      <li key={item.country} className="nav-item" role="presentation" data-country={item.country.toLowerCase()}>
                        <button
                          className={`nav-link text-uppercase${item.country === activeCountry ? " active" : ""}`}
                          id={`${slug(item.country)}-tab`}
                          type="button"
                          role="tab"
                          aria-controls={slug(item.country)}
                          aria-selected={item.country === activeCountry}
                          onClick={() => setActive(item.country)}
                        >
                          {item.country}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="tab-content" id="myTabContent">
                    {offices.map((item) => {
                      const { phones, fallback } = parsePhones(item.phone ?? "");
                      return (
                        <div
                          key={item.country}
                          className={`tab-pane fade${item.country === activeCountry ? " show active" : ""}`}
                          id={slug(item.country)}
                          role="tabpanel"
                          aria-labelledby={`${slug(item.country)}-tab`}
                          data-country-pane={item.country.toLowerCase()}
                        >
                          <div className="Address-area">
                            <p className="Address">
                              <i className="fa-solid fa-location-dot icon-footer" style={{ marginTop: 4, fontSize: 20 }} />
                              <span>{item.address}</span>
                            </p>
                            <ul className="contact-part">
                              {phones.length || fallback ? (
                                <li className="rsw-footer-phones">
                                  <i className="fa-solid fa-phone icon-footer" aria-hidden="true" />
                                  {phones.length ? (
                                    <ul className="rsw-footer-phones__list">
                                      {phones.map((phone) => (
                                        <li key={phone.href}>
                                          {phone.label ? <span className="rsw-footer-phones__label">{phone.label}:</span> : null}{" "}
                                          <a href={phone.href}>{phone.text}</a>
                                        </li>
                                      ))}
                                    </ul>
                                  ) : (
                                    <span>{fallback}</span>
                                  )}
                                </li>
                              ) : null}
                              <li>
                                <a href={`mailto:${item.email}`}>
                                  <i className="fa-solid fa-envelope icon-footer" />
                                  {item.email}
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="social_media_icon text-center text-lg-start">
                    {chrome.socials?.length ? (
                      <ul>
                        {chrome.socials.map((social) => (
                          <li key={social.url}>
                            <a href={social.url || "#"} target="_blank" rel="noreferrer" aria-label="Read more">
                              <i className={social.icon} />
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </>
              ) : null}
            </div>
            <div className="col-lg-7 col-xl-8 text-center">
              <div className="row justify-content-center">
                {chrome.footerMenu.map((column, index) => {
                  const last = index === chrome.footerMenu.length - 1;
                  const isOpen = !!openCols[column.title];
                  const colId = `footer-menu-${slug(column.title) || index}`;
                  const colClass = !badges.length
                    ? "col-sm-6 col-md-4"
                    : last
                      ? "col-sm-12 col-md-4 col-lg-4 footer-menu-col--reviews"
                      : "col-sm-6 col-md-4 col-lg-4";
                  return (
                    <div
                      key={column.title}
                      className={`${colClass} text-lg-start footer-menu-col${isOpen ? " is-open" : ""}`}
                    >
                      <div className="use-links-heading text-uppercase mb-4 text-start">
                        <button
                          type="button"
                          className="footer-menu-toggle"
                          aria-expanded={isOpen}
                          aria-controls={colId}
                          onClick={() => toggleCol(column.title)}
                        >
                          <span>{column.title}</span>
                          <span className="footer-menu-icon" aria-hidden="true" />
                        </button>
                      </div>
                      <div className="footer-menu-panel" id={colId}>
                        <div className="footer-menu-clip">
                          <ul className="use-links mb-4 mb-sm-0">
                            {column.links.length ? (
                              column.links.map((link) => (
                                <li key={link.label}>
                                  <i className="fa fa-arrow-right" />
                                  <Link href={siteHref(link.url)}>{link.label}</Link>
                                </li>
                              ))
                            ) : (
                              <li>
                                <a href="#">No Submenu Available</a>
                              </li>
                            )}
                          </ul>
                        </div>
                      </div>
                      {last && badges.length ? (
                        <div className="footer-platforms text-start">
                          <div className="footer-platforms__heading text-uppercase text-start">Reviews</div>
                          <ul className="footer-platforms__list">
                            {badges.map((badge) => (
                              <li key={badge.url}>
                                {badge.link ? (
                                  <a className="footer-platforms__item" href={badge.link} target="_blank" rel="noopener noreferrer">
                                    <img src={badge.url} alt={badge.alt} loading="lazy" decoding="async" />
                                  </a>
                                ) : (
                                  <span className="footer-platforms__item">
                                    <img src={badge.url} alt={badge.alt} loading="lazy" decoding="async" />
                                  </span>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="row footer-bottom align-items-center">
            <div className="col-lg-12 text-center">
              <p className="copy_right_mesage">
                © {year} {chrome.copyright || "Rainstream Technologies - All Rights Reserved."}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
