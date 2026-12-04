"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { blogFallbackImage, portfolioFallbackImage } from "@/lib/site";

/** Blog and portfolio pictures (cards, sliders, detail heroes); icons and logos are left alone. */
const blogImageSelector = [".blog-detail-hero-image img", ".featured-post-card-image img", ".blog-image img", ".post-image > img"].join(",");
const portfolioImageSelector = [".portfolio-image img:not(.portfolio-image-hover)", ".portfolio-details-hero-section .banner-image img"].join(",");
const postImageSelector = `${blogImageSelector},${portfolioImageSelector}`;

function isPostImage(target: EventTarget | null): target is HTMLImageElement {
  return target instanceof HTMLImageElement && target.matches(postImageSelector);
}

function showFallback(image: HTMLImageElement) {
  // Marked once, so a failing fallback cannot loop.
  if (image.dataset.rswFallback) return;
  image.dataset.rswFallback = "1";
  image.removeAttribute("srcset");
  image.removeAttribute("sizes");
  image.src = image.matches(portfolioImageSelector) ? portfolioFallbackImage : blogFallbackImage;
}

/** Swaps missing or broken blog/portfolio images for the theme's default post image. */
export function useImageFallback() {
  const pathname = usePathname();

  useEffect(() => {
    const onError = (event: Event) => {
      if (isPostImage(event.target)) showFallback(event.target);
    };
    // Image errors do not bubble, so they are caught on the way down.
    document.addEventListener("error", onError, true);
    return () => document.removeEventListener("error", onError, true);
  }, []);

  useEffect(() => {
    // Images that failed before hydration, and WordPress markup with an empty src (post without a featured image).
    document.querySelectorAll<HTMLImageElement>(postImageSelector).forEach((image) => {
      if (!image.getAttribute("src")) showFallback(image);
      // decode() also tells a broken file apart from an SVG without an intrinsic size.
      else if (image.complete && image.naturalWidth === 0) image.decode().catch(() => showFallback(image));
    });
  }, [pathname]);
}
