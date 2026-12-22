"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ImageIcon, Pause, Play, RotateCcw } from "lucide-react";
import { livingLandscapes as app } from "@/data/portfolio";
import { landscapePage } from "@/data/landscapeFacts";
import { filmLight } from "./filmLight";
import PlaybackSpeed from "./PlaybackSpeed";
import DaySlider from "./DaySlider";

const base = landscapePage + "preview/clock/";
const scenes = [
  { name: "Painted Canyon", number: 23, film: "canyon", horizon: .15, photo: "painted-canyon", alt: "Sunlight on the red sandstone pillars of Coal Mine Canyon, Arizona" },
  { name: "Redwood River", number: 29, film: "river", horizon: .2625, photo: "redwood", alt: "A flight down a river between wooded banks in Northern California" },
  { name: "Isle of Skye", number: 90, film: "skye", horizon: .4437, photo: "point", alt: "The lantern at Neist Point above the AlphaX logo reflected in the water" },
];
const forest = app.dayFrames.map(frame => ({
  ...frame, src: landscapePage + "week/forest/" + frame.time.replace(":", "") + ".jpg",
}));

const daySeconds = 8;
// The pre-rendered films cover the same day in 15 seconds of source time.
const filmSeconds = 15;
const minutesPerFilmSecond = 1440 / filmSeconds;
const photoLight = [0,258,300,360,440,540,720,900,1080,1200,1260,1308,1440].map((time,i) => [time,i%12]);

function drawPhoto(canvas: HTMLCanvasElement, source: HTMLImageElement, minute: number) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return;
  const frames = photoLight;
  const next = frames.findIndex(([time]) => time > minute);
  const [from, a] = frames[next - 1], [to, b] = frames[next];
  const columns = 4;
  const tile = (n: number) => ctx.drawImage(source, n % columns * 640, Math.floor(n / columns) * 400, 640, 400, 0, 0, 640, 400);
  tile(a);
  if (a === b) return;
  const t = (minute - from) / (to - from);
  ctx.globalAlpha = t * t * (3 - 2 * t);
  tile(b);
  ctx.globalAlpha = 1;
}

const timeLabel = (minute: number) => [Math.floor(minute / 60), minute % 60].map(n => String(n).padStart(2,"0")).join(":");

export default function LandscapePreview() {
  const [speed, setSpeed] = useState(1);
  const [scene, setScene] = useState(0);
  const [film, setFilm] = useState(false);
  const [minute, setMinute] = useState(0);
  const [visible, setVisible] = useState(false);
  const [running, setRunning] = useState(false);
  const [moving, setMoving] = useState(false);
  const [ready, setReady] = useState(false);
  const [ended, setEnded] = useState(false);
  const [native, setNative] = useState(false);
  const renderer = useRef<ReturnType<typeof filmLight>>(null);
  const clock = useRef(0);
  const position = useRef(0);
  const reduced = useRef(false);
  const pinned = useRef(false);
  const [compatibility, setCompatibility] = useState(false);
  const [failed, setFailed] = useState(false);
  const figure = useRef<HTMLElement>(null);
  const original = useRef<HTMLVideoElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const item = scenes[scene];
  const key = item && (film ? item.film : item.photo);
  const automatic = film && running;
  const filmRate = speed * (automatic ? filmSeconds / daySeconds : 1);
  const poster = item && base + item.film + (automatic ? "-night.jpg" : "-start.jpg");
  const clip = key + (automatic ? "-lit" : "-120") + (compatibility ? "-avc.mp4" : ".mp4");

  useEffect(() => {
    const codec = 'video/mp4; codecs="hvc1.1.6.L156.B0"';
    // A 520 CSS pixel tile at 2x is just 16 pixels wider than the 1024px
    // preview. Reserve the much heavier 4K export for larger tiles.
    const width = (canvas.current?.clientWidth ?? 0) * window.devicePixelRatio;
    if (width <= 1280 || !document.createElement("video").canPlayType(codec)) setCompatibility(true);
    if (new URLSearchParams(window.location.search).get("scene") === "skye") setScene(2);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => {
      reduced.current = motion.matches;
      if (motion.matches) {
        setMoving(false);
        setRunning(false);
      }
    };
    preference();
    if (motion.matches) changeTime(1275);
    setRunning(!motion.matches);
    let onScreen = false;
    const update = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    observer.observe(figure.current!);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", preference);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", preference);
    };
  }, []);

  function changeTime(value: number) {
    clock.current = value;
    setMinute(value);
  }

  const paintStill = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (automatic) return;
    const target = canvas.current;
    if (!target || !item) return;
    const image = new Image();
    if (film) {
      const width = Math.min(3456, Math.ceil(target.clientWidth * devicePixelRatio / 16) * 16);
      target.width = Math.max(640, width);
      target.height = target.width * 10 / 16;
      renderer.current = filmLight(target, item.horizon, item.film === "skye");
      setNative(!renderer.current);
    }
    image.onload = () => {
      if (film && (video.current?.readyState ?? 0) >= 2) return;
      if (film) renderer.current?.paint(image, clock.current);
      else drawPhoto(target, image, clock.current);
      setReady(true);
    };
    image.onerror = () => setFailed(true);
    image.src = base + (film ? item.film + "-start" : item.photo) + ".jpg";
    const redraw = () => {
      if (film && video.current && video.current.readyState >= 2) {
        renderer.current?.paint(video.current, clock.current);
      } else if (image.naturalWidth) {
        if (film) renderer.current?.paint(image, clock.current);
        else drawPhoto(target, image, clock.current);
      }
    };
    paintStill.current = redraw;
    return () => {
      image.onload = image.onerror = null;
      renderer.current?.close();
      renderer.current = null;
      paintStill.current = null;
    };
  }, [item, film, automatic]);
  useEffect(() => {
    if (!film || !moving || ended || (video.current?.readyState ?? 0) < 2) paintStill.current?.();
  }, [minute, moving, film, ended]);

  useEffect(() => {
    if (film || !visible || !running || !item || !ready) return;
    let frame = 0;
    let previous = performance.now();
    let current = clock.current;
    const tick = (now: number) => {
      current += Math.max(0, now - previous) * 1440 * speed / (daySeconds * 1000);
      previous = now;
      const next = Math.min(1439, Math.floor(current));
      if (next !== clock.current) changeTime(next);
      if (next === 1439) setRunning(false);
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [film, visible, running, item, ready, speed]);

  useEffect(() => {
    if (video.current) video.current.playbackRate = filmRate;
  }, [filmRate, clip]);

  // The clock can switch the right view between a Metal export and a
  // browser-lit source. Tie the reference clip to the camera, never the sun.
  useEffect(() => {
    const player = video.current;
    const source = original.current;
    if (!player || !source) return;
    const sync = () => {
      source.playbackRate = player.playbackRate;
      if (source.readyState && Math.abs(source.currentTime - player.currentTime) > .055) {
        source.currentTime = player.currentTime;
      }
    };
    const play = () => {
      sync();
      if (source.paused && !player.paused) source.play().catch(() => {});
    };
    const pause = () => { source.pause(); sync(); };
    player.addEventListener("playing", play);
    player.addEventListener("timeupdate", sync);
    player.addEventListener("seeked", sync);
    player.addEventListener("ratechange", sync);
    player.addEventListener("pause", pause);
    player.addEventListener("waiting", pause);
    source.addEventListener("loadedmetadata", sync);
    if (!player.paused) play();
    return () => {
      player.removeEventListener("playing", play);
      player.removeEventListener("timeupdate", sync);
      player.removeEventListener("seeked", sync);
      player.removeEventListener("ratechange", sync);
      player.removeEventListener("pause", pause);
      player.removeEventListener("waiting", pause);
      source.removeEventListener("loadedmetadata", sync);
      source.pause();
    };
  }, [clip, film, scene]);

  useEffect(() => {
    const player = video.current;
    if (!player || !visible || !moving || ended) return;
    player.muted = true;
    let active = true, frame = 0;
    function paint() {
      if (!active || !player) return;
      renderer.current?.paint(player, clock.current);
      frame = player.requestVideoFrameCallback(paint);
    }
    // Let the browser present the full-rate Metal export directly. Only a
    // manually held hour needs to light the original frames in the browser.
    const timer = automatic ? window.setInterval(() => {
      if (player.readyState >= 2) changeTime(Math.min(1439, Math.floor(player.currentTime * minutesPerFilmSecond)));
    }, 60) : undefined;
    let fallback: number | undefined;
    if (!automatic) {
      if (typeof player.requestVideoFrameCallback === "function") frame = player.requestVideoFrameCallback(paint);
      else fallback = window.setInterval(() => {
        if (player.readyState >= 2) renderer.current?.paint(player, clock.current);
      }, 1000 / 60);
    }
    player.play().catch(error => {
      if (active && error.name !== "NotSupportedError") setMoving(false);
    });
    return () => {
      active = false;
      window.clearInterval(timer);
      window.clearInterval(fallback);
      if (frame) player.cancelVideoFrameCallback(frame);
      player.pause();
    };
  }, [clip, visible, moving, ended, automatic]);

  function choose(index: number, recorded: boolean) {
    if (index === scene && recorded === film) {
      if (recorded && ended) replay();
      else if (recorded) setMoving(true);
      return;
    }
    // A chosen time stays fixed. Finishing the automatic photo day
    // should still start a fresh day when the visitor selects a film.
    if (!pinned.current) {
      changeTime(0);
      setRunning(recorded || !reduced.current);
    }
    position.current = 0;
    setEnded(false);
    setMoving(recorded);
    setReady(false);
    setFailed(false);
    setScene(index);
    setFilm(recorded);
  }

  function replay() {
    pinned.current = false;
    position.current = 0;
    // Rewind both clips together instead of seeking the reference after
    // the wallpaper has already started playing.
    if (original.current?.readyState) original.current.currentTime = 0;
    if (video.current) video.current.currentTime = 0;
    changeTime(0);
    setEnded(false);
    setMoving(film);
    setRunning(true);
  }

  function hold(value: number) {
    pinned.current = true;
    if (automatic) position.current = Math.min(filmSeconds - .02, video.current?.currentTime ?? 0);
    changeTime(value);
    setRunning(false);
  }

  function toggleClock() {
    if (ended || minute === 1439) { replay(); return; }
    if (running) { hold(clock.current); return; }
    pinned.current = false;
    position.current = clock.current / minutesPerFilmSecond;
    setRunning(true);
    if (film) setMoving(true);
  }

  const photo = base + "original-" + (item?.number ?? 93) + ".jpg";
  const description = item ? [
    "I changed the colour of the sky and the light on the sandstone as the sun moved.",
    "I shifted the light on the treetops and let the river fall into shadow at dusk.",
    film ? "I added the logo and its reflection, then tracked the lighthouse so its beam stays on the tower." : "I added a logo above the water and made its reflection follow the light.",
  ][scene] : "I relit Damien Dufour’s photograph from before sunrise until after dark.";
  const dayPlaying = running && !ended && (!film || moving);
  const playerLabel = ended ? "Replay video" : moving ? "Pause video" : "Play video";
  function toggleVideo() {
    if (!film) choose(scene, true);
    else if (ended) replay();
    else setMoving(!moving);
  }
  return (
    <figure ref={figure}>
      <div className="landscape-toolbar">
        <div className="landscape-tabs" role="group" aria-label="Choose a landscape">
          {[...scenes.map(view => view.name), "Pyrenees"].map((name,i) =>
            <button key={name} type="button" aria-pressed={scene === i} onClick={() => choose(i, i < scenes.length && film)}>{name}</button>
          )}
        </div>
      </div>
      <div className="landscape-step"><strong>Original {film ? "video" : item ? "frame" : "photo"}</strong>
        <span>{item ? "Apple Aerial" : "Damien Dufour"}</span>
      </div>
      <div className="landscape-step"><strong>My wallpaper</strong><span>Living Landscapes</span></div>
      <div className="day-slider-stage landscape-source">
        {item && film ? <video key={item.film} ref={original} muted playsInline preload="none" poster={photo}
          src={base + item.film + (scene === 2 ? "-source.mp4" : "-120-avc.mp4")}
          aria-label={item.name + " before lighting effects"} /> :
          <img src={photo} alt={item ? item.name + " original still from Apple Aerial" : "Mist in the French Pyrenees photographed by Damien Dufour"} />}
        {item && <button type="button" className="landscape-surface" tabIndex={-1} onClick={toggleVideo}
          aria-label={playerLabel + " on both sides from the original"} />}
      </div>
      <div className="landscape-arrow" aria-hidden="true"><ArrowRight strokeWidth={2.1} /></div>
      {item ? <>
        <div className="day-slider-stage landscape-stage">
          {film && <video key={clip} ref={video} muted playsInline preload={position.current > 0 ? "auto" : "none"} aria-hidden={!automatic && !native}
            src={base + clip} poster={poster} aria-label={item.alt}
            onLoadedMetadata={event => {
              event.currentTarget.playbackRate = filmRate;
              if (position.current > 0) event.currentTarget.currentTime = position.current;
            }}
            onSeeked={() => { if (!moving) paintStill.current?.(); }}
            style={automatic || native ? { width: "100%", height: "100%", opacity: 1, objectFit: "cover", filter: automatic ? undefined : "brightness(" + (0.18 + 0.82 * Math.max(0, Math.min(1, (minute-210)/130, (1350-minute)/130))) + ")" } : undefined}
            onLoadedData={() => { paintStill.current?.(); setReady(true); }} onError={() => {
              if (!compatibility) setCompatibility(true);
              else { setFailed(true); setMoving(false); }
            }}
            onEnded={() => { if (automatic) changeTime(1439); setEnded(true); setMoving(false); }} />}
          <canvas key={"canvas-" + key} ref={canvas} width="640" height="400" role="img" aria-label={item.alt}
            style={{ visibility: ready && !automatic && !(native && film) ? "visible" : "hidden" }} />
          {!ready && <div className="landscape-poster" style={{ backgroundImage: "url(" + poster + ")" }} />}
          <button type="button" className="landscape-surface" tabIndex={-1} onClick={toggleVideo}
            aria-label={playerLabel + " on both sides from my wallpaper"} />
        </div>
        <div className="landscape-controls">
          <div className="landscape-tabs landscape-mode" role="group" aria-label="Photo or video">
            <button type="button" aria-pressed={!film} onClick={() => choose(scene,false)}><ImageIcon size={15} aria-hidden="true" /> Animated photo</button>
            <button type="button" data-selected={film} onClick={toggleVideo}>
              {ended ? <RotateCcw size={15} aria-hidden="true" /> : moving ? <Pause size={15} aria-hidden="true" /> : <Play size={15} fill="currentColor" aria-hidden="true" />}
              {playerLabel}
            </button>
          </div>
          <div className="day-slider-controls">
            <button type="button" title={dayPlaying ? "Pause the clock" : "Play the day"} aria-label={dayPlaying ? "Pause the day" : "Play the day"}
              onClick={() => automatic && !moving && !ended ? setMoving(true) : toggleClock()}>
              {dayPlaying ? <Pause size={14} /> : <Play size={14} />}
            </button>
            <input type="range" aria-label="Time of day" min="0" max="1439" value={minute} aria-valuetext={timeLabel(minute)}
              onChange={event => hold(Number(event.target.value))} />
            <PlaybackSpeed speed={speed} onSpeed={setSpeed} />
            <output aria-hidden="true"><span>{timeLabel(minute)}</span> London</output>
          </div>
        </div>
        <figcaption>
          <span className="landscape-explanation"><strong>What I did</strong> {description}</span>
          {failed && <span role="alert">Preview unavailable. Try another scene. </span>}
          {["Coal Mine Canyon, Arizona", "Redwood Narrows, California", "Neist Point, Isle of Skye"][scene]}. Still and film from Apple Aerial. London daylight on 21 June.
          {film && " Drag the clock to hold the light while the camera moves."}
        </figcaption>
      </> : <>
        <DaySlider speed={speed} onSpeed={setSpeed} frames={forest} label="Morning light, midday and night on forested slopes in the French Pyrenees" />
        <figcaption><span className="landscape-explanation"><strong>What I did</strong> {description}</span>The Pyrenees, lit for 21 June in London. Photograph by <a href="https://unsplash.com/photos/2GeemxzkzY8">Damien Dufour</a>, cropped and relit under the <a href={app.photoLicenseUrl}>Unsplash License</a>.</figcaption>
      </>}
    </figure>
  );
}
