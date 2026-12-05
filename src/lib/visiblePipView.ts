const selector = "[data-pip-view]";

export function visiblePipView() {
  const modal = document.querySelector<HTMLElement>("dialog[open][data-pip-view]");
  if (modal) return modal.dataset.pipView;
  const height = window.innerHeight;
  const readingLine = height * 0.41;
  const sections = Array.from(document.querySelectorAll<HTMLElement>("main " + selector)).filter(element =>
    !element.closest("[inert], [hidden], [aria-hidden=true]")).map(element => ({
    element, rect: element.getBoundingClientRect(),
  })).filter(({ rect }) => rect.width > 0 && rect.height > 0 && rect.top < height && rect.bottom > 0);
  if (!sections.length) return;
  const picked = sections.find(({ element, rect }) => element.hasAttribute("data-pip-selected") &&
    Math.min(rect.bottom, height) - Math.max(rect.top, 0) >= Math.min(height * 0.22, rect.height * 0.45));
  if (picked) return picked.element.dataset.pipView;

  // A selected career stop, manuscript figure or individual project takes
  // precedence over the larger article that contains it.
  const distance = (r: DOMRect) => Math.max(0, r.top - readingLine, readingLine - r.bottom);
  const horizontal = (r: DOMRect) => Math.max(0, r.left - window.innerWidth / 2, window.innerWidth / 2 - r.right);
  sections.sort((a, b) => {
    const byLine = distance(a.rect) - distance(b.rect);
    if (byLine) return byLine;
    if (a.element.contains(b.element)) return 1;
    if (b.element.contains(a.element)) return -1;
    return horizontal(a.rect) - horizontal(b.rect) || a.rect.height - b.rect.height;
  });
  return sections[0].element.dataset.pipView;
}
