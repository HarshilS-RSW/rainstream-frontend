/** script.js "our-ai-service-card" stack: every card sticks at the same offset and later cards cover earlier ones. */
export function stickyServiceCards() {
  const cards = Array.from(document.querySelectorAll<HTMLElement>(".our-ai-service-card"));
  if (!cards.length) return;
  const top = window.innerWidth < 768 ? 350 : 360;
  cards.forEach((card, index) => {
    card.style.position = "sticky";
    card.style.top = `${top}px`;
    card.style.zIndex = String(index + 1);
    card.style.marginBottom = "0";
    card.style.transformOrigin = "top center";
  });
  return () => {
    cards.forEach((card) => {
      ["position", "top", "z-index", "margin-bottom", "transform-origin"].forEach((name) => card.style.removeProperty(name));
    });
  };
}
