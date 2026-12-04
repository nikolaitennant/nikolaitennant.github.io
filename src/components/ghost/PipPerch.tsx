"use client";

import { useEffect, useRef } from "react";
import GhostArtwork from "./GhostArtwork";
import PaperBranch from "./PaperBranch";

const approaches = ["sweep", "bank", "edge"] as const;
let lastApproach: (typeof approaches)[number] | undefined;
let lastRestOnLeft = false;
const between = (low: number, high: number) => low + Math.random() * (high - low);
const pose = (x: number, y: number, angle = 0) => `translate(${x}px, ${y}px) rotate(${angle}deg)`;

export default function PipPerch({ arrive = true }: { arrive?: boolean }) {
  const anchor = useRef<HTMLSpanElement>(null);
  const bird = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const nest = anchor.current!, el = bird.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const button = el.closest("button");
    let animation: Animation | undefined;
    let idle: number, landing: number, leaving: number, scrollPause: number;
    let lastMove = 0, lastScroll = window.scrollY, previousWasPeek = false;

    function clearFlight() {
      clearTimeout(landing); clearTimeout(leaving);
      animation?.cancel();
      delete el.dataset.motion;
      delete nest.dataset.rest;
    }
    function available() {
      const r = nest.getBoundingClientRect();
      return !reduced.matches && !document.hidden && !document.querySelector("dialog[open]")
        && !document.activeElement?.matches("input, textarea, [contenteditable=true]")
        && r.bottom > 0 && r.top < innerHeight && r.width > 0;
    }
    function play(kind: string, frames: Keyframe[], duration: number) {
      el.dataset.motion = kind;
      el.style.setProperty("--flight-duration", duration + "ms");
      animation = el.animate(frames, { duration, easing: "linear" });
      animation.onfinish = clearFlight;
      lastMove = performance.now();
    }
    function arriveOrPeek(arrival: boolean) {
      if (!available()) return;
      clearFlight();
      const bounds = nest.getBoundingClientRect();
      const spread = between(.72, 1.08);
      const dx = Math.min(innerWidth * .3, 340) * spread, dy = Math.min(innerHeight * .16, 130) * spread;
      const edge = Math.max(15, innerWidth - bounds.right + bounds.width * .48);
      if (!arrival) {
        play("peek", [
          { transform:"none" }, { transform:pose(edge, -dy * .17, -10), offset:.28 },
          { transform:pose(edge - 12, -dy * .23, 8), offset:.58 },
          { transform:pose(-7, -5, 4), offset:.86 }, { transform:"none" },
        ], between(1300, 1700));
        return;
      }
      const availableRoutes = approaches.filter(route => route !== lastApproach);
      const route = availableRoutes[Math.floor(Math.random() * availableRoutes.length)];
      lastApproach = route;
      el.dataset.approach = route;
      const fromX = route === "edge" ? edge : route === "bank" ? -dx * .48 : -dx;
      const fromY = route === "bank" ? -dy * 1.4 : -dy * .7;
      play("arrival", [
        { transform:pose(fromX, fromY, 8), opacity:0 },
        { transform:pose(fromX * .78, fromY - dy * .14, 2), opacity:1, offset:.22 },
        { transform:pose(route === "bank" ? -dx * .55 : fromX * .18, -dy * .34, -9), offset:.63 },
        { transform:pose(1, 2, -3), offset:.92 }, { transform:"none", opacity:1 },
      ], between(1200, 1650));
    }
    function visitBranch() {
      clearFlight();
      const box = nest.getBoundingClientRect();
      const left = innerWidth >= 780 && !lastRestOnLeft && Math.random() < .65;
      lastRestOnLeft = left;
      const toX = (left ? 22 : innerWidth - box.width - 20) - box.left;
      const top = Math.max(100, Math.min(innerHeight * .45, innerHeight - 150));
      const toY = between(top, Math.max(top, innerHeight * .68)) - box.top;
      const reach = Math.min(innerWidth * between(.18, .42), 365);
      const duration = between(7200, 10000);
      nest.style.setProperty("--rest-x", toX + "px");
      nest.style.setProperty("--rest-y", toY + "px");
      nest.dataset.rest = "approaching";
      play("roam", [
        { transform:"none" },
        { transform:pose(-reach * .36, -55, -13), offset:.08, easing:"ease-out" },
        { transform:pose(Math.min(toX * .55, -reach), toY * .67 - 30, 1), offset:.2, easing:"ease-in-out" },
        { transform:pose(toX + (left ? 20 : -28), toY - 17, 10), offset:.32, easing:"ease-out" },
        { transform:pose(toX, toY), offset:.38 },
        { transform:pose(toX, toY), offset:.72, easing:"ease-in" },
        { transform:pose(toX + (left ? 40 : -38), toY - 24, -13), offset:.79 },
        { transform:pose(toX * .38 - reach * .22, toY * .48, 6), offset:.9, easing:"ease-out" },
        { transform:"none" },
      ], duration);
      landing = window.setTimeout(() => { nest.dataset.rest = "landed"; }, duration * .38);
      leaving = window.setTimeout(() => { nest.dataset.rest = "leaving"; }, duration * .72);
    }
    function schedule(first = false) {
      clearTimeout(idle);
      if (!button || reduced.matches || document.hidden) return;
      idle = window.setTimeout(() => {
        if (available() && !button.matches(":hover, :focus-visible") && performance.now() - lastMove > 7000) {
          if (previousWasPeek || Math.random() < .7) { visitBranch(); previousWasPeek = false; }
          else { arriveOrPeek(false); previousWasPeek = true; }
        }
        schedule();
      }, first ? between(8500, 12900) : between(21000, 42000));
    }
    function look(event: PointerEvent) {
      if (event.pointerType === "touch" || reduced.matches) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--look-x", Math.tanh((event.clientX - r.left - r.width / 2) / 85) * 2.8 + "px");
      el.style.setProperty("--look-y", Math.tanh((event.clientY - r.top - r.height / 2) / 85) * 2.2 + "px");
    }
    function scrolled() {
      clearTimeout(scrollPause);
      scrollPause = window.setTimeout(() => {
        if (!button || el.dataset.motion || Math.abs(scrollY - lastScroll) < innerHeight * .7 || performance.now() - lastMove < 24000) return;
        lastScroll = scrollY;
        if (available() && !button.matches(":hover, :focus-visible")) { arriveOrPeek(false); previousWasPeek = true; }
      }, 900);
    }
    function reset() { clearFlight(); clearTimeout(scrollPause); schedule(true); }
    if (arrive) arriveOrPeek(true);
    schedule(true);
    window.addEventListener("scroll", scrolled, { passive:true });
    window.addEventListener("pointermove", look, { passive:true });
    window.addEventListener("resize", reset);
    document.addEventListener("visibilitychange", reset);
    reduced.addEventListener("change", reset);
    return () => {
      clearFlight(); clearTimeout(idle); clearTimeout(scrollPause);
      window.removeEventListener("scroll", scrolled);
      window.removeEventListener("pointermove", look);
      window.removeEventListener("resize", reset);
      document.removeEventListener("visibilitychange", reset);
      reduced.removeEventListener("change", reset);
    };
  }, [arrive]);

  return <span ref={anchor} aria-hidden="true" className="pip-flight-space">
    <PaperBranch className="pip-twig pip-home-twig" />
    <span className="pip-landing-site"><PaperBranch className="pip-twig" /></span>
    <span className="pip-perch" ref={bird}><svg className="visit-character" viewBox="0 0 160 132"><GhostArtwork /></svg></span>
  </span>;
}
