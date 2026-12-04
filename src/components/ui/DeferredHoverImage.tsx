"use client";

import { useEffect, useRef, useState } from "react";

/**
 * An image that is only shown while `hoverSelector` (an ancestor) is hovered. Its file is fetched on the first
 * hover/focus, or once the page is idle on hover-capable devices, so it never competes with the initial load.
 */
export function DeferredHoverImage({ src, className, hoverSelector }: { src: string; className: string; hoverSelector: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const trigger = ref.current?.closest(hoverSelector);
    if (active || !trigger) return;
    const activate = () => setActive(true);
    let idle = 0;
    const onLoad = () => {
      idle = window.setTimeout(activate, 2000);
    };
    const hoverCapable = window.matchMedia("(hover: hover)").matches;
    if (hoverCapable) {
      if (document.readyState === "complete") onLoad();
      else window.addEventListener("load", onLoad, { once: true });
    }
    trigger.addEventListener("pointerenter", activate);
    trigger.addEventListener("focusin", activate);
    return () => {
      window.clearTimeout(idle);
      window.removeEventListener("load", onLoad);
      trigger.removeEventListener("pointerenter", activate);
      trigger.removeEventListener("focusin", activate);
    };
  }, [active, hoverSelector]);

  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} src={active ? src : undefined} decoding="async" className={className} alt="" aria-hidden="true" />;
}
