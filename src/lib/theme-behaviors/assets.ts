import { loadScript } from "@/lib/forms/load-asset";
import { themeAsset } from "@/lib/site";

export type SwiperInstance = {
  el: HTMLElement;
  destroy: (deleteInstance?: boolean, cleanStyles?: boolean) => void;
  update: () => void;
  slideTo: (index: number) => void;
  autoplay?: { start: () => void; stop: () => void };
};

/** Swiper `on` handlers; keep them module-level so they are stable across renders. */
export type SwiperEvents = Record<string, (swiper: SwiperInstance) => void>;

type Tween = { kill: () => void };
export type ScrollTriggerInstance = { kill: () => void };

export type Gsap = {
  registerPlugin: (...plugins: unknown[]) => void;
  to: (target: Element, vars: object) => Tween;
  set: (target: Element, vars: object) => void;
};

export type ScrollTriggerStatic = {
  create: (vars: object) => ScrollTriggerInstance;
  refresh: () => void;
};

declare global {
  interface Window {
    Swiper?: new (element: Element, options: object) => SwiperInstance;
    gsap?: Gsap;
    ScrollTrigger?: ScrollTriggerStatic;
  }
}

/** The same Swiper build the theme enqueues, loaded once. */
export async function loadSwiper() {
  await loadScript(themeAsset("js/new-v2/swiper.min.js"));
  if (!window.Swiper) throw new Error("Swiper did not load");
  return window.Swiper;
}

/** GSAP + ScrollTrigger from the theme; the theme skips them on the home page and so do the callers. */
export async function loadGsap() {
  await loadScript(themeAsset("js/new-v2/gsap.min.js"));
  await loadScript(themeAsset("js/new-v2/scrollTrigger.min.js"));
  const { gsap, ScrollTrigger } = window;
  if (!gsap || !ScrollTrigger) throw new Error("GSAP did not load");
  gsap.registerPlugin(ScrollTrigger);
  return { gsap, ScrollTrigger };
}

/**
 * Creates a Swiper on `element` (unless the element already has one) and returns a cleanup.
 * Options mirror the theme's `new Swiper(...)` calls in assets/js/new-v2/script.js.
 */
export function mountSwiper(element: Element | null, options: object, on?: SwiperEvents): () => void {
  let swiper: SwiperInstance | undefined;
  let cancelled = false;
  if (element) {
    loadSwiper()
      .then((Swiper) => {
        if (cancelled || (element as HTMLElement & { swiper?: SwiperInstance }).swiper) return;
        swiper = new Swiper(element, on ? { ...options, on } : options);
      })
      .catch(() => undefined);
  }
  return () => {
    cancelled = true;
    swiper?.destroy(true, true);
  };
}
