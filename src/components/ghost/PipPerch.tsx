"use client";

import { useLayoutEffect, useRef, useState } from "react";
import GhostArtwork from "./GhostArtwork";
import { attachBranch, findBranch, photoEdgeVisible } from "./branchPlacement";
import PaperBranch from "./PaperBranch";
import { between, nextArrival, nextBranch, nextChapterFlight, type BranchShape } from "./flightChoices";
import { compactPip } from "./pipLayout";

let lastRestOnLeft = false;
const pose = (x: number, y: number, angle = 0) => `translate(${x}px, ${y}px) rotate(${angle}deg)`;

function alongCurve(path: string, start: number, end: number, arrival = false): Keyframe[] {
  const curve = document.createElementNS("http://www.w3.org/2000/svg", "path");
  curve.setAttribute("d", path);
  const length = curve.getTotalLength();
  return Array.from({ length: 37 }, (_, index) => {
    const t = index / 36;
    // An arriving bird is already in flight. Ease to a stop only at the perch.
    const progress = arrival ? t + t * t * (1 - t) : (1 - Math.cos(Math.PI * t)) * .5;
    const distance = progress * length;
    const p = curve.getPointAtLength(distance);
    const before = curve.getPointAtLength(Math.max(0, distance - 2));
    const after = curve.getPointAtLength(Math.min(length, distance + 2));
    const dx = after.x - before.x, dy = after.y - before.y;
    const roll = 14 * Math.tanh(dy / 2.5) * (dx > 0 ? 1 : -1);
    const facing = dx > 0 && (!arrival || t < .96) ? -1 : 1;
    return { offset: start + t * (end - start), transform: pose(p.x, p.y, roll) + " scaleX(" + facing + ")" };
  });
}

export default function PipPerch({ arrive = true, reading = false }: { arrive?: boolean; reading?: boolean }) {
  const anchor = useRef<HTMLSpanElement>(null);
  const bird = useRef<HTMLSpanElement>(null);
  const [branch, setBranch] = useState<BranchShape>("sprig");

  useLayoutEffect(() => {
    const nest = anchor.current!, el = bird.current!;
    el.style.setProperty("--pip-idle-cycle", between(11, 16) + "s");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const compact = matchMedia(compactPip);
    const button = el.closest("button");
    let animation: Animation | undefined;
    let watch = 0;
    let idle: number, landing: number, leaving: number;
    let lastMove = 0;

    function clearFlight() {
      clearTimeout(landing); clearTimeout(leaving);
      cancelAnimationFrame(watch);
      animation?.cancel();
      delete el.dataset.motion;
      delete nest.dataset.rest;
      delete nest.dataset.destination;
    }
    function available() {
      if (button && compact.matches) return false;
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
      const choice = nextArrival();
      const route = choice === "far-left" && compact.matches ? "sweep" : choice;
      el.dataset.approach = route;
      if (route === "bank" || route === "far-left") {
        const across = route === "far-left";
        const run = across ? bounds.right + 10 : dx * .58;
        const rise = across ? Math.min(bounds.top * .48, innerHeight * .38) : dy * 1.4;
        // Both curves move steadily to the right and level out at touchdown.
        const path = across
          ? `M${-run} ${-rise} C${-run * .74} ${-rise * 1.22} ${-run * .31} 0 0 0`
          : `M${-run} ${-rise} C${-run * .88} ${-rise * .48} ${-run * .62} 0 0 0`;
        const frames = alongCurve(path, 0, 1, true);
        if (!across) {
          frames[0].opacity = 0;
          frames[6].opacity = 1;
        }
        play("arrival", frames, across ? Math.min(3200, 1250 + run * .8) : between(1200, 1650));
        return;
      }
      const fromX = route === "edge" ? edge : -dx;
      const fromY = -dy * .7;
      play("arrival", [
        { transform:pose(fromX, fromY, 8), opacity:0 },
        { transform:pose(fromX * .78, fromY - dy * .14, 2), opacity:1, offset:.22 },
        { transform:pose(fromX * .18, -dy * .34, -9), offset:.63 },
        { transform:pose(1, 2, -3), offset:.92 }, { transform:"none", opacity:1 },
      ], between(1200, 1650));
    }
    function explore(first: boolean) {
      clearFlight();
      const box = nest.getBoundingClientRect();
      const kind = nextChapterFlight(first ? "branch" : undefined);
      if (kind === "peek") { arriveOrPeek(false); return; }
      let left = Math.random() < (lastRestOnLeft ? .2 : .82);
      lastRestOnLeft = left;
      let toX: number, toY: number;
      const reach = Math.min(innerWidth * between(.22, .48), 430);
      const lift = Math.min(innerHeight * between(.08, .18), 120);
      // All control points stay inside the viewport, including on narrow screens.
      function point(x: number, y: number) {
        const px = Math.max(6 - box.left, Math.min(innerWidth - box.right - 6, x));
        const py = Math.max(72 - box.top, Math.min(innerHeight - box.bottom - 6, y));
        return px.toFixed(1) + " " + py.toFixed(1);
      }
      function flyPast(route: "circle" | "sweep") {
        const high = innerHeight * between(.27, .48) - box.top;
        const far = (innerWidth - box.width) * between(.12, .43) - box.left;
        const near = (innerWidth - box.width) * between(.55, .88) - box.left;
        const path = route === "circle"
          ? "M0 0 C" + point(-reach * .12, -lift) + " " + point(far, high + lift) + " " + point(far, high) + " S" + point(near, high - lift) + " " + point(near, high + lift * .2) + " S" + point(far, high + lift * 1.2) + " 0 0"
          : "M0 0 C" + point(-reach * .6, lift * .1) + " " + point(near, high - lift) + " " + point(far, high) + " S" + point(-reach * .7, -lift * .3) + " 0 0";
        const frames = alongCurve(path, 0, 1);
        frames[0].transform = frames[frames.length - 1].transform = "none";
        play(route, frames, between(3200, 4600));
      }
      if (kind === "sweep" || kind === "circle") { flyPast(kind); return; }
      let support: HTMLElement | null;
      let checkEdge: (() => boolean) | undefined;
      if (kind === "ledge") {
        const ledges = Array.from(document.querySelectorAll<HTMLElement>("main figure img, main .cv-entry, main .skill-examples > section, main .map-station + .map-station, main .work-index, main hr"))
          .filter(item => {
            const r = item.getBoundingClientRect();
            return r.width >= box.width + 24 && r.top > 90 + box.height && r.top < innerHeight * .84 && r.right > 70 && r.left < innerWidth - 70
              && item.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) !== false;
          });
        support = ledges[Math.floor(Math.random() * ledges.length)];
        if (!support) { flyPast("sweep"); return; }
        const ledge = support.getBoundingClientRect();
        toX = Math.max(8, Math.min(innerWidth - box.width - 8, ledge.left + ledge.width * between(.15, .82) - box.width / 2)) - box.left;
        toY = ledge.top - box.height * .8 - box.top;
      } else {
        const anchor = findBranch(box.width, left);
        if (!anchor) { flyPast("sweep"); return; }
        const { root, top, right, photo } = anchor;
        left = right;
        toX = attachBranch(nest, root, top, box.width, right) - box.left;
        toY = top - box.top;
        setBranch(nextBranch());
        support = photo;
        if (photo) checkEdge = () => photoEdgeVisible(photo, root, top + box.width * .84, right);
      }
      const initial = support?.getBoundingClientRect();
      function checkAnchor() {
        const current = nest.getBoundingClientRect();
        const r = support?.getBoundingClientRect();
        if (current.left !== box.left || current.top !== box.top || current.width !== box.width ||
            (initial && r && (initial.left !== r.left || initial.right !== r.right ||
              initial.top !== r.top || initial.bottom !== r.bottom)) ||
            (checkEdge ? !checkEdge() : support?.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) === false)) {
          clearFlight();
          return;
        }
        watch = requestAnimationFrame(checkAnchor);
      }
      watch = requestAnimationFrame(checkAnchor);
      nest.dataset.destination = kind;
      const duration = between(5700, 8000);
      nest.dataset.rest = "approaching";
      const destination = point(toX, toY);
      const inbound = alongCurve("M0 0 C" + point(-reach, -lift) + " " + point(toX + (left ? reach * .3 : -reach), toY - lift) + " " + destination, 0, .38);
      const outbound = alongCurve("M" + destination + " C" + point(toX + (left ? reach * .5 : -reach), toY - lift) + " " + point(-reach * .22, toY * .36) + " 0 0", .72, 1);
      inbound[0].transform = outbound[outbound.length - 1].transform = "none";
      const resting = pose(toX, toY) + (left ? " scaleX(-1)" : "");
      inbound[inbound.length - 1].transform = outbound[0].transform = resting;
      play(kind, [...inbound, ...outbound], duration);
      landing = window.setTimeout(() => { nest.dataset.rest = "landed"; }, duration * .38);
      leaving = window.setTimeout(() => { nest.dataset.rest = "leaving"; }, duration * .72);
    }
    function schedule(first = false) {
      clearTimeout(idle);
      // Reading pages get the same arrival, then stay quiet.
      if (!button || reading || compact.matches || reduced.matches || document.hidden) return;
      idle = window.setTimeout(() => {
        if (available() && !button.matches(":hover, :focus-visible") && performance.now() - lastMove > 7000) {
          explore(first);
        }
        schedule();
      }, first ? between(25000, 35000) : between(50000, 80000));
    }
    function look(event: PointerEvent) {
      if (event.pointerType === "touch" || reduced.matches) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--look-x", Math.tanh((event.clientX - r.left - r.width / 2) / 85) * 2.8 + "px");
      el.style.setProperty("--look-y", Math.tanh((event.clientY - r.top - r.height / 2) / 85) * 2.2 + "px");
    }
    function scrolled() {
      if (nest.dataset.destination) clearFlight();
      lastMove = performance.now();
    }
    function reset() { clearFlight(); schedule(true); }
    if (arrive) arriveOrPeek(true);
    delete nest.dataset.pending;
    schedule(true);
    window.addEventListener("scroll", scrolled, { passive:true });
    window.addEventListener("pointermove", look, { passive:true });
    window.addEventListener("resize", reset);
    document.addEventListener("visibilitychange", reset);
    reduced.addEventListener("change", reset);
    compact.addEventListener("change", reset);
    return () => {
      clearFlight(); clearTimeout(idle);
      window.removeEventListener("scroll", scrolled);
      window.removeEventListener("pointermove", look);
      window.removeEventListener("resize", reset);
      document.removeEventListener("visibilitychange", reset);
      reduced.removeEventListener("change", reset);
      compact.removeEventListener("change", reset);
    };
  }, [arrive, reading]);

  return <span ref={anchor} aria-hidden="true" className="pip-flight-space" data-pending={arrive ? "" : undefined}>
    <span className="pip-landing-site"><PaperBranch className="pip-twig" shape={branch} /></span>
    <span className="pip-perch" ref={bird}><svg className="visit-character" viewBox="0 0 160 132"><GhostArtwork /></svg></span>
  </span>;
}
