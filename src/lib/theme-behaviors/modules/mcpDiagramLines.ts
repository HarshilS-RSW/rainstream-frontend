const SOURCES = ["#chat", "#ides", "#other", "#data", "#dev", "#prod"];

function draw(diagram: HTMLElement) {
  diagram.querySelectorAll(".dash-line").forEach((line) => line.remove());
  if (window.innerWidth <= 640) return;
  const core = diagram.querySelector(".core");
  if (!core) return;
  const box = diagram.getBoundingClientRect();
  const to = core.getBoundingClientRect();
  const x2 = to.left + to.width / 2 - box.left;
  const y2 = to.top + to.height / 2 - box.top;
  SOURCES.forEach((selector) => {
    const source = diagram.querySelector(selector);
    if (!source) return;
    const from = source.getBoundingClientRect();
    const x1 = from.left + from.width / 2 - box.left;
    const y1 = from.top + from.height / 2 - box.top;
    const line = document.createElement("div");
    line.className = "dash-line";
    line.style.width = `${Math.hypot(x2 - x1, y2 - y1)}px`;
    line.style.left = `${x1}px`;
    line.style.top = `${y1}px`;
    line.style.transform = `rotate(${(Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI}deg)`;
    line.style.transformOrigin = "0 0";
    diagram.appendChild(line);
  });
}

/** script.js drawLines: dashed connectors from each MCP client box to the core, redrawn every 800 ms. */
export function mcpDiagramLines() {
  const diagram = document.querySelector<HTMLElement>(".diagram");
  if (!diagram) return;
  draw(diagram);
  const timer = window.setInterval(() => draw(diagram), 800);
  return () => {
    window.clearInterval(timer);
    diagram.querySelectorAll(".dash-line").forEach((line) => line.remove());
  };
}
