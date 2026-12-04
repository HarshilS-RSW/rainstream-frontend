function lock(columns: HTMLElement[], hoverLayout: MediaQueryList) {
  columns.forEach((column) => {
    const cards = Array.from(column.querySelectorAll<HTMLElement>(".ai-wf-stage-card"));
    column.style.removeProperty("--ai-wf-card-collapsed");
    column.style.removeProperty("--ai-wf-card-expanded");
    column.style.minHeight = "";
    if (!hoverLayout.matches || !cards.length) return;

    const openState = cards.map((card) => card.classList.contains("is-expanded"));
    let collapsed = 0;
    let expanded = 0;
    column.classList.add("is-measuring");
    cards.forEach((card) => {
      cards.forEach((sibling) => sibling.classList.remove("is-expanded"));
      collapsed = Math.max(collapsed, card.getBoundingClientRect().height);
      card.classList.add("is-expanded");
      expanded = Math.max(expanded, card.getBoundingClientRect().height);
    });
    cards.forEach((card, index) => card.classList.toggle("is-expanded", openState[index]));
    column.classList.remove("is-measuring");

    const gap = parseFloat(getComputedStyle(column).rowGap) || 0;
    const closed = Math.ceil(collapsed);
    const open = Math.ceil(expanded);
    column.style.setProperty("--ai-wf-card-collapsed", `${closed}px`);
    column.style.setProperty("--ai-wf-card-expanded", `${open}px`);
    column.style.minHeight = `${open + (closed + gap) * (cards.length - 1)}px`;
  });
}

/** script.js "How It Works": pins each stage column's height so hovering a card never shifts the page. */
export function workflowStageHeights() {
  const columns = Array.from(document.querySelectorAll<HTMLElement>(".ai-wf-stage-col"));
  if (!columns.length) return;
  const hoverLayout = window.matchMedia("(min-width: 992px)");
  const run = () => lock(columns, hoverLayout);

  let resizeTimer = 0;
  const onResize = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(run, 200);
  };
  window.addEventListener("resize", onResize);

  let lastWidth = 0;
  const observer = new ResizeObserver((entries) => {
    const width = entries[0].contentRect.width;
    if (Math.abs(width - lastWidth) < 1) return;
    lastWidth = width;
    run();
  });
  observer.observe(columns[0]);

  run();
  let active = true;
  document.fonts?.ready.then(() => active && run());

  return () => {
    active = false;
    window.clearTimeout(resizeTimer);
    window.removeEventListener("resize", onResize);
    observer.disconnect();
  };
}
