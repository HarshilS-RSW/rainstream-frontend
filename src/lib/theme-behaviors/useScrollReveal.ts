"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The theme's testimonials infinite scroll: show `batch` items, then `batch` more whenever the
 * container's bottom comes within `offset` px of the viewport bottom.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(total: number, batch = 8, offset = 300) {
  const containerRef = useRef<T>(null);
  const [visible, setVisible] = useState(Math.min(batch, total));

  useEffect(() => {
    if (visible >= total) return;
    const onScroll = () => {
      const bottom = containerRef.current?.getBoundingClientRect().bottom;
      if (bottom !== undefined && bottom <= window.innerHeight + offset) {
        setVisible((count) => Math.min(count + batch, total));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [visible, total, batch, offset]);

  return { containerRef, visible };
}
