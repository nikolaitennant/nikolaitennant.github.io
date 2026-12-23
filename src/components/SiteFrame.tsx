"use client";

import { useEffect, useLayoutEffect, useRef, type PointerEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MotionConfig } from "framer-motion";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { chapters } from "@/data/navigation";
import { GhostConversationProvider } from "@/components/ghost/GhostConversation";
import GhostVisit from "@/components/ghost/GhostVisit";
import { compactPip } from "@/components/ghost/pipLayout";

const interactive = "a, button, input, select, textarea, [contenteditable], [data-no-swipe]";
const keepClear = [
  "a,button,input,select,textarea,summary,[role=button],[role=slider],[data-pip-clear]",
  "img,figure,video,canvas,table,pre,blockquote",
  "p,h1,h2,h3,h4,dt,dd,li",
].join(",");

function coversContent(box: DOMRect, nearby: Set<Element>) {
  const overlaps = (r: DOMRect) => r.width && r.height && r.right > box.left - 5 &&
    r.left < box.right + 5 && r.top < box.bottom + 5 && r.bottom > box.top - 5;
  for (const el of nearby) {
    if (!overlaps(el.getBoundingClientRect()) || el.checkVisibility?.({ visibilityProperty: true }) === false) continue;
    // A short last line can leave room beside a paragraph. Closed disclosures
    // can still have measurable descendants even though they aren't painted.
    if (el.matches("p,h1,h2,h3,h4,dt,dd,li")) {
      const range = document.createRange();
      range.selectNodeContents(el);
      if (Array.from(range.getClientRects()).some(overlaps)) return true;
    } else if (Array.from(el.getClientRects()).some(overlaps)) return true;
  }
  return false;
}

export default function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const index = chapters.findIndex(({ href }) => href === pathname);
  const showChapters = index >= 0;
  const main = useRef<HTMLElement>(null);
  const pipPosition = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ id: number; x: number; y: number } | undefined>(undefined);
  const swipeDirection = useRef(0);
  const chapterTarget = useRef<string | null>(null);

  // On a short scroll Next can retain the previous offset, putting the new
  // heading under the sticky nav. Leave fragment links and history alone.
  function enterChapter(href: string, direction = 0) {
    if (href === pathname) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    chapterTarget.current = href;
    swipeDirection.current = direction;
  }
  useLayoutEffect(() => {
    if (chapterTarget.current === pathname && !location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    chapterTarget.current = null;
  }, [pathname]);

  useEffect(() => {
    const dock = pipPosition.current;
    const footer = dock?.nextElementSibling;
    if (!dock || !footer) return;
    const compact = window.matchMedia(compactPip);
    const viewport = window.visualViewport;
    const nearby = new Set<Element>();
    let measured = false;
    let frame = 0;
    let settleTimer: number | undefined;
    function position() {
      frame = 0;
      if (!compact.matches || !dock?.firstElementChild || !footer) return;
      const pip = dock.querySelector<HTMLElement>('.pip-companion[data-open="false"]');
      if (pip) {
        // Keep Pip in clear space, but don't reappear in gaps passing under it mid-scroll.
        const canShow = settleTimer === undefined || pip.hasAttribute("data-clear");
        pip.toggleAttribute("data-clear", measured && canShow && !coversContent(pip.getBoundingClientRect(), nearby));
        return;
      }
      // Only the open conversation and guided visits need to track the keyboard.
      const bottom = dock.getBoundingClientRect().bottom;
      const top = viewport?.offsetTop ?? 0;
      const visibleBottom = Math.min(bottom, top + (viewport?.height ?? innerHeight), footer.getBoundingClientRect().top);
      const inset = Math.max(0, bottom - visibleBottom) + "px";
      const height = Math.max(0, visibleBottom - top) + "px";
      if (dock.style.getPropertyValue("--pip-bottom-inset") !== inset) {
        dock.style.setProperty("--pip-bottom-inset", inset);
      }
      if (dock.style.getPropertyValue("--pip-available-height") !== height) {
        dock.style.setProperty("--pip-available-height", height);
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(position);
    }
    function onScroll() {
      if (!compact.matches) return;
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        settleTimer = undefined;
        schedule();
      }, 220);
      schedule();
    }
    // Track only the elements near the viewport. A long report can contain
    // hundreds of links, most of which need no layout reads while scrolling.
    const visible = new IntersectionObserver(entries => {
      measured = true;
      for (const entry of entries) {
        if (entry.isIntersecting) nearby.add(entry.target);
        else nearby.delete(entry.target);
      }
      schedule();
    }, { rootMargin: "100px 0px" });
    const refresh = () => {
      visible.disconnect();
      nearby.clear();
      if (compact.matches) main.current?.querySelectorAll(keepClear).forEach(el => visible.observe(el));
    };
    refresh();
    compact.addEventListener("change", refresh);
    const size = new ResizeObserver(entries => {
      if (entries.some(entry => entry.target === main.current)) refresh();
      schedule();
    });
    size.observe(footer);
    if (main.current) size.observe(main.current);
    const launch = new MutationObserver(changes => {
      if (!compact.matches) return;
      // Switching from sticky to fixed at the footer changes the available
      // height. Measure before the first frame of the opening animation.
      if (changes.some(change => change.attributeName === "data-open")) {
        cancelAnimationFrame(frame);
        position();
      } else schedule();
    });
    launch.observe(dock, { childList: true, subtree: true, attributeFilter: ["data-open"] });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", schedule);
    viewport?.addEventListener("resize", schedule);
    viewport?.addEventListener("scroll", onScroll);
    position();
    return () => {
      size.disconnect();
      launch.disconnect();
      visible.disconnect();
      compact.removeEventListener("change", refresh);
      window.clearTimeout(settleTimer);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", schedule);
      viewport?.removeEventListener("resize", schedule);
      viewport?.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const direction = swipeDirection.current;
    swipeDirection.current = 0;
    if (!direction || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animation = main.current?.animate([
      { opacity: 0.35, translate: `${direction * 42}px 0` },
      { opacity: 1, translate: "0 0" },
    ], { duration: 320, easing: "cubic-bezier(.16,1,.3,1)" });
    return () => animation?.cancel();
  }, [pathname]);

  function startSwipe(event: PointerEvent<HTMLElement>) {
    if (!event.isPrimary) {
      touchStart.current = undefined;
      return;
    }
    if (!showChapters || event.pointerType !== "touch") return;
    if (event.clientX < 28 || event.clientX > window.innerWidth - 28) return;
    if (!(event.target instanceof Element) || event.target.closest(interactive)) return;

    touchStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function endSwipe(event: PointerEvent<HTMLElement>) {
    const start = touchStart.current;
    touchStart.current = undefined;
    if (!start || start.id !== event.pointerId) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 72 || Math.abs(dx) < Math.abs(dy) * 1.45) return;

    const direction = dx < 0 ? 1 : -1;
    const destination = chapters[index + direction];
    if (!destination) return;

    enterChapter(destination.href, direction);
    router.push(destination.href);
  }

  return (
    <MotionConfig reducedMotion="user">
      <GhostConversationProvider>
        <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[1100] focus:bg-background focus:p-3" href="#main-content">
          Skip to content
        </a>
        <Nav index={index} onChapter={enterChapter} />
        <main
          ref={main}
          id="main-content"
          tabIndex={-1}
          className={showChapters ? "chapter-swipe-surface" : undefined}
          onPointerDown={startSwipe}
          onPointerUp={endSwipe}
          onPointerCancel={() => { touchStart.current = undefined; }}
        >
          {(pathname === "/about/" || pathname === "/experience/") && <div className="page-sky" aria-hidden="true" />}
          {children}
        </main>
        <div ref={pipPosition} className="companion-position"><GhostVisit /></div>
        <Footer closing={pathname === "/contact/"} />
      </GhostConversationProvider>
    </MotionConfig>
  );
}
