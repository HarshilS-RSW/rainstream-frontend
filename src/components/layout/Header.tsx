"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/ui/NavLink";
import { usePathname } from "next/navigation";
import { siteHref, themeAsset } from "@/lib/site";
import { htmlProps } from "@/lib/html";
import { IndustrySlider } from "@/components/layout/IndustrySlider";
import type { Chrome, MenuItem } from "@/types/content";


function menuHref(url: string | undefined) {
  if (!url) return "#";
  if (url.startsWith("#")) return url;
  return siteHref(url);
}

function slug(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function SparkleIcon({ size }: { size: number }) {
  return (
    <svg className={size === 15 ? "particle" : "sparkle"} width={size === 15 ? undefined : 24} height={size === 15 ? undefined : 24} viewBox={size === 15 ? "0 0 15 15" : "0 0 24 24"} fill="none" xmlns="http://www.w3.org/2000/svg">
      {size === 15 ? (
        <path d="M6.937 3.846L7.75 1L8.563 3.846C8.77313 4.58114 9.1671 5.25062 9.70774 5.79126C10.2484 6.3319 10.9179 6.72587 11.653 6.936L14.5 7.75L11.654 8.563C10.9189 8.77313 10.2494 9.1671 9.70874 9.70774C9.1681 10.2484 8.77413 10.9179 8.564 11.653L7.75 14.5L6.937 11.654C6.72687 10.9189 6.3329 10.2494 5.79226 9.70874C5.25162 9.1681 4.58214 8.77413 3.847 8.564L1 7.75L3.846 6.937C4.58114 6.72687 5.25062 6.3329 5.79126 5.79226C6.3319 5.25162 6.72587 4.58214 6.936 3.847L6.936 3.846Z" fill="black" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <>
          <path d="M14.187 8.096L15 5.25L15.813 8.096C16.0231 8.83114 16.4171 9.50062 16.9577 10.0413C17.4984 10.5819 18.1679 10.9759 18.903 11.186L21.75 12L18.904 12.813C18.1689 13.0231 17.4994 13.4171 16.9587 13.9577C16.4181 14.4984 16.0241 15.1679 15.814 15.903L15 18.75L14.187 15.904C13.9769 15.1689 13.5829 14.4994 13.0423 13.9587C12.5016 13.4181 11.8321 13.0241 11.097 12.814L8.25 12L11.096 11.187C11.8311 10.9769 12.5006 10.5829 13.0413 10.0423C13.5819 9.50162 13.9759 8.83214 14.186 8.097L14.187 8.096Z" fill="black" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 14.25L5.741 15.285C5.59267 15.8785 5.28579 16.4206 4.85319 16.8532C4.42059 17.2858 3.87853 17.5927 3.285 17.741L2.25 18L3.285 18.259C3.87853 18.4073 4.42059 18.7142 4.85319 19.1468C5.28579 19.5794 5.59267 20.1215 5.741 20.715L6 21.75L6.259 20.715C6.40725 20.1216 6.71398 19.5796 7.14639 19.147C7.5788 18.7144 8.12065 18.4075 8.714 18.259L9.75 18L8.714 17.741C8.12065 17.5925 7.5788 17.2856 7.14639 16.853C6.71398 16.4204 6.40725 15.8784 6.259 15.285L6 14.25Z" fill="black" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.5 4L6.303 4.5915C6.24777 4.75718 6.15472 4.90774 6.03123 5.03123C5.90774 5.15472 5.75718 5.24777 5.5915 5.303L5 5.5L5.5915 5.697C5.75718 5.75223 5.90774 5.84528 6.03123 5.96877C6.15472 6.09226 6.24777 6.24282 6.303 6.4085L6.5 7L6.697 6.4085C6.75223 6.24282 6.84528 6.09226 6.96877 5.96877C7.09226 5.84528 7.24282 5.75223 7.4085 5.697L8 5.5L7.4085 5.303C7.24282 5.24777 7.09226 5.15472 6.96877 5.03123C6.84528 4.90774 6.75223 4.75718 6.697 4.5915L6.5 4Z" fill="black" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}

function SparkleButton({ label }: { label: string }) {
  return (
    <button type="button" className="sparkle-button">
      <span className="spark" />
      <span className="backdrop" />
      <SparkleIcon size={24} />
      <span className="text">{label}</span>
    </button>
  );
}

function randomBetween(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function randomOrigin() {
  return `${(Math.random() > 0.5 ? -1 : 1) * randomBetween(300, 800)}%`;
}

function SparkleLink({ href, label, current = false }: { href: string; label: string; current?: boolean }) {
  const penRef = useRef<HTMLSpanElement>(null);

  // Random particle motion is set after mount so server and client HTML match.
  useEffect(() => {
    penRef.current?.querySelectorAll<SVGElement>(".particle").forEach((particle) => {
      particle.style.setProperty("--x", String(randomBetween(20, 80)));
      particle.style.setProperty("--y", String(randomBetween(20, 80)));
      particle.style.setProperty("--duration", `${randomBetween(6, 20)}s`);
      particle.style.setProperty("--delay", `${randomBetween(1, 10)}s`);
      particle.style.setProperty("--alpha", String(randomBetween(40, 90) / 100));
      particle.style.setProperty("--origin-x", randomOrigin());
      particle.style.setProperty("--origin-y", randomOrigin());
      particle.style.setProperty("--size", String(randomBetween(40, 90) / 100));
    });
  }, []);

  return (
    <div className="discover-ai-wrapper option-sparkle">
      <Link href={href} className={`sparkle-button-link nav-link dropdown-toggle${current ? " active" : ""}`}>
        <SparkleButton label={label} />
        <span aria-hidden="true" className="particle-pen" ref={penRef}>
          {Array.from({ length: 20 }, (_, index) => (
            <SparkleIcon key={index} size={15} />
          ))}
        </span>
      </Link>
    </div>
  );
}

function FeatureCard({ item, lifeAt = false }: { item: MenuItem; lifeAt?: boolean }) {
  if (!item.image?.url && !item.description) return null;
  return (
    <div className={lifeAt ? "feature-card2 align-items-center flex-row" : "feature-card"}>
      {item.image?.url ? <img src={item.image.url} alt={item.megaTitle || item.label} loading="lazy" /> : null}
      <div className="feature-card-body">
        <h6 className="feature-title">{item.megaTitle || item.label}</h6>
        {item.description ? <p className="feature-desc">{item.description}</p> : null}
        <Link href={lifeAt ? "/life-at-rainstream" : menuHref(item.url)} className="visit-btn">
          {lifeAt ? "Life at Rainstream" : "View More"}
        </Link>
      </div>
    </div>
  );
}

function MenuFooter({ item }: { item: MenuItem }) {
  if (!item.footer?.title) return null;
  return (
    <div className="mega-menu-footer">
      <div className="mega-footer-left">
        <h6 {...htmlProps(item.footer.title)} />
        {item.footer.description ? <p>{item.footer.description}</p> : null}
      </div>
      {item.footer.buttonText ? (
        <div className="mega-footer-right">
          <a href={menuHref(item.footer.buttonUrl)} className="primary-btn">
            {item.footer.buttonText}
          </a>
        </div>
      ) : null}
    </div>
  );
}

function RightPanel({ item }: { item: MenuItem }) {
  const key = slug(item.label);
  if (key === "company") return <FeatureCard item={item} lifeAt />;
  if (key === "case-studies" && item.image?.url) {
    return <img src={item.image.url} alt={item.megaTitle || item.label} loading="lazy" className="w-100 h-100 object-fit-cover rounded-2 case-study-mega-menu-image" />;
  }
  if (key === "industries") {
    const slides = item.children.flatMap((child) =>
      child.feature?.title ? [{ title: child.feature.title, image: child.feature.image, excerpt: child.feature.excerpt, href: menuHref(child.feature.url) }] : [],
    );
    return <IndustrySlider slides={slides} />;
  }
  if (key === "ai") {
    return (
      <div className="feature-card3 align-items-center flex-row bg-dark h-100 object-fit-cover rounded-2 overflow-hidden">
        <img src={themeAsset("images/ai.webp")} alt="" width={1283} height={700} loading="lazy" className="w-100 h-100 object-fit-cover rounded-2" />
      </div>
    );
  }
  return <FeatureCard item={item} />;
}

/** Same rule as header.php: the item, one of its links, or a deep link points at the current page. */
function isMenuActive(item: MenuItem, pathname: string) {
  const matches = (url?: string) => Boolean(url) && url !== "#" && siteHref(url) === pathname;
  return matches(item.url) || (item.children ?? []).some((child) => matches(child.url) || (child.children ?? []).some((deep) => matches(deep.url)));
}

function DesktopMenu({ item, tab, current, onTab }: { item: MenuItem; tab?: number; current: boolean; onTab: (index: number) => void }) {
  const activeClass = current ? " active" : "";
  const children = item.children ?? [];
  const isAi = item.label.trim().toUpperCase() === "AI";
  const hasChildren = (child: { children?: unknown[] }) => (child.children ?? []).length > 0;
  const hasDeep = children.some(hasChildren);
  // header-footer.js only switches panels for items with a deep dropdown; hovering others keeps the open panel.
  const active = tab ?? children.findIndex(hasChildren);
  if (!children.length) {
    return (
      <li className={`nav-item d-custom-block${isAi ? " discover-ai-menu" : ""}`}>
        {isAi ? (
          <SparkleLink href={siteHref(item.url)} label={item.label} current={current} />
        ) : (
          <Link className={`nav-link${activeClass}`} href={siteHref(item.url)}>
            {item.label}
          </Link>
        )}
      </li>
    );
  }

  return (
    <li className={`nav-item dropdown mega-menu-wrapper d-custom-block ${slug(item.label)}-menu${isAi ? " discover-ai-menu" : ""}`}>
      {isAi ? (
        <SparkleLink href={siteHref(item.url)} label={item.label} current={current} />
      ) : (
        <Link className={`nav-link dropdown-toggle${activeClass}`} href={siteHref(item.url)}>
          {item.label} <i className="fa-solid fa-angle-down dropdown-toggle" />
        </Link>
      )}
      <div className="dropdown-menu">
        <div className="mega-menu-container">
          <div className="row">
            {hasDeep ? (
              <>
                <div className="col-xl-3 col-lg-3">
                  <ul className="mega-nav">
                    {children.map((child, index) => (
                      <li
                        key={`${child.label}-${index}`}
                        className={`mega-nav-item${hasChildren(child) ? "" : " no-deep-dropdown"}${index === active ? " active" : ""}`}
                        data-tab={hasChildren(child) ? `${slug(item.label)}-${index}` : undefined}
                        onMouseEnter={hasChildren(child) ? () => onTab(index) : undefined}
                      >
                        <Link href={menuHref(child.url)} className="mega-nav-link-item">
                          {child.icon ? <i className={`mega-nav-icon icon ${child.icon}`} /> : null}
                          <div className="mega-nav-item-title">
                            <p>{child.label}</p>
                          </div>
                          <i className="fa-solid fa-up-right-from-square ms-auto" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-xl-6 col-lg-6">
                  {children.map((child, index) => (
                    <div key={`${child.label}-${index}`} className={`content-section${index === active ? " active" : ""}`} data-content={`${slug(item.label)}-${index}`}>
                      <div className="service-grid">
                        {(child.children ?? []).map((link) => (
                          <div key={link.label} className="service-item">
                            <Link href={menuHref(link.url)} className="service-link">
                              <div className="service-content">
                                <h6>{link.label}</h6>
                              </div>
                            </Link>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="col-xl-3 col-lg-3">
                  {children.map((child, index) =>
                    child.feature ? (
                      <div key={`${child.label}-feature`} className={`feature-card feature-tab-card${index === active ? " active" : ""}`} data-feature={`${slug(item.label)}-${index}`}>
                        {child.feature.image ? <img src={child.feature.image} alt={child.feature.title} loading="lazy" /> : null}
                        <div className="feature-card-body">
                          <h6 className="feature-title" {...htmlProps(child.feature.title)} />
                          {child.feature.excerpt ? <p className="feature-desc">{child.feature.excerpt}</p> : null}
                          <Link href={menuHref(child.feature.url)} className="visit-btn">
                            View More
                          </Link>
                        </div>
                      </div>
                    ) : null,
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="col-xl-6 col-lg-6">
                  <div className="service-grid">
                    {children.map((child, index) => (
                      <div key={`${child.label}-${index}`} className="service-item">
                        <Link href={menuHref(child.url)} className="service-link">
                          {child.icon ? <i className={`mega-nav-icon icon ${child.icon}`} /> : null}
                          <div className="service-content">
                            <h6>{child.label}</h6>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="col-xl-6 col-lg-6">
                  <RightPanel item={item} />
                </div>
              </>
            )}
          </div>
          <MenuFooter item={item} />
        </div>
      </div>
    </li>
  );
}

function MobileMenu({
  item,
  current,
  category,
  submenu,
  onCategory,
  onSubmenu,
}: {
  item: MenuItem;
  current: boolean;
  category: string | null;
  submenu: string | null;
  onCategory: (value: string) => void;
  onSubmenu: (value: string) => void;
}) {
  const key = slug(item.label);
  const open = category === key;
  const children = item.children ?? [];
  if (!children.length) {
    return (
      <li className="nav-item d-custom-none">
        <Link className={`nav-link${current ? " active" : ""}`} href={siteHref(item.url)}>
          {item.label}
        </Link>
      </li>
    );
  }

  return (
    <li className="nav-item d-custom-none">
      <div className={`nav-link mobile-dropdown-toggle${open || current ? " active" : ""}`} onClick={() => onCategory(key)}>
        <span>{item.label}</span>
        <i className="fa-solid fa-chevron-down arrow" />
      </div>
      {children.map((child, index) => {
        const subKey = `${key}-${index}`;
        const subOpen = submenu === subKey;
        return (
          <div key={child.label} className={`mobile-dropdown-item${open ? " open" : ""}`}>
            {child.children.length ? (
              <>
                <div className={`nav-link mobile-dropdown-toggle${subOpen ? " active" : ""}`} onClick={() => onSubmenu(subKey)}>
                  {child.icon ? <i className={`mobile-svc-icon ${child.icon}`} /> : null}
                  <span>{child.label}</span>
                  <i className="fa-solid fa-chevron-down arrow" />
                </div>
                <div className={`mobile-sub-items${subOpen ? " open" : ""}`}>
                  <Link href={siteHref(child.url)} className="mobile-sub-item main-sub-link">
                    {child.label}
                    <i className="fa-solid fa-arrow-up-right-from-square title-link-icon" />
                  </Link>
                  {child.children.map((link) => (
                    <Link key={link.label} href={siteHref(link.url)} className="mobile-sub-item">
                      {link.label}
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <Link href={siteHref(child.url)} className="nav-link">
                {child.icon ? <i className={`mobile-svc-icon ${child.icon}`} /> : null}
                {child.label}
              </Link>
            )}
          </div>
        );
      })}
    </li>
  );
}

export function Header({ chrome, logoOnly }: { chrome: Chrome; logoOnly: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hoverLocked, setHoverLocked] = useState(false);
  const [tabs, setTabs] = useState<Record<string, number>>({});
  const [category, setCategory] = useState<string | null>(null);
  const [submenu, setSubmenu] = useState<string | null>(null);

  function closeMenus() {
    setOpen(false);
    setCategory(null);
    setSubmenu(null);
    setHoverLocked(true);
    document.body.classList.remove("mobile-menu-open");
  }

  function toggleMenu() {
    const next = !open;
    setOpen(next);
    document.body.classList.toggle("mobile-menu-open", next);
  }

  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
    setCategory(null);
    setSubmenu(null);
  }

  useEffect(() => {
    document.body.classList.remove("mobile-menu-open");
  }, [pathname]);

  function onHeaderClick(event: React.MouseEvent<HTMLElement>) {
    const target = event.target as HTMLElement;
    if (target.closest(".navbar-toggler, .mobile-dropdown-toggle")) return;
    const link = target.closest("a[href]");
    if (!link) return;
    closeMenus();
  }

  return (
    <header
      id="rainstream-new-header"
      className={`header-v2${hoverLocked ? " menu-hover-disabled" : ""}`}
      onClick={onHeaderClick}
      onMouseLeave={() => setHoverLocked(false)}
    >
      <nav className="navbar navbar-expand-custom navbar-dark header-inner-part">
        <div className="container">
          <div className="logo">
            <Link href="/">
              {chrome.logo?.url ? (
                <img src={chrome.logo.url} alt="Logo" height={53} width={175} className="img-fluid" />
              ) : (
                <span>rainstream</span>
              )}
            </Link>
          </div>
          {logoOnly ? null : (
            <>
              <button
                className="navbar-toggler"
                type="button"
                aria-controls="mainNav"
                aria-expanded={open}
                aria-label="Toggle navigation"
                onClick={toggleMenu}
              >
                <i className={`fa-solid ${open ? "fa-xmark" : "fa-bars-staggered"}`} />
              </button>
              <div className={`collapse navbar-collapse${open ? " show" : ""}`} id="mainNav">
                <ul className="navbar-nav">
                  {chrome.menu.map((item) => (
                    <DesktopMenu
                      key={`desk-${item.label}`}
                      item={item}
                      tab={tabs[item.label]}
                      current={isMenuActive(item, pathname)}
                      onTab={(index) => setTabs((current) => ({ ...current, [item.label]: index }))}
                    />
                  ))}
                  {chrome.menu.map((item) => (
                    <MobileMenu
                      key={`mob-${item.label}`}
                      item={item}
                      current={isMenuActive(item, pathname)}
                      category={category}
                      submenu={submenu}
                      onCategory={(value) => setCategory((current) => (current === value ? null : value))}
                      onSubmenu={(value) => setSubmenu((current) => (current === value ? null : value))}
                    />
                  ))}
                </ul>
                <div className="responsive-header-contact-btns">
                  {chrome.primaryButton.text ? (
                    <a href={chrome.primaryButton.url || "#"} className="book-call-btn-outer" target="_blank" rel="noreferrer">
                      <button className="book-now-btn" type="button">
                        Book a call
                      </button>
                    </a>
                  ) : null}
                  {chrome.secondaryButton.text ? (
                    <Link href={siteHref(chrome.secondaryButton.url)} className="nav-link primary-btn contact-btn">
                      {chrome.secondaryButton.text}
                    </Link>
                  ) : null}
                </div>
              </div>
              <div className="header-contact-btns">
                {chrome.primaryButton.text ? (
                  <a href={chrome.primaryButton.url || "#"} className="book-call-btn-outer" target="_blank" rel="noreferrer">
                    <button className="book-now-btn" type="button">
                      Book a call
                    </button>
                  </a>
                ) : null}
                {chrome.secondaryButton.text ? (
                  <Link href={siteHref(chrome.secondaryButton.url)} className="nav-link primary-btn contact-btn">
                    {chrome.secondaryButton.text}
                  </Link>
                ) : null}
              </div>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
