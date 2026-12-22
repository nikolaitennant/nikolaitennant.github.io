"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronsLeftRight, Film, Image as Photo, Pause, Play } from "lucide-react";
import { landscapePage } from "@/data/landscapeFacts";
import styles from "./landscapes.module.css";

const preview = landscapePage + "preview/";
const scenes = [
  { id: "pyrenees", kind: "photo", name: "Pyrenees", original: "pyrenees-original.jpg", file: "pyrenees-day", minute: 1260, label: "Damien Dufour’s photograph of mist in the French Pyrenees beside my wallpaper as the light changes" },
  { id: "dunes", kind: "photo", name: "Namib dunes", original: "namib-original.jpg", file: "namib-day", minute: 1380, label: "The original Namib dunes photograph beside my wallpaper with moving sunlight, moon and stars" },
  { id: "tea", kind: "video", name: "Sunset flight", file: "tea-light", minute: 1275, label: "A flight over the tea gardens with adjustable light" },
  { id: "kelp", kind: "video", name: "Kelp forest", file: "kelp-light", minute: 280, label: "Fish swimming through a Pacific kelp forest in two kinds of light" },
  { id: "acadia", kind: "video", name: "Acadia", file: "acadia-pair", minute: 0, label: "Waves in Acadia in daylight and moonlight" },
] as const;

type Scene = typeof scenes[number];
type Selection = { scene: Scene; play: boolean };
const anchorFor = (id: Scene["id"]) => id === "acadia" ? "moonlight" : id;
const clock = (minute: number) => [Math.floor(minute / 60), minute % 60].map(n => String(n).padStart(2, "0")).join(":");
const daySeconds = 8;

// Each frame holds the original alongside the same instant rendered at
// several hours. Changing the clock blends exposures without seeking the film.
// Tea and kelp are a 2×2 sheet [original, sunset / noon, night]. Acadia
// carries the source above the moonlit version of the very same waves.
function drawFilm(source: HTMLVideoElement | HTMLImageElement | HTMLCanvasElement, coast: boolean, minute: number,
  left: HTMLCanvasElement, right: HTMLCanvasElement, updateOriginal: boolean) {
  const a = left.getContext("2d"), b = right.getContext("2d");
  if (!a || !b) return;
  const w = left.width, h = left.height;
  if (updateOriginal) a.drawImage(source, 0, 0, w, h, 0, 0, w, h);
  const fade = (start: number, end: number) => Math.max(0, Math.min(1, (minute - start) / (end - start)));
  const sunset = minute < 720 ? 1 - fade(280, 400) : fade(1160, 1275);
  const night = minute < 720 ? 1 - fade(205, 280) : fade(1275, 1360);
  if (coast) {
    b.drawImage(left, 0, 0);
    b.globalAlpha = minute < 720 ? 1 - fade(205, 345) : fade(1200, 1360);
    b.drawImage(source, 0, h, w, h, 0, 0, w, h);
  } else {
    b.drawImage(source, 0, h, w, h, 0, 0, w, h);
    if (sunset > 0) {
      b.globalAlpha = sunset;
      b.drawImage(source, w, 0, w, h, 0, 0, w, h);
    }
    if (night > 0) {
      b.globalAlpha = night;
      b.drawImage(source, w, h, w, h, 0, 0, w, h);
    }
  }
  b.globalAlpha = 1;
}

function Comparison({ selection, split, setSplit, held, compact = false }: {
  compact?: boolean;
  selection: Selection; split: number; setSplit: (value: number) => void; held: { current: number | null };
}) {
  const { scene } = selection;
  const film = scene.kind === "video";
  const coast = scene.id === "acadia";
  const file = preview + scene.file;
  const video = useRef<HTMLVideoElement>(null);
  const frozen = useRef<HTMLCanvasElement | null>(null);
  const poster = useRef<HTMLImageElement>(null);
  const original = useRef<HTMLCanvasElement>(null);
  const result = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ id: number; x: number; moved: boolean; handle: boolean } | null>(null);
  const [minute, setMinute] = useState<number>(held.current ?? scene.minute);
  const hour = useRef(minute);
  const restartDay = useRef(false);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const showDay = !film && started && !failed;
  const stamp = clock(minute);
  const dimensions = coast ? { width: 1280, height: 720 } : { width: 960, height: 540 };

  function paintFilm(updateOriginal = true) {
    const el = video.current;
    const source = el && el.readyState >= 2 ? el : poster.current;
    if (!source || !original.current || !result.current) return;
    if (source instanceof HTMLImageElement && !source.naturalWidth) return;
    // A decoder may finish presenting one more frame after pause. Keep a
    // single frame for all lighting adjustments until playback resumes.
    if (source instanceof HTMLVideoElement && source.paused && !frozen.current) {
      const still = document.createElement("canvas");
      still.width = source.videoWidth;
      still.height = source.videoHeight;
      still.getContext("2d")!.drawImage(source, 0, 0);
      frozen.current = still;
    }
    drawFilm(frozen.current ?? source, coast, hour.current, original.current, result.current, updateOriginal);
  }

  function play() {
    const el = video.current!;
    // Play the full eight seconds after a caption shortcut. A manual seek resumes where the user stopped.
    if (!film && (!started || restartDay.current || el.ended || el.currentTime >= daySeconds - 0.02)) el.currentTime = 0;
    restartDay.current = false;
    el.play().catch(error => { if (error.name !== "AbortError") setFailed(true); });
  }
  function toggle() {
    if (video.current!.paused) play();
    else {
      video.current!.pause();
      if (film) paintFilm();
    }
  }

  function showHour(value: number) {
    const el = video.current!;
    el.pause();
    // Seeking to midnight on an untouched player is a seek to its
    // initial position. Explicitly load it even if the position is zero.
    if (el.preload === "none") {
      el.preload = "auto";
      if (!el.readyState) el.load();
    }
    el.currentTime = value * daySeconds / 1440;
  }

  useEffect(() => {
    const el = video.current!;
    let frame = 0;
    // A 24 or 30 fps film can span several display refreshes. Redraw the
    // two canvases once per new video frame. The clock still responds to input.
    const followFilm = film && typeof el.requestVideoFrameCallback === "function";
    const stop = () => {
      if (followFilm) el.cancelVideoFrameCallback(frame);
      else cancelAnimationFrame(frame);
    };
    function tick() {
      if (film) paintFilm();
      else if (!el.paused && !el.seeking) {
        const value = Math.min(1439, Math.floor(el.currentTime * 1440 / daySeconds));
        hour.current = value;
        setMinute(value);
      }
      if (!el.paused) frame = followFilm ? el.requestVideoFrameCallback(tick) : requestAnimationFrame(tick);
    }
    const start = () => { stop(); tick(); };
    const hide = () => { if (document.hidden) el.pause(); };
    el.addEventListener("playing", start);
    el.addEventListener("pause", stop);
    document.addEventListener("visibilitychange", hide);
    const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) el.pause(); });
    observer.observe(el.parentElement!);
    if (film) paintFilm();
    else if (held.current !== null) showHour(held.current);
    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", hide);
      el.removeEventListener("playing", start);
      el.removeEventListener("pause", stop);
      el.pause();
    };
  }, [film, held]);

  // Only an explicit selection starts a film. A shared link opens on its poster.
  useEffect(() => {
    if (selection.play) play();
  }, [selection]);

  function chooseTime(value: number, fromCaption = false) {
    restartDay.current = fromCaption;
    held.current = hour.current = value;
    setMinute(value);
    if (film) {
      paintFilm(false);
    } else {
      showHour(value);
    }
  }

  return <>
    <div className={styles.stage} data-no-swipe="" data-scene={scene.id} style={{ "--split": split + "%" } as CSSProperties}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        const handle = (event.target as Element).closest("." + styles.handle) !== null;
        drag.current = { id: event.pointerId, x: event.clientX, moved: false, handle };
      }}
      onPointerMove={event => {
        const start = drag.current;
        if (!start || start.id !== event.pointerId || (!start.moved && Math.abs(start.x - event.clientX) < 5)) return;
        start.moved = true;
        const rect = event.currentTarget.getBoundingClientRect();
        setSplit(Math.max(0, Math.min(100, Math.round(100 * (event.clientX - rect.left) / rect.width))));
      }}
      onPointerUp={event => {
        const start = drag.current;
        if (start?.id !== event.pointerId) return;
        drag.current = null;
        if (!start.moved && !start.handle && !failed) toggle();
      }}
      onLostPointerCapture={() => { drag.current = null; }}>
      {/* Keep the two halves disjoint. Full-width stills can bleed through the
          composited video along its rounded edges at fractional zoom. */}
      <div className={styles.layer} aria-hidden="true" style={{ clipPath: "inset(0 calc(100% - var(--split)) 0 0)" }}>
        {film ? <><img ref={poster} hidden alt="" src={file + ".jpg"} onLoad={() => paintFilm()} />
          <canvas ref={original} {...dimensions} /></> :
          <img alt="" src={preview + scene.original} loading={compact ? "lazy" : "eager"} fetchPriority={compact ? "auto" : "high"} />}
      </div>
      <div className={styles.layer} aria-hidden="true" hidden={showDay} style={{ clipPath: "inset(0 0 0 var(--split))" }}>
        {film ? <canvas ref={result} {...dimensions} /> : <img alt="" src={file + ".webp"} loading={compact ? "lazy" : "eager"} fetchPriority={compact ? "auto" : "high"} />}
      </div>
      <video muted playsInline loop={film} ref={video} src={file + ".mp4"} preload="none" aria-hidden="true"
        style={{ opacity: showDay ? 1 : 0, clipPath: "inset(0 0 0 var(--split))" }}
        onPlay={() => { frozen.current = null; setPlaying(true); if (!film) held.current = null; }}
        onLoadedData={() => { setStarted(true); if (film) paintFilm(); }}
        onPause={() => { setPlaying(false); if (film && !frozen.current) paintFilm(); }} onEnded={() => { setPlaying(false); if (!film) setMinute(1439); }}
        onError={() => setFailed(true)} />
      <span className={styles.tag} hidden={split < 15} data-tight={split < 30}>Original</span>
      <span className={styles.tag} hidden={split > 81} data-tight={split > 65}>My wallpaper</span>
      <input className={styles.divider} type="range" min="0" max="100" value={split}
        aria-label="Compare the wallpaper with the original" aria-valuetext={split + "% original, " + (100 - split) + "% my wallpaper"}
        onChange={event => setSplit(event.target.valueAsNumber)} />
      <span className={styles.handle} aria-hidden="true"><ChevronsLeftRight size={24} /></span>
    </div>
    <div className={styles.transport}>
      {!failed ? <>
        <button type="button" onClick={toggle} aria-label={playing ? "Pause" : film ? "Play video" : "Play the day"}>
          {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
          <span>{playing ? "Pause" : film ? "Play video" : "Play day"}</span>
        </button>
        <label htmlFor="landscape-time">Time of day</label>
        <input id="landscape-time" type="range" aria-label="Time of day" min="0" max="1439" step="1"
          value={minute} aria-valuetext={stamp} onChange={event => chooseTime(event.target.valueAsNumber)}
          style={{ "--progress": (100 * minute / 1439) + "%" } as CSSProperties} />
        <span>{stamp}</span>
      </> : <span role="alert">{compact ? "The day preview couldn’t load." : "Preview unavailable. Choose another scene."}</span>}
    </div>
    {!compact && <figcaption>
      <strong>What I did</strong>{" "}
      {scene.id === "pyrenees" && <>
        The mist is already in Damien Dufour’s photograph. I used a mask to separate the sky from the wooded slopes so the mist catches the last light at{" "}
        <button type="button" disabled={failed} onClick={() => chooseTime(scene.minute, true)}>sunset</button>.
        After dark, the same mask keeps the <button type="button" disabled={failed} onClick={() => chooseTime(1380, true)}>moon and stars</button> above the trees.
      </>}
      {scene.id === "dunes" && <>
        I used the shape of the dunes in Andrew Svk’s photo to cast long shadows at{" "}
        <button type="button" disabled={failed} onClick={() => chooseTime(1260, true)}>sunset</button>.
        A sky mask keeps the <button type="button" disabled={failed} onClick={() => chooseTime(scene.minute, true)}>moon and stars</button> above the ridge.
      </>}
      {scene.id === "tea" && <>The mist and the flight are in the original film. I traced the ridgeline so I could warm the sky at sunset and leave the valleys in shade.</>}
      {scene.id === "kelp" && <>The fish and swaying kelp are in the original film. I let the light fade with depth, leaving the surface visible through the fronds.</>}
      {scene.id === "acadia" && <>I used the movement of the waves in <a href="https://npgallery.nps.gov/AssetDetail/6fc09aec-7fc2-47ed-b8cc-e1b10861dd3e">this National Park Service film</a> to shape the moon’s reflection.</>}
    </figcaption>}
  </>;
}

const initialPhoto = { scene: scenes[0], play: false };
const dayFilm = preview + initialPhoto.scene.file + ".mp4";

export function HomeLandscape() {
  const [split, setSplit] = useState(55);
  const held = useRef<number | null>(null);
  return <figure aria-label={initialPhoto.scene.label} className={styles.compact} data-no-swipe="">
    <Comparison compact selection={initialPhoto} split={split} setSplit={setSplit} held={held} />
    <noscript><a href={dayFilm}>Watch a day in the Pyrenees</a></noscript>
  </figure>;
}

export default function LandscapeShowcase() {
  const [selection, select] = useState<Selection>(initialPhoto);
  const [split, setSplit] = useState(55);
  const held = useRef<number | null>(null);
  useEffect(() => {
    const handleHash = () => {
      const anchor = window.location.hash;
      const match = scenes.find(item => "#" + anchorFor(item.id) === anchor);
      if (match) select({ scene: match, play: false });
      if (anchor === "#installation" || anchor === "#sync") {
        const section = document.getElementById(anchor.slice(1));
        if (section instanceof HTMLDetailsElement) section.open = true;
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);
  const { scene } = selection;
  return <figure id="preview" aria-label={scene.label} className={styles.showcase}>
    <div className={styles.tools}>
      <div role="group" aria-label="Choose a comparison">
        {scenes.map(item => (
          <button key={item.id} id={anchorFor(item.id)} data-kind={item.kind} type="button" onClick={() => select({ scene: item, play: item.kind === "video" })}
            aria-label={item.id === "tea" ? "Sunset flight video over the tea gardens" : item.name + " " + item.kind} aria-pressed={scene === item}>
            {item.kind === "photo" ? <Photo size={16} aria-hidden="true" /> : <Film size={16} aria-hidden="true" />}
            {item.name}
          </button>
        ))}
      </div>
      <span><ChevronsLeftRight size={16} /> Drag to compare</span>
    </div>
    <Comparison key={scene.id} selection={selection} split={split} setSplit={setSplit} held={held} />
    <noscript><p><a href={dayFilm}>A day in the Pyrenees</a> · <a href={preview + "namib-day.mp4"}>Namib dunes from midnight to midnight</a> · <a href={preview + "acadia-moon.mp4"}>Acadia by moonlight</a></p></noscript>
  </figure>;
}
