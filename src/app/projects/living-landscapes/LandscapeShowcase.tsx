"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronsLeftRight, Film, Image as Photo, Pause, Play } from "lucide-react";
import { landscapePage } from "@/data/landscapeFacts";
import styles from "./landscapes.module.css";

const preview = landscapePage + "preview/";
const week = landscapePage + "week/";
const filmDuration = 86 / 24;
const clock = (seconds: number) => {
  const minutes = Math.round(300 + seconds * (1005 / 24));
  return [Math.floor(minutes / 60), minutes % 60].map(n => String(n).padStart(2, "0")).join(":");
};

// Both Acadia views are encoded in one stream so even a seek or a dropped
// frame leaves the breaking waves exactly aligned across the divider.
function Comparison({ film }: { film: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const original = useRef<HTMLCanvasElement>(null);
  const result = useRef<HTMLCanvasElement>(null);
  const [split, setSplit] = useState(54);
  const [time, setTime] = useState(film ? 0 : 22);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const duration = film ? filmDuration : 24;
  const stamp = film ? time.toFixed(1) + " s" : clock(time);
  const src = film ? preview + "acadia-pair.mp4" : week + "tahoe.mp4";

  useEffect(() => {
    const el = video.current!;
    const left = result.current?.getContext("2d");
    const right = original.current?.getContext("2d");
    let frame = 0;
    function paint() {
      if (el.readyState < 2) return;
      if (film) {
        right?.drawImage(el, 0, 0, 1280, 720, 0, 0, 1280, 720);
        left?.drawImage(el, 0, 720, 1280, 720, 0, 0, 1280, 720);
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
        {film ? <><img className={styles.pair} alt="" src={preview + "acadia-pair.jpg"} />
          <canvas ref={original} width={1280} height={720} /></> :
          <img alt="" src={preview + "tahoe-original.jpg"} fetchPriority="high" />}
      </div>
      <div className={styles.layer} aria-hidden="true" style={{ clipPath: "inset(0 calc(100% - var(--split)) 0 0)" }}>
        {film ? <><img className={styles.pair} style={{ objectPosition: "bottom" }} alt="" src={preview + "acadia-pair.jpg"} />
          <canvas ref={result} width={1280} height={720} /></> : <img alt="" src={week + "tahoe.jpg"} fetchPriority="high" />}
      </div>
      <video muted playsInline loop={film} ref={video} src={src} preload="none" aria-hidden="true"
        style={{ opacity: !film && started && !failed ? 1 : 0, clipPath: "inset(0 calc(100% - var(--split)) 0 0)" }}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}
        onError={() => setFailed(true)} />
      <span className={styles.tag} hidden={split < 30}>Wallpaper</span>
      <span className={styles.tag} hidden={split > 70}>Original</span>
      <input className={styles.divider} type="range" min="0" max="100" value={split}
        aria-label="Compare the wallpaper with the original" aria-valuetext={split + "% wallpaper"}
        onChange={event => setSplit(event.target.valueAsNumber)} />
      <span className={styles.handle} aria-hidden="true">
        <ChevronsLeftRight size={24} />
        {split > 12 && split < 88 && <span className={styles.marker}>{stamp}</span>}
      </span>
    </div>
    <div className={styles.transport}>
      {!failed ? <>
        <button type="button" onClick={toggle} aria-label={playing ? "Pause" : film ? "Play the waves" : "Play the day"}>
          {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
          <span>{playing ? "Pause" : film ? "Play video" : "Play day"}</span>
        </button>
        <input type="range" aria-label={film ? "Video position" : "Time of day"} min="0" max={duration} step="any"
          value={time} aria-valuetext={stamp} onChange={event => seek(event.target.valueAsNumber)}
          style={{ "--progress": (100 * time / duration) + "%" } as CSSProperties} />
        <span>{stamp}</span>
      </> : <a href={film ? preview + "acadia-moon.mp4" : src}>Open wallpaper video</a>}
    </div>
    <figcaption>
      {film ? <>I used the movement of the waves in <a href="https://npgallery.nps.gov/AssetDetail/6fc09aec-7fc2-47ed-b8cc-e1b10861dd3e">this National Park Service film</a> to shape the moon’s reflection.</>
        : <>I imported <a href="https://commons.wikimedia.org/wiki/File:Emerald_Bay,_Lake_Tahoe_01.jpg">Blake Everett’s photo of Emerald Bay</a>. My Mac estimated the depth of the hills and trees to cast moving shadows.</>}
    </figcaption>
  </>;
}

export default function LandscapeShowcase() {
  const [film, setFilm] = useState(false);
  useEffect(() => {
    const handleHash = () => {
      const anchor = window.location.hash;
      if (anchor === "#moonlight") setFilm(true);
      if (anchor === "#installation" || anchor === "#sync") {
        const section = document.getElementById(anchor.slice(1));
        if (section instanceof HTMLDetailsElement) section.open = true;
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);
  return <figure id="preview" aria-label={film ? "Daylight and moonlight on the same waves in Acadia" : "Original photograph and changing light on Lake Tahoe"} className={styles.showcase}>
    <div id="moonlight" className={styles.tools}>
      <div role="group" aria-label="Choose a comparison">
        <button onClick={() => setFilm(false)} aria-pressed={!film}><Photo size={16} />Photo <span>· Lake Tahoe</span></button>
        <button onClick={() => setFilm(true)} aria-pressed={film}><Film size={16} />Video <span>· Acadia</span></button>
      </div>
      <span><ChevronsLeftRight size={16} /> Drag to compare</span>
    </div>
    <Comparison key={film ? "film" : "photo"} film={film} />
    <noscript>
      <p>Watch <a href={week + "tahoe.mp4"}>the day at Lake Tahoe</a> or <a href={preview + "acadia-pair.mp4"}>the original and moonlit Acadia film together</a>.</p>
    </noscript>
  </figure>;
}
