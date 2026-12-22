"use client";

import { useEffect, useLayoutEffect, useRef, type PointerEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MotionConfig } from "framer-motion";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { chapters } from "@/data/navigation";
import { GhostConversationProvider } from "@/components/ghost/GhostConversation";
import GhostVisit from "@/components/ghost/GhostVisit";

const interactive = "a, button, input, select, textarea, [contenteditable], [data-no-swipe]";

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
    const phone = window.matchMedia("(max-width: 767px)");
    const viewport = window.visualViewport;
    let frame = 0;
    function position() {
      frame = 0;
      if (!phone.matches || !dock || !footer) return;
      const bottom = dock.getBoundingClientRect().bottom;
      const top = viewport?.offsetTop ?? 0;
      const visibleBottom = Math.min(bottom, top + (viewport?.height ?? innerHeight), footer.getBoundingClientRect().top);
      // Keep the sticky header and Pip aligned when the mobile browser bar moves.
      // Allow pinch zoom and the onscreen keyboard to pan the page freely.
      const headerTop = viewport?.scale === 1 && viewport.height + top >= innerHeight - 1 ? Math.max(0, top) : 0;
      document.documentElement.style.setProperty("--mobile-header-top", headerTop + "px");
      dock.style.setProperty("--pip-bottom-inset", Math.max(0, bottom - visibleBottom) + "px");
      dock.style.setProperty("--pip-available-height", Math.max(0, visibleBottom - top) + "px");
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(position);
    }
    const size = new ResizeObserver(schedule);
    size.observe(footer);
    if (main.current) size.observe(main.current);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    viewport?.addEventListener("resize", schedule);
    viewport?.addEventListener("scroll", schedule);
    position();
    return () => {
      document.documentElement.style.removeProperty("--mobile-header-top");
      size.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      viewport?.removeEventListener("resize", schedule);
      viewport?.removeEventListener("scroll", schedule);
    };
  }, []);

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
