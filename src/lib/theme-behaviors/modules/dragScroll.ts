const SELECTORS = ["#custom-ai-agent-development .custom-ai-card-grid", "#why-mcp-integration .dragable-card-grid"];
const SPEED = 1.5;

function bind(slider: HTMLElement) {
  let down = false;
  let startX = 0;
  let startScroll = 0;
  const onDown = (event: MouseEvent) => {
    down = true;
    slider.classList.add("active");
    startX = event.pageX - slider.offsetLeft;
    startScroll = slider.scrollLeft;
  };
  const onUp = () => {
    down = false;
    slider.classList.remove("active");
  };
  const onMove = (event: MouseEvent) => {
    if (!down) return;
    event.preventDefault();
    slider.scrollLeft = startScroll - (event.pageX - slider.offsetLeft - startX) * SPEED;
  };
  slider.addEventListener("mousedown", onDown);
  slider.addEventListener("mouseleave", onUp);
  slider.addEventListener("mouseup", onUp);
  slider.addEventListener("mousemove", onMove);
  return () => {
    slider.removeEventListener("mousedown", onDown);
    slider.removeEventListener("mouseleave", onUp);
    slider.removeEventListener("mouseup", onUp);
    slider.removeEventListener("mousemove", onMove);
  };
}

/** script.js mouse drag-to-scroll for the horizontally scrolling card rows. */
export function dragScroll() {
  const cleanups = SELECTORS.flatMap((selector) => Array.from(document.querySelectorAll<HTMLElement>(selector))).map(bind);
  return () => cleanups.forEach((cleanup) => cleanup());
}
