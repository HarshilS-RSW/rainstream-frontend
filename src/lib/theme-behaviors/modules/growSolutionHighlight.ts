const MUTED = "rgba(24, 28, 31, 0.4)";
const ACTIVE = "#FC4755";

/** script.js initGrowSolution: only the panel nearest a third of the viewport keeps a red heading. */
export function growSolutionHighlight() {
  const headings = Array.from(document.querySelectorAll<HTMLElement>("#grow-solution-section .panel"))
    .map((panel) => ({ panel, heading: panel.querySelector<HTMLElement>("h4") }))
    .filter((entry): entry is { panel: HTMLElement; heading: HTMLElement } => Boolean(entry.heading));
  if (!headings.length) return;

  const update = () => {
    const target = window.innerHeight / 3;
    let closest = headings[0];
    let distance = Infinity;
    for (const entry of headings) {
      const rect = entry.panel.getBoundingClientRect();
      const gap = Math.abs(target - (rect.top + rect.height / 3));
      if (gap < distance) {
        distance = gap;
        closest = entry;
      }
    }
    headings.forEach(({ heading }) => {
      heading.style.color = heading === closest.heading ? ACTIVE : MUTED;
    });
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
  return () => {
    window.removeEventListener("scroll", update);
    headings.forEach(({ heading }) => heading.style.removeProperty("color"));
  };
}
