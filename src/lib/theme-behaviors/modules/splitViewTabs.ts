/**
 * script.js "Our Services new section" (initDesktop + initAccordion) for `.split-view-service-section`:
 * the tab of the panel in the middle of the viewport is active, tabs scroll to their panel, panels cross-fade,
 * and on mobile the `.acc-header` rows open one at a time.
 */
export function splitViewTabs() {
  const sections = Array.from(document.querySelectorAll<HTMLElement>(".split-view-service-section"));
  if (!sections.length) return;
  const cleanups: Array<() => void> = [];

  for (const section of sections) {
    const tabs = Array.from(section.querySelectorAll<HTMLElement>(".tab-item"));
    const panels = Array.from(section.querySelectorAll<HTMLElement>(".panel"));

    if (tabs.length && panels.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const index = panels.indexOf(entry.target as HTMLElement);
            tabs.forEach((tab, i) => tab.classList.toggle("active", i === index));
          });
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
      );
      panels.forEach((panel) => observer.observe(panel));

      const onTabClick = (event: MouseEvent) => {
        const index = tabs.indexOf(event.currentTarget as HTMLElement);
        const target = panels[index];
        if (!target) return;
        const headerHeight = document.querySelector("header")?.offsetHeight ?? 0;
        window.scrollTo({ top: target.offsetTop - headerHeight - 200, behavior: "smooth" });
      };
      tabs.forEach((tab) => tab.addEventListener("click", onTabClick));

      const crossfade = () => {
        const viewportCenter = window.innerHeight / 2;
        const maxDistance = window.innerHeight * 0.5;
        panels.forEach((panel) => {
          const rect = panel.getBoundingClientRect();
          const distance = Math.abs(viewportCenter - (rect.top + rect.height / 2));
          panel.style.opacity = String(Math.max(0, Math.min(1, 1.5 - distance / maxDistance)));
        });
      };
      window.addEventListener("scroll", crossfade, { passive: true });
      crossfade();

      cleanups.push(() => {
        observer.disconnect();
        tabs.forEach((tab) => tab.removeEventListener("click", onTabClick));
        window.removeEventListener("scroll", crossfade);
      });
    }

    const headers = Array.from(section.querySelectorAll<HTMLElement>(".acc-header"));
    const onHeaderClick = (event: MouseEvent) => {
      const header = event.currentTarget as HTMLElement;
      const body = section.querySelector(`#acc-body-${CSS.escape(header.dataset.acc ?? "")}`);
      const isOpen = header.classList.contains("open");
      section.querySelectorAll(".acc-header, .acc-body").forEach((element) => element.classList.remove("open"));
      if (!isOpen) {
        header.classList.add("open");
        body?.classList.add("open");
      }
    };
    headers.forEach((header) => header.addEventListener("click", onHeaderClick));
    cleanups.push(() => headers.forEach((header) => header.removeEventListener("click", onHeaderClick)));
  }

  return () => cleanups.forEach((cleanup) => cleanup());
}
