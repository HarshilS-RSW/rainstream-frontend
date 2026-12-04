"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Chatbot } from "@/components/layout/Chatbot";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { Header } from "@/components/layout/Header";
import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { usePendingSkeleton } from "@/lib/navigation/usePendingSkeleton";
import { useImageFallback } from "@/lib/images/useImageFallback";
import { loadStylesheet } from "@/lib/forms/load-asset";
import { themeAsset } from "@/lib/site";
import { ServiceModal } from "@/components/layout/ServiceModal";
import { ThemeBehaviors } from "@/components/layout/ThemeBehaviors";
import type { Chrome } from "@/types/content";

export function SiteChrome({ chrome, serviceModal, children }: { chrome: Chrome; serviceModal?: ReactNode; children: ReactNode }) {
  const pathname = usePathname();
  const skeleton = usePendingSkeleton();
  useImageFallback();
  const logoOnly = pathname === "/contact-us";
  const hideQuote =
    logoOnly ||
    pathname === "/careers" ||
    pathname === "/thank-you" ||
    pathname === "/privacy-policy" ||
    pathname === "/refund-and-cancellations" ||
    pathname === "/terms-and-conditions";

  useEffect(() => loadStylesheet(themeAsset("css/font-awesome-fonts.css")), []);

  useEffect(() => {
    if (window.location.hash) return;
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  }, [pathname]);

  return (
    <>
      <Header chrome={chrome} logoOnly={logoOnly} />
      <main className={skeleton ? "rsw-navigating" : undefined}>
        {skeleton ? <PageSkeleton kind={skeleton} /> : null}
        {children}
      </main>
      <ThemeBehaviors />
      <Footer chrome={chrome} showQuote={!hideQuote} />
      <div className="rsw-floating-actions" id="rswFloatingActions">
        <ScrollToTop />
        {chrome.chatbot ? <Chatbot config={chrome.chatbot} /> : null}
      </div>
      {serviceModal ? <ServiceModal>{serviceModal}</ServiceModal> : null}
    </>
  );
}
