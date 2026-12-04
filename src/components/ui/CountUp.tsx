"use client";

import { useEffect, useRef } from "react";
import { htmlProps } from "@/lib/html";

const NUMBER = /\d[\d,]*(?:\.\d+)?/;

/**
 * Renders a CMS value such as `500+` or `10<span>+</span>` and counts its first number up from zero the first
 * time it scrolls into view. The server HTML already holds the final value, so nothing changes without JavaScript
 * or under `prefers-reduced-motion`.
 */
export function CountUp({ html, className, duration = 1400 }: { html: string; className?: string; duration?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let node: Text | null = null;
    let match: RegExpExecArray | null = null;
    while (walker.nextNode()) {
      const text = walker.currentNode as Text;
      const found = NUMBER.exec(text.data);
      if (found) {
        node = text;
        match = found;
        break;
      }
    }
    if (!node || !match) return;

    const original = node.data;
    const raw = match[0];
    const target = parseFloat(raw.replace(/,/g, ""));
    if (!Number.isFinite(target) || target <= 0) return;
    const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
    const grouped = raw.includes(",");
    const before = original.slice(0, match.index);
    const after = original.slice(match.index + raw.length);
    const format = (value: number) =>
      grouped
        ? value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
        : value.toFixed(decimals);
    const textNode = node;

    let frame = 0;
    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (started || !entries.some((entry) => entry.isIntersecting)) return;
        started = true;
        observer.disconnect();
        // Hold the box at its final width while the digits change, so nothing next to it can shift.
        const finalWidth = element.getBoundingClientRect().width;
        element.style.minWidth = `${Math.ceil(finalWidth)}px`;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          if (progress >= 1) {
            textNode.data = original;
            element.style.removeProperty("min-width");
            return;
          }
          const eased = 1 - Math.pow(1 - progress, 4);
          textNode.data = before + format(target * eased) + after;
          frame = window.requestAnimationFrame(tick);
        };
        frame = window.requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    // The final value stays in place until the count actually starts, so a missed observer can never leave a wrong number on screen.
    observer.observe(element);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      element.style.removeProperty("min-width");
      textNode.data = original;
    };
  }, [html, duration]);

  return <div ref={ref} className={className} {...htmlProps(html)} />;
}
