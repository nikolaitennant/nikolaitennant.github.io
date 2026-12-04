"use client";

import { useEffect, useRef, type PointerEvent } from "react";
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
  const touchStart = useRef<{ id: number; x: number; y: number } | undefined>(undefined);
  const swipeDirection = useRef(0);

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

    swipeDirection.current = direction;
    router.push(destination.href);
  }

  return (
    <MotionConfig reducedMotion="user">
      <GhostConversationProvider>
        <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[1100] focus:bg-background focus:p-3" href="#main-content">
          Skip to content
        </a>
        <Nav index={index} onStep={direction => { swipeDirection.current = direction; }} />
        <main
          ref={main}
          id="main-content"
          tabIndex={-1}
          className={showChapters ? "chapter-swipe-surface" : undefined}
          onPointerDown={startSwipe}
          onPointerUp={endSwipe}
          onPointerCancel={() => { touchStart.current = undefined; }}
        >
          {children}
        </main>
        <div className="companion-position"><GhostVisit /></div>
        <Footer closing={pathname === "/contact/"} />
      </GhostConversationProvider>
    </MotionConfig>
  );
}
