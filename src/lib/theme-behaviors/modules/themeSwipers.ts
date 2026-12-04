import { mountSwiper } from "@/lib/theme-behaviors/assets";
import { blogSwiper, caseStudySwiper, clientTestimonialSwiper } from "@/lib/theme-behaviors/swiper-options";

/** Sliders in template markup (ThemeHtml), started like script.js rswInitPageSwipers / bootTestimonialSwiper. */
const SLIDERS: Array<[selector: string, options: object]> = [
  [".case-study-swiper", caseStudySwiper],
  [".blog-swiper", blogSwiper],
  ["#testimonialSwiper", clientTestimonialSwiper],
];

export function themeSwipers() {
  const roots = document.querySelectorAll("[data-theme-html]");
  if (!roots.length) return;
  const cleanups: Array<() => void> = [];
  roots.forEach((root) => {
    for (const [selector, options] of SLIDERS) {
      const element = root.querySelector(selector);
      if (element) cleanups.push(mountSwiper(element, options));
    }
  });
  return () => cleanups.forEach((cleanup) => cleanup());
}
