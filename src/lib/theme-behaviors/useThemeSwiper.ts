"use client";

import { useEffect, useRef } from "react";
import { mountSwiper, type SwiperEvents } from "@/lib/theme-behaviors/assets";

/**
 * Attaches a theme Swiper to the returned ref. `options` must be plain data (selectors, numbers),
 * so it can double as the effect dependency; callbacks go in `on`.
 */
export function useThemeSwiper<T extends HTMLElement = HTMLDivElement>(options: object, enabled = true, on?: SwiperEvents) {
  const ref = useRef<T>(null);
  const config = JSON.stringify(options);
  useEffect(() => {
    if (!enabled) return;
    return mountSwiper(ref.current, JSON.parse(config), on);
  }, [config, enabled, on]);
  return ref;
}
