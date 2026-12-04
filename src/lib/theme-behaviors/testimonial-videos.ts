import type { SwiperEvents, SwiperInstance } from "@/lib/theme-behaviors/assets";

/** Port of the "Archive-Testimonials" video block in the theme's script.js. */

const hideAfterMs = 2000;

function swiperOf(root: HTMLElement) {
  return (root as HTMLElement & { swiper?: SwiperInstance }).swiper;
}

function pauseAll(root: HTMLElement, except?: HTMLVideoElement) {
  root.querySelectorAll("video").forEach((video) => {
    if (video !== except && !video.paused) video.pause();
  });
}

function showButton(button: HTMLElement) {
  button.style.setProperty("display", "flex", "important");
}

/** Pauses every testimonial video when the slide changes. */
export const videoSwiperEvents: SwiperEvents = {
  slideChange: (swiper) => pauseAll(swiper.el),
};

/**
 * Click-to-play on `.video-thumbnail`, play/pause icon swap, auto-hiding button and autoplay hold.
 * Listeners sit on the slider so Swiper's loop clones behave like the originals.
 */
export function bindTestimonialVideos(root: HTMLElement | null, playIcon: string, pauseIcon: string) {
  if (!root || !playIcon || !pauseIcon) return;
  const hideTimers = new Map<HTMLVideoElement, number>();

  const partsOf = (video: HTMLVideoElement) => {
    const button = video.closest(".video-thumbnail")?.querySelector<HTMLElement>(".play-btn");
    return { button, icon: button?.querySelector("img") };
  };
  const clearTimer = (video: HTMLVideoElement) => {
    window.clearTimeout(hideTimers.get(video));
    hideTimers.delete(video);
  };

  const onClick = (event: MouseEvent) => {
    const thumbnail = (event.target as Element).closest(".video-thumbnail");
    const video = thumbnail?.querySelector("video");
    if (!video || !thumbnail?.querySelector(".play-btn")) return;
    event.preventDefault();
    event.stopPropagation();
    if (video.paused) {
      pauseAll(root, video);
      void video.play();
    } else video.pause();
  };

  const onMedia = (event: Event) => {
    const video = event.target;
    if (!(video instanceof HTMLVideoElement)) return;
    const { button, icon } = partsOf(video);
    clearTimer(video);
    if (event.type === "play") {
      pauseAll(root, video);
      video.removeAttribute("controls");
      swiperOf(root)?.autoplay?.stop();
      if (!button || !icon) return;
      icon.src = pauseIcon;
      showButton(button);
      hideTimers.set(video, window.setTimeout(() => button.style.setProperty("display", "none", "important"), hideAfterMs));
      return;
    }
    if (button && icon) {
      icon.src = playIcon;
      showButton(button);
    }
    if (event.type === "ended") swiperOf(root)?.autoplay?.start();
  };

  root.addEventListener("click", onClick);
  for (const type of ["play", "pause", "ended"]) root.addEventListener(type, onMedia, true);
  return () => {
    root.removeEventListener("click", onClick);
    for (const type of ["play", "pause", "ended"]) root.removeEventListener(type, onMedia, true);
    hideTimers.forEach((timer) => window.clearTimeout(timer));
  };
}
