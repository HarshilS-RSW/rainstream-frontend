import { loadGsap, mountSwiper, type ScrollTriggerInstance } from "@/lib/theme-behaviors/assets";
import { horizontalSwiper } from "@/lib/theme-behaviors/swiper-options";

/**
 * script.js `#horizontal-scoll`: from 1401px the section is pinned and its cards scrub sideways with
 * GSAP ScrollTrigger; below that the same track becomes a Swiper with the prev/next buttons.
 */
export function horizontalScroll() {
  const section = document.querySelector<HTMLElement>("#horizontal-scoll");
  const track = section?.querySelector<HTMLElement>(".horizontal");
  const wrapper = section?.querySelector<HTMLElement>(".horizontal-scoll-wrapper");
  if (!section || !track || !wrapper) return;

  const wide = window.matchMedia("(min-width: 1401px)");
  let disposed = false;
  let trigger: ScrollTriggerInstance | null = null;
  let unmountSwiper: (() => void) | null = null;

  const distance = () => track.scrollWidth + (parseFloat(getComputedStyle(wrapper).paddingLeft) || 0) - window.innerWidth;

  const startPin = async () => {
    const { gsap, ScrollTrigger } = await loadGsap();
    if (disposed || !wide.matches || trigger) return;
    const animation = gsap.to(track, { x: () => -distance(), ease: "none", paused: true });
    trigger = ScrollTrigger.create({
      trigger: section,
      start: "top 120px",
      end: () => `+=${Math.max(distance(), 0)}`,
      pin: true,
      // Keep the following section below the pin; without this the last card can sit on top of it.
      pinSpacing: true,
      scrub: true,
      invalidateOnRefresh: true,
      animation,
    });
    // Title/fonts and card images change section height after first paint — refresh pin math.
    requestAnimationFrame(() => ScrollTrigger.refresh());
    const imgs = [...section.querySelectorAll("img")];
    let pending = imgs.filter((img) => !img.complete).length;
    if (pending) {
      const done = () => {
        pending -= 1;
        if (pending <= 0 && !disposed) ScrollTrigger.refresh();
      };
      imgs.forEach((img) => {
        if (!img.complete) {
          img.addEventListener("load", done, { once: true });
          img.addEventListener("error", done, { once: true });
        }
      });
    }
  };

  const stopPin = () => {
    trigger?.kill();
    trigger = null;
    if (window.gsap) window.gsap.set(track, { clearProps: "transform" });
  };

  const apply = () => {
    if (wide.matches) {
      unmountSwiper?.();
      unmountSwiper = null;
      startPin().catch(() => undefined);
    } else {
      stopPin();
      unmountSwiper ??= mountSwiper(wrapper, horizontalSwiper);
    }
  };

  wide.addEventListener("change", apply);
  apply();
  return () => {
    disposed = true;
    wide.removeEventListener("change", apply);
    stopPin();
    unmountSwiper?.();
  };
}
