"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronsLeftRight, Film, Image as Photo, Pause, Play } from "lucide-react";
import { landscapePage } from "@/data/landscapeFacts";
import styles from "./landscapes.module.css";

const preview = landscapePage + "preview/";
const scenes = [
  { id: "garden", name: "Tea gardens", file: "tea-garden", duration: 8, label: "Daylight on a still frame of the tea gardens in India" },
  { id: "tea", name: "Sunset flight", file: "tea-pair", duration: 8, label: "The same flight over the tea gardens in daylight and at dusk" },
  { id: "kelp", name: "Kelp forest", file: "kelp-pair", duration: 8, label: "The same fish swimming through a Pacific kelp forest in two kinds of light" },
  { id: "acadia", name: "Acadia", file: "acadia-pair", duration: 86 / 24, label: "Daylight and moonlight on the same waves in Acadia" },
] as const;
type Scene = typeof scenes[number];
const anchorFor = (id: Scene["id"]) => id === "acadia" ? "moonlight" : id;
const clock = (seconds: number) => {
  const minutes = Math.round(300 + seconds * (1005 / scenes[0].duration));
  return [Math.floor(minutes / 60), minutes % 60].map(n => String(n).padStart(2, "0")).join(":");
};

// Each clip carries both views in one stream. Seeking and dropped frames
// affect the same camera frame on either side of the divider.
function Comparison({ scene }: { scene: Scene }) {
  const film = scene.id !== "garden";
  const file = preview + scene.file;
  const video = useRef<HTMLVideoElement>(null);
  const original = useRef<HTMLCanvasElement>(null);
  const result = useRef<HTMLCanvasElement>(null);
  const [split, setSplit] = useState(46);
  const [time, setTime] = useState(film ? 0 : 7.5);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const duration = scene.duration;
  const stamp = film ? time.toFixed(1) + " s" : clock(time);
  const src = file + ".mp4";

  useEffect(() => {
    const el = video.current!;
    const left = original.current?.getContext("2d");
    const right = result.current?.getContext("2d");
    let frame = 0;
    function paint() {
      if (el.readyState < 2) return;
      if (film) {
        left?.drawImage(el, 0, 0, 1280, 720, 0, 0, 1280, 720);
        right?.drawImage(el, 0, 720, 1280, 720, 0, 0, 1280, 720);
      }
      if (!el.seeking) setTime(el.currentTime);
    }
    function tick() {
      cancelAnimationFrame(frame);
      paint();
      if (!el.paused) frame = requestAnimationFrame(tick);
    }
    const stop = () => cancelAnimationFrame(frame);
    const hide = () => { if (document.hidden) el.pause(); };
    el.addEventListener("playing", tick);
    el.addEventListener("loadeddata", paint);
    el.addEventListener("pause", stop);
    el.addEventListener("seeked", paint);
    document.addEventListener("visibilitychange", hide);
    const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) el.pause(); });
    observer.observe(el.parentElement!);
    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", hide);
      el.removeEventListener("playing", tick);
      el.removeEventListener("loadeddata", paint);
      el.removeEventListener("pause", stop);
      el.removeEventListener("seeked", paint);
      el.pause();
    };
  }, [film]);

  function toggle() {
    const el = video.current!;
    if (!el.paused) return el.pause();
    if (!started || el.ended || el.currentTime >= duration - 0.02) el.currentTime = 0;
    setStarted(true);
    el.play().catch(error => { if (error.name !== "AbortError") setFailed(true); });
  }
  function seek(value: number) {
    const el = video.current!;
    el.pause();
    setStarted(true);
    // Keep both sides visible at dawn and dusk. Dragging the divider itself
    // still lets visitors reveal either image all the way to the edge.
    setSplit(Math.round(22 + 56 * value / duration));
    setTime(value);
    el.currentTime = value;
  }

  return <>
    <div className={styles.stage} style={{ "--split": split + "%" } as CSSProperties}>
      <div className={styles.layer} aria-hidden="true">
        {film ? <><img className={styles.pair} alt="" src={file + ".jpg"} />
          <canvas ref={original} width={1280} height={720} /></> :
          <img alt="" src={preview + "tea-original.jpg"} fetchPriority="high" />}
      </div>
      <div className={styles.layer} aria-hidden="true" style={{ clipPath: "inset(0 0 0 var(--split))" }}>
        {film ? <><img className={styles.pair} style={{ objectPosition: "bottom" }} alt="" src={file + ".jpg"} />
          <canvas ref={result} width={1280} height={720} /></> : <img alt="" src={file + ".jpg"} fetchPriority="high" />}
      </div>
      <video muted playsInline loop={film} ref={video} src={src} preload="none" aria-hidden="true"
        style={{ opacity: !film && started && !failed ? 1 : 0, clipPath: "inset(0 0 0 var(--split))" }}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => { setPlaying(false); setTime(duration); }}
        onError={() => setFailed(true)} />
      <span className={styles.tag} hidden={split < 15} data-tight={split < 30}>Original</span>
      <span className={styles.tag} hidden={split > 81} data-tight={split > 65}>My wallpaper</span>
      <input className={styles.divider} type="range" min="0" max="100" value={split}
        aria-label="Compare the wallpaper with the original" aria-valuetext={split + "% original, " + (100 - split) + "% my wallpaper"}
        onChange={event => setSplit(event.target.valueAsNumber)} />
      <span className={styles.handle} aria-hidden="true">
        <ChevronsLeftRight size={24} />
        {split > 12 && split < 88 && <span className={styles.marker}>{stamp}</span>}
      </span>
    </div>
    <div className={styles.transport}>
      {!failed ? <>
        <button type="button" onClick={toggle} aria-label={playing ? "Pause" : film ? "Play video" : "Play the day"}>
          {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
          <span>{playing ? "Pause" : film ? "Play video" : "Play day"}</span>
        </button>
        <input type="range" aria-label={film ? "Video position" : "Time of day"} min="0" max={duration} step="any"
          value={time} aria-valuetext={stamp} onChange={event => seek(event.target.valueAsNumber)}
          style={{ "--progress": (100 * time / duration) + "%" } as CSSProperties} />
        <span>{stamp}</span>
      </> : <a href={scene.id === "acadia" ? preview + "acadia-moon.mp4" : src}>Open video</a>}
    </div>
    <figcaption>
      <strong>What I did</strong>{" "}
      {scene.id === "garden" && <>I relit a single frame of India’s tea gardens as the sun moved across the hills. Play the day in eight seconds or drag the clock to choose an hour.</>}
      {scene.id === "tea" && <>The mist and the flight are in the original film. I followed the ridgeline so I could warm the sky at sunset and leave the valleys in shade.</>}
      {scene.id === "kelp" && <>The fish and swaying kelp are in the original film. I let the light fade with depth, so you can still see the brighter surface through the fronds.</>}
      {scene.id === "acadia" && <>I used the movement of the waves in <a href="https://npgallery.nps.gov/AssetDetail/6fc09aec-7fc2-47ed-b8cc-e1b10861dd3e">this National Park Service film</a> to shape the moon’s reflection.</>}
    </figcaption>
  </>;
}

export default function LandscapeShowcase() {
  const [scene, setScene] = useState<Scene>(scenes[0]);
  useEffect(() => {
    const handleHash = () => {
      const anchor = window.location.hash;
      const match = scenes.find(item => "#" + anchorFor(item.id) === anchor);
      if (match) setScene(match);
      if (anchor === "#installation" || anchor === "#sync") {
        const section = document.getElementById(anchor.slice(1));
        if (section instanceof HTMLDetailsElement) section.open = true;
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);
  return <figure id="preview" aria-label={scene.label} className={styles.showcase}>
    <div className={styles.tools}>
      <div role="group" aria-label="Choose a comparison">
        {scenes.map(item => (
          <button key={item.id} id={anchorFor(item.id)} type="button" onClick={() => setScene(item)}
            aria-label={item.id === "tea" ? "Sunset flight video over the tea gardens" : item.name + (item.id === "garden" ? " photo" : " video")} aria-pressed={scene === item}>
            {item.id === "garden" ? <Photo size={16} aria-hidden="true" /> : <Film size={16} aria-hidden="true" />}
            {item.name}
          </button>
        ))}
      </div>
      <span><ChevronsLeftRight size={16} /> Drag to compare</span>
    </div>
    <Comparison key={scene.id} scene={scene} />
    <noscript>
      <p>{scenes.map(item => <a key={item.id} href={preview + item.file + ".mp4"}>{item.name}{item.id === "garden" ? " day" : " film comparison"} </a>)}</p>
    </noscript>
  </figure>;
}
