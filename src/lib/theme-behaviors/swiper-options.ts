/** Swiper options copied from the theme's assets/js/new-v2/script.js, keyed by the slider they belong to. */

export const caseStudySwiper = {
  loop: false,
  spaceBetween: 30,
  slidesPerView: 3,
  autoplay: { delay: 3000, disableOnInteraction: false },
  breakpoints: { 300: { slidesPerView: 1 }, 576: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } },
  navigation: { nextEl: ".case-study-swiper .swiper-button-next", prevEl: ".case-study-swiper .swiper-button-prev" },
};

export const blogSwiper = {
  loop: true,
  spaceBetween: 24,
  slidesPerView: 1,
  slidesPerGroup: 1,
  autoplay: { delay: 4000, disableOnInteraction: false },
  breakpoints: {
    300: { slidesPerView: 1, spaceBetween: 16 },
    577: { slidesPerView: 2, spaceBetween: 20 },
    1200: { slidesPerView: 3, spaceBetween: 24 },
  },
  navigation: { nextEl: ".blog-swiper .swiper-button-next", prevEl: ".blog-swiper .swiper-button-prev" },
  pagination: { el: ".blog-swiper .swiper-pagination", clickable: true },
};

/** `.blog-swiper2` in the Industries mega menu (assets/js/new-v2/header-footer.js). */
export function headerBlogSwiper(slideCount: number) {
  return {
    loop: slideCount > 1,
    slidesPerView: 1,
    spaceBetween: 8,
    speed: 600,
    autoplay: { delay: 2000, disableOnInteraction: false, pauseOnMouseEnter: true },
    observer: true,
    observeParents: true,
  };
}

export const clientTestimonialSwiper = {
  slidesPerView: 1,
  spaceBetween: 25,
  loop: true,
  grabCursor: true,
  speed: 500,
  pagination: { el: "#testimonialsPagination", clickable: true },
  navigation: { nextEl: "#customNextBtn", prevEl: "#customPrevBtn" },
  breakpoints: {
    0: { slidesPerView: 1, spaceBetween: 20 },
    576: { slidesPerView: 1, spaceBetween: 25 },
    768: { slidesPerView: 2, spaceBetween: 25 },
  },
  observer: true,
  observeParents: true,
};

/** `.swiper-testimonial`; the contact page cross-fades so the full-width card never slides past the clipped edge. */
export function reviewSwiper(slideCount: number, contactPage: boolean) {
  return {
    slidesPerView: contactPage ? 1 : "auto",
    centeredSlides: !contactPage,
    spaceBetween: contactPage ? 0 : 30,
    loop: false,
    effect: contactPage ? "fade" : "slide",
    fadeEffect: { crossFade: true },
    autoplay: { delay: 5000, disableOnInteraction: false },
    enabled: slideCount > 1,
    pagination: { el: ".swiper-pagination", clickable: true },
    navigation: { nextEl: ".swiper-testimonial .swiper-button-next", prevEl: ".swiper-testimonial .swiper-button-prev" },
    breakpoints: contactPage ? {} : { 0: { spaceBetween: 10 }, 768: { spaceBetween: 20 }, 1200: { spaceBetween: 30 } },
  };
}

export const videoTestimonialSwiper = {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  autoplay: { delay: 5000, disableOnInteraction: false },
  pagination: { el: ".video-testimonial-swiper .swiper-pagination", clickable: true },
  navigation: { nextEl: ".video-testimonial-swiper .swiper-button-next", prevEl: ".video-testimonial-swiper .swiper-button-prev" },
};

/**
 * work-done-with-ai (#work-done-with-ai): on phones show a centered card with half of
 * the previous/next slides peeking so swipe is obvious. Tablet+ keep the multi-card strip.
 */
export const aiWorkSwiper = {
  loop: true,
  spaceBetween: 20,
  autoplay: { delay: 4000, disableOnInteraction: false },
  grabCursor: true,
  breakpoints: {
    /* Phone: center card + ~half of left/right neighbors (swipe cue). */
    0: { slidesPerView: 2, spaceBetween: 12, centeredSlides: true },
    480: { slidesPerView: 2.1, spaceBetween: 14, centeredSlides: true },
    575: { slidesPerView: 3, spaceBetween: 16, centeredSlides: false },
    768: { slidesPerView: 4, spaceBetween: 20, centeredSlides: false },
    1200: { slidesPerView: 6, spaceBetween: 20, centeredSlides: false },
  },
  navigation: { nextEl: ".ai-work-swiper .swiper-button-next", prevEl: ".ai-work-swiper .swiper-button-prev" },
  pagination: { el: ".ai-work-swiper .swiper-pagination", clickable: true },
};

export const aiVoiceCaseSwiper = {
  loop: false,
  slidesPerView: 1,
  spaceBetween: 24,
  navigation: { nextEl: ".ai-voice-case-next", prevEl: ".ai-voice-case-prev" },
};

/**
 * AI service hero interaction cards on phones/tablets: center slide full, neighbors
 * half-visible (slidesPerView 2 + centered) so scroll is obvious. Desktop keeps the grid.
 */
export const interactionCardsSwiper = {
  /* 3 CMS cards: avoid loop (needs 2× slidesPerView). Rewind still feels continuous. */
  loop: false,
  rewind: true,
  centeredSlides: true,
  slidesPerView: 2,
  spaceBetween: 12,
  grabCursor: true,
  speed: 450,
  observer: true,
  observeParents: true,
  breakpoints: {
    /* ~center + half of each neighbor */
    0: { slidesPerView: 1.45, spaceBetween: 12, centeredSlides: true },
    480: { slidesPerView: 1.7, spaceBetween: 14, centeredSlides: true },
    768: { slidesPerView: 2, spaceBetween: 16, centeredSlides: true },
  },
};

/** One slider per tab panel: `#every-team-solution-by-ai .swiper-tab-N` and `#ai-agent-development-services .ai-dev-swiper-N`. */
export function teamSolutionSwiper(index: number) {
  const scope = "#every-team-solution-by-ai";
  return {
    loop: true,
    pagination: { el: `${scope} .swiper-tab-${index} .swiper-pagination`, clickable: true },
    navigation: { prevEl: `${scope} .swiper-prev-${index}`, nextEl: `${scope} .swiper-next-${index}` },
    grabCursor: true,
    speed: 500,
    spaceBetween: 0,
    slidesPerView: 1,
    observer: true,
    observeParents: true,
  };
}

export function aiDevSwiper(index: number) {
  const scope = "#ai-agent-development-services";
  return {
    loop: true,
    navigation: { prevEl: `${scope} .ai-dev-prev-${index}`, nextEl: `${scope} .ai-dev-next-${index}` },
    grabCursor: true,
    speed: 500,
    spaceBetween: 20,
    slidesPerView: 1,
    observer: true,
    observeParents: true,
  };
}

export const horizontalSwiper = {
  slidesPerView: "auto",
  spaceBetween: 24,
  navigation: { prevEl: ".horiz-prev", nextEl: ".horiz-next" },
};
