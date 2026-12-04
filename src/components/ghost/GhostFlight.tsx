"use client";

import { useEffect, useRef } from "react";
import { motion, useSpring, useTransform, useVelocity } from "framer-motion";

import GhostArtwork from "./GhostArtwork";
import PaperBranch from "./PaperBranch";

const glide = { stiffness: 135, damping: 19, mass: 0.85, restDelta: 0.15 };

export default function GhostFlight({ compact, onGreet }: { compact: boolean; onGreet: () => void }) {
  const field = useRef<HTMLButtonElement>(null);
  const figure = useRef<HTMLSpanElement>(null);
  const x = useSpring(0, glide);
  const y = useSpring(0, glide);
  const speed = useVelocity(x);
  const lean = useTransform(speed, [-600, 0, 600], [-17, 0, 17]);
  const drag = useTransform(speed, [-600, 0, 600], [13, 0, -13]);
  const shadowScale = useTransform(y, [-60, 0, 60], [0.72, 1, 1.2]);

  useEffect(() => {
    if (!field.current || !figure.current) return;
    const surface = field.current;
    const body = figure.current;
    const world = surface.closest<HTMLElement>("[data-ghost-world]") ?? surface;
    const eyes = body.querySelector(".guide-ghost-eyes");
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clamp = (v: number, limit: number) => Math.max(-limit, Math.min(limit, v));
    let blinkTimer: number | undefined;
    let wingTimer: number | undefined;
    let idleTimer: number | undefined;
    let landTimer: number | undefined;
    let returnTimer: number | undefined;
    let lastAttention = performance.now();

    function leaveBranch() {
      clearTimeout(landTimer);
      clearTimeout(returnTimer);
      delete surface.dataset.perched;
    }

    function scheduleGlide(first = false) {
      clearTimeout(idleTimer);
      if (compact || preference.matches || document.hidden) return;
      idleTimer = window.setTimeout(() => {
        const bounds = surface.getBoundingClientRect();
        if (bounds.bottom > 0 && bounds.top < innerHeight && performance.now() - lastAttention > 6000
          && !world.querySelector("input:focus, textarea:focus") && !document.querySelector("dialog[open]")) {
          const range = Math.max(0, (bounds.width - body.offsetWidth) / 2 - 8);
          const perchX = (Math.random() > .5 ? 1 : -1) * range * (.48 + Math.random() * .45);
          const perchY = Math.max(0, (bounds.height - body.offsetHeight) / 2) * .5;
          surface.style.setProperty("--landing-x", (perchX - body.offsetWidth * .14) + "px");
          surface.style.setProperty("--landing-y", (perchY + body.offsetWidth * .21) + "px");
          surface.dataset.perched = "approaching";
          body.dataset.facing = perchX < 0 ? "right" : "left";
          x.set(-perchX * .37); y.set(-Math.max(9,perchY)); fly();
          landTimer = window.setTimeout(() => {
            body.dataset.facing = perchX < 0 ? "left" : "right";
            x.set(perchX); y.set(perchY); fly(); surface.dataset.perched = "landing";
          }, 730);
          returnTimer = window.setTimeout(() => { leaveBranch(); fly(); x.set(0); y.set(0); }, 4600 + Math.random() * 2100);
        }
        scheduleGlide();
      }, first ? 8500 + Math.random() * 4000 : 19000 + Math.random() * 17000);
    }

    function fly() {
      if (preference.matches) return;
      body.dataset.flying = "true";
      window.clearTimeout(wingTimer);
      wingTimer = window.setTimeout(() => { delete body.dataset.flying; }, 610);
    }

    function settle(immediate = false) {
      leaveBranch();
      window.clearTimeout(blinkTimer);
      window.clearTimeout(wingTimer);
      delete body.dataset.flying;
      delete body.dataset.facing;
      if (immediate || preference.matches) { x.jump(0); y.jump(0); }
      else { x.set(0); y.set(0); }
      surface.style.removeProperty("--look-x");
      surface.style.removeProperty("--look-y");
    }

    function approach(clientX: number, clientY: number) {
      if (preference.matches) return;
      lastAttention = performance.now();
      leaveBranch();
      const bounds = surface.getBoundingClientRect();
      const dx = clientX - (bounds.left + bounds.width / 2);
      const dy = clientY - (bounds.top + bounds.height / 2);
      const lead = dx - x.get();
      if (Math.abs(lead) > 17) body.dataset.facing = lead > 0 ? "right" : "left";
      const rangeX = Math.max(0, (bounds.width - body.offsetWidth) / 2 - 7);
      const rangeY = Math.max(0, (bounds.height - body.offsetHeight) / 2 - 7);
      if (Math.hypot(clamp(dx * .91, rangeX) - x.get(), clamp(dy * .88, rangeY) - y.get()) > 16) fly();
      surface.style.setProperty("--look-x", `${(body.dataset.facing === "right" ? -1 : 1) * 6.5 * Math.tanh(lead / 60)}px`);
      surface.style.setProperty("--look-y", `${4.8 * Math.tanh((dy - y.get()) / 50)}px`);
      x.set(clamp(dx * 0.91, rangeX));
      y.set(clamp(dy * 0.88, rangeY));
      window.clearTimeout(blinkTimer);
      blinkTimer = window.setTimeout(() => {
        eyes?.animate([{ transform: "scaleY(1)" }, { transform: "scaleY(0.09)" }, { transform: "scaleY(1)" }], { duration: 190, easing: "ease-in-out" });
      }, 950);
    }

    function follow(event: PointerEvent) {
      if (event.isPrimary && event.pointerType !== "touch") approach(event.clientX, event.clientY);
    }
    function beckon(event: MouseEvent) {
      if (preference.matches) return;
      if (event.detail > 0) approach(event.clientX, event.clientY);
      fly();
      const turn = x.get() > 0 ? -1 : 1;
      const cloth = body.querySelector(".ghost-flight-float");
      cloth?.getAnimations().filter(animation => animation.id === "pip-hop").forEach(animation => animation.cancel());
      const hop = cloth?.animate([
        { translate: "0 0", rotate: "0deg" },
        { translate: `${turn * 11}px -16px`, rotate: `${turn * 8}deg`, offset: 0.38 },
        { translate: `${turn * 3}px 2px`, rotate: `${turn * -3}deg`, offset: 0.77 },
        { translate: "0 0", rotate: "0deg" },
      ], { duration: 560, easing: "ease-in-out" });
      if (hop) hop.id = "pip-hop";
    }
    function attend(event: FocusEvent) {
      if (!(event.target instanceof HTMLElement) || !event.target.matches(":focus-visible")) return;
      const bounds = event.target.getBoundingClientRect();
      approach(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
    }
    const returnHome = () => settle();
    const reset = () => { settle(true); scheduleGlide(true); };
    let width = surface.clientWidth;
    let height = surface.clientHeight;
    const resize = new ResizeObserver(() => {
      if (surface.clientWidth === width && surface.clientHeight === height) return;
      width = surface.clientWidth;
      height = surface.clientHeight;
      reset();
    });
    resize.observe(surface);
    scheduleGlide(true);
    world.addEventListener("pointermove", follow, { passive: true });
    world.addEventListener("pointerleave", returnHome);
    world.addEventListener("focusin", attend);
    surface.addEventListener("click", beckon);
    preference.addEventListener("change", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      world.removeEventListener("pointermove", follow);
      world.removeEventListener("pointerleave", returnHome);
      world.removeEventListener("focusin", attend);
      surface.removeEventListener("click", beckon);
      preference.removeEventListener("change", reset);
      document.removeEventListener("visibilitychange", reset);
      window.clearTimeout(idleTimer);
      resize.disconnect();
      settle(true);
    };
  }, [compact, x, y]);

  return (
    <button ref={field} type="button" className="ghost-flight" aria-label="Call Pip over" onClick={onGreet}>
      {!compact && <PaperBranch className="ghost-landing-twig" />}
      <motion.span aria-hidden="true" className="ghost-flight-shadow" style={{ x, scale: shadowScale }} />
      <motion.span ref={figure} aria-hidden="true" className="ghost-flight-body" style={{ x, y, rotate: lean }}>
        <span className="ghost-flight-float">
          <svg className="guide-ghost" viewBox="0 0 160 132" aria-hidden="true">
            <GhostArtwork drag={drag} />
          </svg>
        </span>
      </motion.span>
    </button>
  );
}
