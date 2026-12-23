// The SVG is drawn with the thick end on the right. The bird's feet sit at
// (66, 105) in its 160 × 132 viewBox, about a quarter of the way along the twig.
export function attachBranch(host: HTMLElement, rootX: number, birdTop: number, width: number, growsRight: boolean) {
  const bounds = host.getBoundingClientRect();
  const length = width * 1.16;
  const twigLeft = growsRight ? rootX : rootX - length;
  const feet = twigLeft + length * (growsRight ? .74 : .26);
  const birdLeft = feet - width * (growsRight ? 94 : 66) / 160;
  host.style.setProperty("--twig-width", length + "px");
  host.style.setProperty("--twig-x", twigLeft - bounds.left + "px");
  host.style.setProperty("--twig-y", birdTop + width * 105 / 160 - length * .11 - bounds.top + "px");
  host.style.setProperty("--twig-direction", growsRight ? "-1" : "1");
  return birdLeft;
}

// The hero and corner birds have separate timers. Reserve the branch during
// the approach and departure as well as the time spent sitting on it.
function branchInUse() {
  return document.querySelector('.ghost-flight[data-flight="branch"], .pip-flight-space[data-destination="branch"]');
}

export function photoEdgeVisible(photo: HTMLImageElement, root: number, y: number, growsRight: boolean) {
  return photo.naturalWidth > 0 && photo.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) !== false
    && document.elementFromPoint(root + (growsRight ? -2 : 2), y) === photo;
}

// The home bird flies within a transparent grid cell. Reach out to the
// viewport only if there is room for the whole bird and branch beside the controls.
export function homeBranch(bounds: DOMRect, bird: HTMLElement) {
  if (branchInUse()) return null;
  const screen = document.documentElement.clientWidth;
  const width = bird.offsetWidth;
  const centre = bounds.top + (bounds.height - bird.offsetHeight) / 2;
  const controls = Array.from(document.querySelectorAll("button,a,input,select,textarea"))
    .filter(el => el !== bird).map(el => el.getBoundingClientRect()).filter(r => r.width && r.height);
  const edges = Math.random() < .5 ? [0, screen] : [screen, 0];
  for (const edge of edges) {
    if (Math.abs(edge - (edge ? bounds.right : bounds.left)) > width * 1.5) continue;
    const left = edge ? edge - width * 1.3 : 0;
    for (const shift of [.1, -.12, -.26, .26, -.35]) {
      const top = centre + shift * width;
      if (top < Math.max(75, bounds.top - 24) || top + width * .95 > Math.min(innerHeight, bounds.bottom + 12)) continue;
      if (!controls.some(r => r.left < left + width * 1.3 && r.right > left && r.top < top + width && r.bottom > top)) {
        return { edge, top };
      }
    }
  }
  return null;
}

export function findBranch(width: number, preferLeft: boolean) {
  if (branchInUse()) return null;
  const screen = document.documentElement.clientWidth;
  const height = innerHeight;
  const span = width * 1.3;
  const obstacles: DOMRect[] = [];
  // Use individual lines so empty margins beside a paragraph remain available.
  for (const el of document.querySelectorAll("main p,main li,main h1,main h2,main h3,main figcaption,main pre,main summary")) {
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > height) continue;
    const range = document.createRange();
    range.selectNodeContents(el);
    obstacles.push(...Array.from(range.getClientRects()));
  }
  for (const el of document.querySelectorAll("header,nav,footer,button,a,input,select,textarea,main img,main video,main canvas,main table")) {
    const rect = el.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < height && rect.width && rect.height) obstacles.push(rect);
  }
  function clear(root: number, top: number, right: boolean) {
    const left = right ? root : root - span;
    return left >= 0 && left + span <= screen && top > 78 && top + width < height - 12
      && !obstacles.some(r => r.left < left + span && r.right > left && r.top < top + width && r.bottom > top);
  }
  const sides = [preferLeft, !preferLeft];
  const photos = document.querySelectorAll<HTMLImageElement>("main figure img,main article img");
  for (const img of photos) {
    const r = img.getBoundingClientRect();
    if (r.width < 140 || r.height < 100 || r.bottom < 90 || r.top > height) continue;
    for (const right of sides) {
      const root = right ? r.right : r.left;
      for (const fraction of [.35, .65, .2, .8]) {
        const y = r.top + fraction * r.height;
        const top = y - width * .84;
        if (!clear(root, top, right)) continue;
        // Avoid clipped images, hidden slides and edges covered by another element.
        if (photoEdgeVisible(img, root, y, right))
          return { root, top, right, photo: img };
      }
    }
  }
  const first = Math.floor(Math.random() * 12);
  for (const right of sides) {
    const root = right ? 0 : screen;
    for (let i = 0; i < 12; i++) {
      const top = height * (.18 + ((first + i) % 12) * .055);
      if (clear(root, top, right)) return { root, top, right, photo: null };
    }
  }
  return null;
}
