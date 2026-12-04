"use client";

import { useEffect, useRef } from "react";
import GhostArtwork from "./GhostArtwork";

const approaches = ["sweep", "bank", "edge"] as const;
let lastApproach: (typeof approaches)[number] | undefined;
let lastPointer: { x: number; y: number } | undefined;

export default function PipPerch({ arrive = true }: { arrive?: boolean }) {
  const bird = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = bird.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let animation: Animation | undefined;
    let timer: number | undefined;
    let idlePeek: number | undefined;
    let lastScroll = window.scrollY;
    let lastMove = performance.now();

    function fly(kind: "arrival" | "peek") {
      if (!el || reduced.matches || document.hidden || document.querySelector("dialog[open]")) return;
      const box = el.getBoundingClientRect();
      if (box.bottom <= 0 || box.top >= window.innerHeight || box.width === 0) return;
      animation?.cancel();
      const narrow = window.innerWidth < 640;
      const available = approaches.filter(route => route !== lastApproach);
      const route = available[Math.floor(Math.random() * available.length)];
      const spread = .72 + Math.random() * .36;
      const dx = Math.min(window.innerWidth * (narrow ? .31 : .32), 380) * spread;
      const dy = Math.min(window.innerHeight * (narrow ? .12 : .19), 145) * spread;
      const edge = Math.max(18, window.innerWidth - box.right + box.width * .64);
      const fromX = route === "edge" ? edge : route === "bank" ? -dx * .47 : -dx;
      const fromY = route === "bank" ? -dy * 1.5 : route === "edge" ? -dy * .42 : -dy * .8;
      const lift = lastPointer && lastPointer.y < box.top ? 1.18 : .88;
      const pose = (x: number, y: number, angle: number) => "translate(" + x + "px, " + y + "px) rotate(" + angle + "deg)";
      const frames: Keyframe[] = kind === "arrival" ? [
        { transform: pose(fromX, fromY, route === "edge" ? -8 : 7), opacity: 0 },
        { transform: pose(fromX * .76, fromY * lift - dy * .18, 2), opacity: 1, offset: .25 },
        { transform: pose(route === "bank" ? -dx * .55 : fromX * .19, -dy * .36, route === "bank" ? -14 : 9), offset: .64 },
        { transform: pose(1, 2, -4), offset: .91 }, { transform: "none", opacity: 1 },
      ] : [
        { transform: "none" }, { transform: pose(edge, -dy * .15, -8), offset:.28 },
        { transform: pose(edge - 10, -dy * .21, 8), offset:.55 },
        { transform: pose(-6, -5, 4), offset:.87 }, { transform:"none" },
      ];
      el.dataset.motion = kind;
      if (kind === "arrival") {
        lastApproach = route;
        el.dataset.approach = route;
      }
      const duration = kind === "arrival" ? 1000 + Math.min(500, Math.abs(fromX)) + Math.random() * 220 : 1200 + Math.random() * 420;
      el.style.setProperty("--flight-duration", duration + "ms");
      animation = el.animate(frames, { duration, easing: "ease-in-out" });
      animation.onfinish = () => { delete el.dataset.motion; };
      lastMove = performance.now();
    }
    function track(event: PointerEvent) {
      if (!el || event.pointerType === "touch" || reduced.matches) return;
      lastPointer = { x:event.clientX, y:event.clientY };
      const r = el.getBoundingClientRect();
      const dx = event.clientX - r.left - r.width / 2, dy = event.clientY - r.top - r.height / 2;
      el.style.setProperty("--look-x", (Math.tanh(dx / 85) * 2.8) + "px");
      el.style.setProperty("--look-y", (Math.tanh(dy / 85) * 2.2) + "px");
    }
    function settled() {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (Math.abs(window.scrollY - lastScroll) < window.innerHeight * .42 || performance.now() - lastMove < 15000) return;
        lastScroll = window.scrollY;
        fly("peek");
      }, 850);
    }
    function stop() {
      clearTimeout(timer);
      clearTimeout(idlePeek);
      animation?.cancel();
      if (el) delete el.dataset.motion;
    }
    if (arrive) {
      fly("arrival");
      idlePeek = window.setTimeout(() => {
        if (!el.closest("button")?.matches(":hover, :focus-visible") && performance.now() - lastMove > 8500) fly("peek");
      }, 9000 + Math.random() * 3500);
    }
    window.addEventListener("scroll", settled, { passive: true });
    window.addEventListener("pointermove", track, { passive: true });
    reduced.addEventListener("change", stop);
    document.addEventListener("visibilitychange", stop);
    return () => {
      stop();
      window.removeEventListener("scroll", settled);
      window.removeEventListener("pointermove", track);
      reduced.removeEventListener("change", stop);
      document.removeEventListener("visibilitychange", stop);
    };
  }, [arrive]);

  return <span className="pip-perch" aria-hidden="true" ref={bird}><svg className="visit-character" viewBox="0 0 160 132"><GhostArtwork /></svg></span>;
}
