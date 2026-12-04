"use client";

import Link from "@/components/ui/NavLink";
import { themeAsset } from "@/lib/site";
import type { SwiperEvents } from "@/lib/theme-behaviors/assets";
import { headerBlogSwiper } from "@/lib/theme-behaviors/swiper-options";
import { useThemeSwiper } from "@/lib/theme-behaviors/useThemeSwiper";

export type IndustrySlide = { title: string; image?: string; excerpt?: string; href: string };

// The theme's Swiper build marks itself `swiper-container-initialized`; header-footer.css only reveals
// `.blog-swiper2.swiper-initialized`, which header-footer.js adds on init.
const revealOnInit: SwiperEvents = {
  init: (swiper) => swiper.el.classList.add("swiper-initialized"),
};

export function IndustrySlider({ slides }: { slides: IndustrySlide[] }) {
  const swiperRef = useThemeSwiper(headerBlogSwiper(slides.length), slides.length > 0, revealOnInit);

  if (!slides.length) {
    return (
      <div className="feature-card align-items-center flex-row bg-dark h-100 object-fit-cover rounded-2 overflow-hidden">
        <img src={themeAsset("images/ai.webp")} alt="" width={1283} height={700} loading="lazy" className="w-100 h-100 object-fit-cover rounded-2" />
      </div>
    );
  }
  return (
    <div className="post-section-content">
      <div className="swiper blog-swiper2" ref={swiperRef}>
        <div className="swiper-wrapper">
          {slides.map((slide) => (
            <div className="swiper-slide" key={slide.title}>
              <div className="feature-card2 align-items-center flex-row">
                <div className="header-img-wrapper">{slide.image ? <img src={slide.image} alt={slide.title} loading="lazy" /> : null}</div>
                <div className="feature-card-body">
                  <h6 className="feature-title">{slide.title}</h6>
                  {slide.excerpt ? <p className="feature-desc">{slide.excerpt}</p> : null}
                  <Link href={slide.href} className="visit-btn">
                    View More
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
