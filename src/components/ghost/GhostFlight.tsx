"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useSpring, useTransform, useVelocity } from "framer-motion";

import GhostArtwork from "./GhostArtwork";
import { attachBranch, homeBranch } from "./branchPlacement";
import PaperBranch from "./PaperBranch";
import { between, nextBranch, nextHomeFlight, type BranchShape } from "./flightChoices";

const glide = { stiffness: 135, damping: 19, mass: 0.85, restDelta: 0.15 };

export default function GhostFlight({ compact, flip = false, chirps = false, onGreet }: { compact: boolean; flip?: boolean; chirps?: boolean; onGreet: () => void }) {
  const field = useRef<HTMLDivElement>(null);
  const figure = useRef<HTMLButtonElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const lastChirp = useRef(-Infinity);
  const [branch, setBranch] = useState<BranchShape>("sprig");
  const x = useSpring(0, glide);
  const y = useSpring(0, glide);
  const speed = useVelocity(x);
  const lean = useTransform(speed, [-600, 0, 600], [-17, 0, 17]);
  const drag = useTransform(speed, [-600, 0, 600], [13, 0, -13]);
  const shadowScale = useTransform(y, [-60, 0, 60], [0.72, 1, 1.2]);

  useEffect(() => () => {
    if (audio.current) void audio.current.close().catch(() => {});
    audio.current = null;
  }, []);

  async function greet() {
    onGreet();
    if (flip && field.current && figure.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const cloth = figure.current.querySelector(".ghost-flight-float");
      const busy = cloth?.getAnimations().some(animation => animation.id === "pip-flip" && animation.playState === "running");
      if (cloth && !busy) {
        const turn = x.get() > 0 ? -1 : 1;
        const roomAbove = figure.current.getBoundingClientRect().top - field.current.getBoundingClientRect().top;
        const lift = Math.min(22, Math.max(0, roomAbove - 6));
        const tumble = cloth.animate([
          { rotate: "0deg", translate: "0 0" },
          { rotate: `${turn * -12}deg`, translate: "0 2px", offset: .14 },
          { rotate: `${turn * 165}deg`, translate: `0 -${lift}px`, offset: .49 },
          { rotate: `${turn * 352}deg`, translate: "0 -2px", offset: .86 },
          { rotate: `${turn * 360}deg`, translate: "0 0" },
        ], { duration: 780, easing: "cubic-bezier(.32,0,.3,1)" });
        tumble.id = "pip-flip";
      }
    }
    if (!chirps || performance.now() - lastChirp.current < 700 || typeof AudioContext === "undefined") return;
    lastChirp.current = performance.now();
    try {
      const context = audio.current ??= new AudioContext();
      if (context.state !== "running") await context.resume();
      if (context !== audio.current || context.state !== "running") return;
      const start = context.currentTime;
      for (const [delay, from, to] of [[0, 1900, 2850], [.105, 2550, 2100]]) {
        const at = start + delay;
        const voice = context.createOscillator();
        const volume = context.createGain();
        voice.frequency.setValueAtTime(from, at);
        voice.frequency.exponentialRampToValueAtTime(to, at + .075);
        volume.gain.setValueAtTime(.0001, at);
        volume.gain.exponentialRampToValueAtTime(.035, at + .012);
        volume.gain.exponentialRampToValueAtTime(.0001, at + .085);
        voice.connect(volume).connect(context.destination);
        voice.onended = () => { voice.disconnect(); volume.disconnect(); };
        voice.start(at);
        voice.stop(at + .09);
      }
    } catch { /* Audio can be unavailable in an embedded browser. */ }
  }

  useEffect(() => {
    if (!field.current || !figure.current) return;
    const surface = field.current;
    const body = figure.current;
    body.style.setProperty("--pip-idle-cycle", between(11, 16) + "s");
    const world = surface.closest<HTMLElement>("[data-ghost-world]") ?? surface;
    const interaction = world.id === "hero" ? surface : world;
    const eyes = body.querySelector(".guide-ghost-eyes");
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clamp = (v: number, limit: number) => Math.max(-limit, Math.min(limit, v));
    let blinkTimer: number | undefined;
    let wingTimer: number | undefined;
    let idleTimer: number | undefined;
    let maneuvers: number[] = [];
    let lastAttention = -Infinity;

    function cancelFlight() {
      maneuvers.forEach(clearTimeout);
      maneuvers = [];
      delete surface.dataset.perched;
      delete surface.dataset.flight;
    }

    function roam(bounds: DOMRect, first: boolean) {
      cancelFlight();
      const choice = nextHomeFlight(first ? "branch" : undefined);
      const anchor = choice === "branch" ? homeBranch(bounds, body) : null;
      const kind = choice === "branch" && !anchor ? "hover" : choice;
      surface.dataset.flight = kind;
      const width = Math.max(0, (bounds.width - body.offsetWidth) / 2 - 8);
      const height = Math.max(0, (bounds.height - body.offsetHeight) / 2 - 6);
      let span = width * between(.4, .72) * (Math.random() < .5 ? -1 : 1);
      const rise = Math.max(1, height * between(.4, .75));
      const pace = between(.93, 1.21);
      // Spring targets let Pip bank through a turn and respond to the pointer mid-flight.
      function waypoint(at: number, horizontal: number, vertical: number, beat = false) {
        maneuvers.push(window.setTimeout(() => {
          const target = span * horizontal;
          if (Math.abs(target - x.get()) > 4) body.dataset.facing = target > x.get() ? "right" : "left";
          x.set(target); y.set(rise * vertical);
          if (beat) fly();
        }, at * pace));
      }
      let finish = 3200;
      if (anchor) {
        setBranch(nextBranch());
        const { edge, top: birdTop } = anchor;
        const level = (birdTop - bounds.top - (bounds.height - body.offsetHeight) / 2) / rise;
        span = attachBranch(surface, edge, birdTop, body.offsetWidth, edge === 0)
          - bounds.left - (bounds.width - body.offsetWidth) / 2;
        waypoint(0, -.28, -.55, true);
        waypoint(600, .55, -.85);
        waypoint(1130, 1, level, true);
        maneuvers.push(window.setTimeout(() => { surface.dataset.perched = "landing"; }, 1060 * pace));
        maneuvers.push(window.setTimeout(() => { body.dataset.facing = edge === 0 ? "right" : "left"; }, 1660 * pace));
        finish = 4700;
      } else if (kind === "circle") {
        waypoint(0, .35, -.76, true); waypoint(530, .93, -.32);
        waypoint(1100, .64, .65); waypoint(1700, -.32, .45);
        waypoint(2300, -.57, -.47, true);
      } else if (kind === "hover") {
        waypoint(0, .55, -.75, true); waypoint(640, .65, -.48);
        waypoint(1200, .56, -.8, true); waypoint(1920, .43, -.34);
        finish = 2650;
      } else {
        waypoint(0, -.32, -.72, true); waypoint(640, .24, -.93);
        waypoint(1230, .96, .18); waypoint(2010, .42, .48);
        finish = 2650;
      }
      maneuvers.push(window.setTimeout(() => {
        cancelFlight();
        if (Math.abs(x.get()) > 4) body.dataset.facing = x.get() > 0 ? "left" : "right";
        fly(); x.set(0); y.set(0);
      }, finish * pace));
    }

    function scheduleGlide(first = false) {
      clearTimeout(idleTimer);
      if (compact || preference.matches || document.hidden) return;
      idleTimer = window.setTimeout(() => {
        const bounds = surface.getBoundingClientRect();
        if (bounds.bottom > 0 && bounds.top < innerHeight && performance.now() - lastAttention > 8000
          && !world.querySelector("input:focus, textarea:focus") && !document.querySelector("dialog[open]")) {
          roam(bounds, first);
        }
        scheduleGlide();
      }, first ? between(20000, 28000) : between(45000, 75000));
    }

    function fly() {
      if (preference.matches) return;
      body.dataset.flying = "true";
      window.clearTimeout(wingTimer);
      wingTimer = window.setTimeout(() => { delete body.dataset.flying; }, 610);
    }

    function settle(immediate = false) {
      cancelFlight();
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
      cancelFlight();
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
      if (!(event.target instanceof Node) || !body.contains(event.target)) {
        if (event.detail > 0) approach(event.clientX, event.clientY);
        return;
      }
      cancelFlight();
      lastAttention = performance.now();
      fly();
      if (flip) return;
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
    const returnHome = (event: PointerEvent) => {
      if (event.pointerType !== "touch") settle();
    };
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
    const stopBranch = () => { if (surface.dataset.flight === "branch") settle(true); };
    window.addEventListener("resize", stopBranch);
    window.addEventListener("scroll", stopBranch, { passive: true });
    scheduleGlide(true);
    interaction.addEventListener("pointermove", follow, { passive: true });
    interaction.addEventListener("pointerleave", returnHome);
    interaction.addEventListener("focusin", attend);
    surface.addEventListener("click", beckon);
    preference.addEventListener("change", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      interaction.removeEventListener("pointermove", follow);
      interaction.removeEventListener("pointerleave", returnHome);
      interaction.removeEventListener("focusin", attend);
      surface.removeEventListener("click", beckon);
      preference.removeEventListener("change", reset);
      document.removeEventListener("visibilitychange", reset);
      window.clearTimeout(idleTimer);
      resize.disconnect();
      window.removeEventListener("resize", stopBranch);
      window.removeEventListener("scroll", stopBranch);
      settle(true);
    };
  }, [compact, flip, x, y]);

  return (
    <div ref={field} className="ghost-flight">
      {!compact && <PaperBranch className="ghost-landing-twig" shape={branch} />}
      <motion.span aria-hidden="true" className="ghost-flight-shadow" style={{ x, scale: shadowScale }} />
      <motion.button ref={figure} type="button" aria-label="Call Pip over" className="ghost-flight-body" style={{ x, y, rotate: lean }} onClick={greet}>
        <span className="ghost-flight-float">
          <svg className="guide-ghost" viewBox="0 0 160 132" aria-hidden="true">
            <GhostArtwork drag={drag} />
          </svg>
        </span>
      </motion.button>
    </div>
  );
}
