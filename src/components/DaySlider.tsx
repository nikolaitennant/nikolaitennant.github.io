"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import PlaybackSpeed, { type SpeedProps } from "./PlaybackSpeed";

type Frame = { src: string; time: string; label: string };

const SECONDS_PER_FRAME = 1.7;

// A day at one scene, rendered by the app. It plays through the day while it is on screen;
// dragging the slider or pressing pause stops it, and reduced motion never starts it.
export default function DaySlider({ frames, label, start = 0, startPaused = false, suspended = false, onInteract, speed, onSpeed }: SpeedProps & {
  frames: Frame[]; label: string; start?: number; startPaused?: boolean; suspended?: boolean; onInteract?: () => void;
}) {
  const [position, setPosition] = useState(start);
  const [playing, setPlaying] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const stopped = useRef(startPaused);
  const last = frames.length - 1;

  useEffect(() => {
    const element = stage.current;
    if (!element || suspended) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduce = () => { if (motion.matches) setPlaying(false); };
    motion.addEventListener("change", reduce);
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.intersectionRatio >= 0.35;
      if (!visible || (!stopped.current && !motion.matches)) setPlaying(visible);
    }, { threshold: 0.35 });
    observer.observe(element);
    return () => { observer.disconnect(); motion.removeEventListener("change", reduce); };
  }, [suspended]);

  useEffect(() => {
    if (suspended) { stopped.current = true; setPlaying(false); }
  }, [suspended]);

  useEffect(() => {
    if (!playing) return;
    let request = 0;
    let previous = performance.now();
    const tick = (now: number) => {
      const step = Math.min(0.1, (now - previous) / 1000) * speed / SECONDS_PER_FRAME;
      previous = now;
      if (!document.hidden) setPosition((value) => (value + step >= last ? 0 : value + step));
      request = requestAnimationFrame(tick);
    };
    request = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(request);
  }, [playing, last, speed]);

  const index = Math.min(Math.floor(position), last);
  const fraction = position - index;
  const blend = fraction * fraction * (3 - 2 * fraction);
  const shown = frames[Math.round(position)];
  const stop = () => { stopped.current = true; setPlaying(false); };
  const scrub = (value: number) => {
    onInteract?.();
    stop();
    setPosition(Math.max(0, Math.min(last, value)));
  };

  return (
    <div className="day-slider">
      <div ref={stage} className="day-slider-stage" role="img" aria-label={label}>
        {frames.map((frame, i) => (
          <Image key={frame.src} src={frame.src} alt="" fill sizes="(max-width: 699px) 92vw, 34rem"
            style={{ opacity: i === index ? 1 : i === index + 1 ? blend : 0, zIndex: i === index + 1 ? 2 : i === index ? 1 : 0 }} />
        ))}
      </div>
      <div className="day-slider-controls">
        <button type="button" onClick={() => { onInteract?.(); if (playing) stop(); else { stopped.current = false; setPlaying(true); } }}
          aria-label={playing ? "Pause the day" : "Play the day"}>
          {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
        </button>
        <input type="range" min={0} max={last} step={0.01} value={position} aria-label="Time of day"
          aria-valuetext={`${shown.time}, ${shown.label}`}
          onKeyDown={(event) => {
            const key = event.key;
            const forward = key === "ArrowRight" || key === "ArrowUp";
            if (!forward && key !== "ArrowLeft" && key !== "ArrowDown") return;
            event.preventDefault();
            event.stopPropagation();
            scrub(forward ? Math.floor(position) + 1 : Math.ceil(position) - 1);
          }}
          onChange={(event) => scrub(Number(event.target.value))} />
        <PlaybackSpeed speed={speed} onSpeed={onSpeed} />
        <output aria-hidden="true"><span>{shown.time}</span> {shown.label}</output>
      </div>
    </div>
  );
}
