const HEADER_OFFSET = 120;

function isInView(element: Element, container: Element) {
  const rect = element.getBoundingClientRect();
  const box = container.getBoundingClientRect();
  return rect.top >= box.top && rect.bottom <= box.bottom;
}

/** script.js blog table of contents: highlights the heading being read and smooth-scrolls on click. */
export function blogToc() {
  const items = Array.from(document.querySelectorAll<HTMLElement>(".toc-item"));
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".toc-item a"));
  const container = document.querySelector(".toc");
  const sections = links
    .map((link) => link.getAttribute("href"))
    .filter((href): href is string => Boolean(href?.startsWith("#")))
    .map((href) => document.getElementById(href.slice(1)))
    .filter((element): element is HTMLElement => element !== null)
    .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  if (!sections.length) return;

  let activeId: string | null = null;
  let lockedId: string | null = null;

  const highlight = (id: string) => {
    if (activeId === id) return;
    activeId = id;
    items.forEach((item) => item.classList.remove("active"));
    const item = links.find((link) => link.getAttribute("href") === `#${id}`)?.closest(".toc-item");
    if (!item) return;
    item.classList.add("active");
    if (window.innerWidth > 768 && container && !isInView(item, container)) {
      item.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
    }
  };

  const currentId = () => {
    let id = sections[0].id;
    for (const section of sections) {
      if (section.getBoundingClientRect().top > HEADER_OFFSET + 1) break;
      id = section.id;
    }
    return id;
  };

  const onScroll = () => {
    if (!lockedId) highlight(currentId());
  };
  const release = () => {
    lockedId = null;
  };
  const onClick = (event: MouseEvent) => {
    const id = (event.currentTarget as HTMLAnchorElement).getAttribute("href")?.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!id || !target) return;
    event.preventDefault();
    lockedId = id;
    highlight(id);
    const top = target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: Math.max(0, Math.min(top, max)), behavior: "smooth" });
    history.replaceState(history.state, "", `#${id}`);
  };

  const releaseEvents = ["wheel", "touchmove", "keydown"] as const;
  links.forEach((link) => link.addEventListener("click", onClick));
  releaseEvents.forEach((name) => window.addEventListener(name, release, { passive: true }));
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  highlight(currentId());

  return () => {
    links.forEach((link) => link.removeEventListener("click", onClick));
    releaseEvents.forEach((name) => window.removeEventListener(name, release));
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  };
}
