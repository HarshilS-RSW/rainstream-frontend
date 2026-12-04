"use client";

import { useEffect, useRef, useState } from "react";
import { loadSwiper, type SwiperInstance } from "@/lib/theme-behaviors/assets";

/** script.js "Life At Rainstream": the main image fades while it changes. */
const transitionMs = 100;

/**
 * An event's photo gallery from the theme (ajax-callbacks.php markup, script.js initAllSwipers): a main image with
 * a 4-up thumbnail Swiper below it; thumbnails and the arrows change the main image and keep its thumb in view.
 */
export function EventGallery({ images }: { images: string[] }) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [active, setActive] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const element = sliderRef.current;
    if (!element || !images.length) return;
    let cancelled = false;
    loadSwiper()
      .then((Swiper) => {
        if (cancelled) return;
        swiperRef.current = new Swiper(element, { loop: false, spaceBetween: 12, slidesPerView: 4, speed: 300, allowTouchMove: true });
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
      swiperRef.current?.destroy(true, true);
      swiperRef.current = null;
    };
  }, [images.length]);

  useEffect(() => {
    if (!transitioning) return;
    const timer = window.setTimeout(() => setTransitioning(false), transitionMs);
    return () => window.clearTimeout(timer);
  }, [transitioning]);

  const goTo = (index: number) => {
    if (index < 0 || index >= images.length) return;
    setActive(index);
    setTransitioning(true);
    swiperRef.current?.slideTo(Math.max(0, index - 1));
  };

  if (!images.length) return null;
  return (
    <div className="event-gallery">
      <div className={`main-image-container${transitioning ? " transitioning" : ""}`}>
        <img loading="lazy" decoding="async" src={images[active]} alt="Main Image" className="main-image" />
      </div>
      <div className="thumbs-container">
        <div className={`thumb-nav-btn thumb-prev${active <= 0 ? " thumb-nav-disabled" : ""}`} role="button" aria-label="Previous image" onClick={() => goTo(active - 1)}>
          <i className="fas fa-arrow-left" />
        </div>
        <div className="swiper thumbs-slider" ref={sliderRef}>
          <div className="swiper-wrapper">
            {images.map((image, index) => (
              <div key={`${image}-${index}`} className={`swiper-slide${index === active ? " thumb-active" : ""}`} data-img={image} onClick={() => goTo(index)}>
                <img loading="lazy" decoding="async" src={image} alt="Thumbnail" />
              </div>
            ))}
          </div>
        </div>
        <div className={`thumb-nav-btn thumb-next${active >= images.length - 1 ? " thumb-nav-disabled" : ""}`} role="button" aria-label="Next image" onClick={() => goTo(active + 1)}>
          <i className="fas fa-arrow-right" />
        </div>
      </div>
    </div>
  );
}
