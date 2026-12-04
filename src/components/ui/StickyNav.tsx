"use client";

import { useEffect, useRef } from "react";

type Tab = { title: string; url?: string | null };

function scrollToSection(href: string) {
  if (!href.startsWith("#")) return;
  const target = document.querySelector(href);
  if (!(target instanceof HTMLElement)) return;
  const paddingTop = Number.parseFloat(window.getComputedStyle(target).paddingTop) || 0;
  const top = target.getBoundingClientRect().top + window.scrollY - 225 + paddingTop;
  window.scrollTo({ top, behavior: "smooth" });
  window.history.replaceState(null, "", href);
}

export function StickyNav({ tabs }: { tabs: Tab[] }) {
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>("a.nav-link"));
    if (!links.length) return;

    const sectionIds = links
      .map((a) => a.getAttribute("href") || "")
      .filter((h) => h.startsWith("#"))
      .map((h) => h.slice(1));

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    // Mark available/unavailable links
    const availableLinks: HTMLAnchorElement[] = [];
    links.forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (href.startsWith("#")) {
        const targetId = href.slice(1);
        const section = document.getElementById(targetId);
        if (section) {
          link.classList.add("nav-available");
          availableLinks.push(link);
        } else {
          link.classList.add("nav-unavailable");
        }
      } else {
        link.classList.add("nav-unavailable");
      }
    });

    if (!availableLinks.length) return;

    // Set first available tab active initially
    availableLinks[0]?.classList.add("active");

    const HEADER_H = 200;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeLink = availableLinks.find(
            (a) => a.getAttribute("href") === `#${entry.target.id}`,
          );
          if (!activeLink) return;
          availableLinks.forEach((l) => l.classList.remove("active"));
          activeLink.classList.add("active");

          // Auto-scroll nav on mobile
          if (window.innerWidth <= 768) {
            activeLink.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
          }
        });
      },
      {
        rootMargin: `-${HEADER_H}px 0px -50% 0px`,
        threshold: 0,
      },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div id="navigating-sticky-tabs" ref={navRef}>
      <div className="nav-tabs-container rsw-bg-white">
        {tabs.map((tab) => (
          <a
            key={tab.title}
            href={tab.url || "#"}
            className="nav-link"
            onClick={(e) => {
              const href = tab.url || "";
              if (href.startsWith("#")) {
                e.preventDefault();
                scrollToSection(href);
              }
            }}
          >
            {tab.title}
          </a>
        ))}
      </div>
    </div>
  );
}
