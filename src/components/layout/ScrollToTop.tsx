"use client";

import { useEffect, useState } from "react";

const radius = 26;
const circumference = 2 * Math.PI * radius;

/** Bottom-right "back to top" button with a scroll progress ring, as in the theme. */
export function ScrollToTop() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setProgress(height > 0 ? Math.min(scrollTop / height, 1) : 0);
      setVisible(scrollTop > 300);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      id="scrollToTop"
      className={visible ? "scroll-to-top show" : "scroll-to-top"}
      role="button"
      tabIndex={0}
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }}
    >
      <svg className="progress-ring" width="60" height="60">
        <circle
          className="progress-ring__circle"
          strokeWidth="4"
          fill="transparent"
          r={radius}
          cx="30"
          cy="30"
          style={{ strokeDasharray: `${circumference} ${circumference}`, strokeDashoffset: circumference - progress * circumference }}
        />
      </svg>
      <div className="btn-circle">
        <i className="fas fa-arrow-up" />
      </div>
    </div>
  );
}
