/**
 * Runs `callback` once when `element` comes within `margin` of the viewport (hidden elements, e.g. a closed
 * modal, wait until they are shown). Returns a cleanup that cancels a pending call.
 */
export function whenNearViewport(element: Element, callback: () => void, margin = "400px"): () => void {
  if (typeof IntersectionObserver === "undefined") {
    callback();
    return () => undefined;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      callback();
    },
    { rootMargin: margin },
  );
  observer.observe(element);
  return () => observer.disconnect();
}
