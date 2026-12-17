"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Expand, ImageIcon, MoonStar, Play, Waves } from "lucide-react";
import PlaybackSpeed, { type SpeedProps } from "@/components/PlaybackSpeed";
import DaySlider from "@/components/DaySlider";
import { livingLandscapes as app } from "@/data/portfolio";
import { landscapePage } from "@/data/landscapeFacts";
import styles from "./landscapes.module.css";

const week = [
  { id: "tuscany", day: "Monday", title: "First light in Tuscany", duration: 20, timing: "03:45 – 06:45",
    alt: "Low sunlight picking out layers of mist between the hills of Val d’Orcia.",
    description: "The hills start out in silhouette. As the sky brightens, you can pick out the mist between them and a row of cypresses on the ridge." },
  { id: "iceland", day: "Tuesday", title: "Golden hour in Iceland", duration: 20, timing: "19:45 – 21:45",
    alt: "The gold and ochre ridges of Landmannalaugar in the evening light.",
    description: "As the sun drops, shadows stretch across the gullies of Landmannalaugar. Watch the last patch of light on the ridge fade into dusk." },
  { id: "forest", day: "Wednesday", title: "Dawn in the Pyrenees", duration: 20, timing: "04:00 – 07:00",
    alt: "Sunlight catching the mist between forested slopes in the French Pyrenees.",
    description: "The upper slopes catch the first light while the valley is still in shade. Twenty seconds cover three hours of morning light." },
  { id: "skye", day: "Thursday", title: "A reflection off the Isle of Skye", duration: 24, timing: "18:00 – 21:30",
    alt: "The blue AlphaX logo centred over the sea beside Neist Point lighthouse on the Isle of Skye.",
    description: "I centred the AlphaX logo over the water at Neist Point. Watch the reflection ripple just below the letters as the light fades." },
  { id: "acadia", day: "Friday", title: "Evening on the Maine coast", duration: 20, timing: "19:30 – 21:45",
    alt: "Waves breaking against pink granite below a line of pines in Acadia National Park.",
    description: "Watch the last warm light leave the granite at Otter Cliff. The app animates a single photograph of the Maine coast." },
  { id: "tahoe", day: "Saturday", title: "One photo of Lake Tahoe", duration: 24, timing: "05:00 – 21:45",
    alt: "Pine trees framing Emerald Bay and the mountains on the opposite shore.",
    description: "I imported a single JPEG. The app estimated the depth of the scene on my Mac, then used it to move shadows across the trees and hills." },
  { id: "namib", day: "Sunday", title: "Night falls over the Namib", duration: 20, timing: "21:05 – 23:00",
    alt: "A crescent moon and stars above the curved ridge of a dune in Namibia.",
    description: "This is the same dune you can explore with the slider above. As the ridge fades into silhouette, the moon and stars appear." },
];
const media = landscapePage + "week/";

const stages = [
  ["source.jpg", "Photograph", "The camera captured one moment, complete with the original shadows.", "Orange dunes in bright light under a blue sky"],
  ["mask.png", "Sky mask", "SegFormer separates the sky, shown in red, from the sand.", "Red sky above the black outline of the dune"],
  ["horizon.png", "Terrain", "Brighter areas need a higher sun to clear the ridge from this direction.", "A pale band where the ridge blocks the sun"],
  ["dunes/0500.webp", "Morning light", "At 05:00, Metal uses the sun’s height and direction to shade the ridge.", "The same dune at sunrise"],
];

function DuneCredit() {
  return <><a href={app.photoSource}>{app.photoTitle}</a> by {app.photoCredit}, cropped and relit under the <a href={app.photoLicenseUrl}>{app.photoLicense}</a>.</>;
}

const preview = landscapePage + "preview/";
const studies = [
  { key: "tahoe", name: "Lake Tahoe", icon: ImageIcon, folder: preview + "tahoe/", times: app.dayFrames, start: app.dayStart,
    label: "An imported photo of Emerald Bay, with changing light across the pines and mountains",
    caption: <>I imported a single <a href="https://commons.wikimedia.org/wiki/File:Emerald_Bay,_Lake_Tahoe_01.jpg">photo by Blake Everett</a> (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>). My Mac estimated depth to cast the shadows.</> },
  { key: "namib", name: "Namib dunes", icon: MoonStar, folder: landscapePage + "dunes/", times: app.namibFrames, start: app.dayStart,
    label: app.dayLabel + ", with a crescent moon and stars after dark",
    caption: <>Drag to 23:00 to see the night sky. <DuneCredit /></> },
  { key: "skye", name: "Isle of Skye", icon: Waves, folder: preview + "skye/", times: app.dayFrames, start: 7,
    label: "Neist Point on the Isle of Skye from dawn to night, with the lighthouse lit after sunset",
    caption: <>Watch the lighthouse come on at dusk. <a href="https://commons.wikimedia.org/wiki/File:Isle_of_Skye_-_Neist_Point_Lighthouse_at_sunset_(50666980882).jpg">Neist Point</a> by Sanshiro Kubota, cropped and relit under <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>.</> },
];

function DaylightPreview({ playing, stopFilm, speed, onSpeed }: SpeedProps & { playing: boolean; stopFilm: () => void }) {
  const [study, choose] = useState(studies[0]);
  const frames = study.times.map(frame => ({
    ...frame, src: study.folder + frame.time.replace(":", "") + ".webp",
  }));
  return (
    <figure>
      <div className={styles.choices} role="group" aria-label="Choose a landscape for the daylight preview">
        {studies.map(item => (
          <button key={item.key} type="button" aria-pressed={study === item}
            onClick={() => { stopFilm(); choose(item); }}>
            <item.icon size={16} aria-hidden />{item.name}
          </button>
        ))}
      </div>
      <DaySlider key={study.key} frames={frames} label={study.label} start={study.start}
        speed={speed} onSpeed={onSpeed} suspended={playing} onInteract={stopFilm} />
      <figcaption aria-live="polite">{study.caption} Light for 21 June in London.</figcaption>
    </figure>
  );
}

// An in-page example with bundled renders. There is no account or upload here.
export function MoonlightPreview() {
  const [state, setState] = useState<"ready" | "playing" | "replay" | "failed">("ready");
  const url = "/projects/living-landscapes/preview/acadia-moon.mp4";
  const poster = "/projects/living-landscapes/preview/acadia-moon.webp";
  const label = state === "failed" ? "Open video" : state === "replay" ? "Replay" : "Play";
  const action = useRef<HTMLAnchorElement>(null);
  const player = useRef<HTMLVideoElement>(null);

  if (state === "playing") {
    return <video className={styles.stage} ref={player} controls autoPlay muted playsInline src={url} poster={poster}
      aria-label="Moonlight glints on waves between the rocks at Acadia. Silent preview."
      onLoadedMetadata={event => event.currentTarget.focus({ preventScroll: true })}
      onError={() => setState("failed")}
      onEnded={() => {
        const returnFocus = document.activeElement === player.current;
        setState("replay");
        if (returnFocus) requestAnimationFrame(() => action.current?.focus({ preventScroll: true }));
      }} />;
  }
  return (
    <a ref={action} href={url} className={styles.stage} aria-label={label + " moonlight on the waves at Acadia"}
      onClick={event => {
        if (state === "failed" || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        setState("playing");
      }}>
      <Image src={poster} width={1280} height={720} alt="Moonlight on the waves below the pine trees of Acadia." />
      <span className={styles.timing}><Play size={14} fill="currentColor" aria-hidden /> {label}</span>
    </a>
  );
}

export function LibraryPreview() {
  const [photo, includePhoto] = useState(true);
  const [logo, includeLogo] = useState(false);
  return (
    <figure className={styles.library}>
      <div className={styles.transfer}>
        <Image src={logo ? preview + (photo ? "tahoe-alphax.webp" : "dunes-alphax.webp")
          : photo ? preview + "tahoe/1930.webp" : landscapePage + "dunes/2105.webp"}
          width={1280} height={800} alt={photo ? "Lake Tahoe in evening light" : "Evening light on the Namib dunes"} />
      </div>
      <fieldset>
        <legend>Try a sample transfer</legend>
        <div>
          <label><input type="checkbox" checked={photo} onChange={e => includePhoto(e.target.checked)} />
            Include photo</label>
          <label><input type="checkbox" checked={logo} onChange={e => includeLogo(e.target.checked)} />
            Include logo</label>
        </div>
      </fieldset>
      <figcaption>
        <strong aria-live="polite" aria-atomic="true">{photo ? "Lake Tahoe transfers" : "The second Mac keeps its dunes"}{logo ? " with the AlphaX logo." : " without the logo."}</strong>
        This example uses the photos credited above. Nothing is uploaded or saved.
      </figcaption>
    </figure>
  );
}

const widgetStyles = [
  { key: "glass", name: "Liquid Glass" }, { key: "dark", name: "Dark" }, { key: "light", name: "Light" },
];

export function WidgetPreview() {
  const [style, choose] = useState(widgetStyles[0]);
  const src = preview + "settings-" + style.key + ".webp";
  return (
    <figure className={styles.widget}>
      <div className={styles.choices} role="group" aria-label="Preview a widget style">
        {widgetStyles.map(item => (
          <button key={item.key} type="button" aria-pressed={style === item} onClick={() => choose(item)}>{item.name}</button>
        ))}
      </div>
      <a href={src} target="_blank" rel="noopener" aria-label={`Open ${style.name} Settings preview at full size in a new tab`}>
        <Image src={src} width={2112} height={1352}
          alt={`Living Landscapes Settings showing weekly allowances and reset times for four sample accounts in the ${style.name} widget`} />
        <Expand size={17} aria-hidden />
      </a>
      <figcaption>Living Landscapes settings with fictional accounts. Open the image to see it full size.</figcaption>
    </figure>
  );
}

export default function LandscapeShowcase({ children }: { children: ReactNode }) {
  const [speed, setSpeed] = useState(1);
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (video.current) video.current.playbackRate = speed;
  }, [speed]);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  // A link from the download guide or Pip should open the right poster
  // without fetching either video until the visitor presses Play.
  useEffect(() => {
    const day = new URLSearchParams(window.location.search).get("day")?.toLowerCase();
    const linked = week.findIndex(item => item.day.toLowerCase() === day);
    if (linked >= 0) setIndex(linked);
  }, []);
  // Sample the display once. Choose a file on play so a change of refresh
  // rate cannot restart a running clip or fetch a second movie in advance.
  const canPlay120 = useRef(false);
  const [highRate, setHighRate] = useState(false);
  useEffect(() => {
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
      || !navigator.mediaCapabilities?.decodingInfo) return;
    let start = 0, frames = 0, request = 0, cancelled = false;
    function sample(now: number) {
      if (!start) start = now;
      else frames++;
      if (frames < 10) {
        request = requestAnimationFrame(sample);
      } else if (now - start <= 100) {
        navigator.mediaCapabilities.decodingInfo({
          type: "file",
          video: { contentType: 'video/mp4; codecs="avc1.64002a"', width: 1280, height: 800, bitrate: 13_000_000, framerate: 120 },
        }).then(info => { if (!cancelled) canPlay120.current = info.supported && info.smooth; }).catch(() => {});
      }
    }
    request = requestAnimationFrame(sample);
    return () => { cancelled = true; cancelAnimationFrame(request); };
  }, []);
  const [failed, setFailed] = useState<string | null>(null);
  const scene = week[index];
  const poster = media + scene.id + ".jpg";
  const url = media + scene.id + ".mp4";
  function select(day: number) {
    setPlaying(false);
    const next = (day + week.length) % week.length;
    setIndex(next);
    const address = new URL(window.location.href);
    if (address.searchParams.has("day")) {
      address.searchParams.set("day", week[next].day.toLowerCase());
      window.history.replaceState(window.history.state, "", address);
    }
  }
  return (
    <>
      <div className={styles.hero}>
        {children}
        <DaylightPreview speed={speed} onSpeed={setSpeed} playing={playing} stopFilm={() => setPlaying(false)} />
      </div>
      <section id="motion" className={styles.showcase} aria-labelledby="motion-heading">
        <div className={styles.week} id="scenes">
          <div className={styles.movieIntro}>
            <h2 id="motion-heading">A week on your Mac</h2>
            <p>Pick a day to play a clip I rendered in Living Landscapes. Each clip shows a different way to use the app.</p>
          </div>
          <div className={styles.scene}>
            <div aria-live="polite" aria-atomic="true">
              <p className={styles.kicker}>{scene.day} · {scene.duration} seconds</p>
              <h3>{scene.title}</h3>
              <p id="scene-description">{scene.description}</p>
            </div>
            <div className={styles.stepper}>
              <button type="button" aria-label="Previous day" onClick={() => select(index - 1)}><ArrowLeft size={18} aria-hidden /></button>
              <span>{index + 1} / {week.length}</span>
              <button type="button" aria-label="Next day" onClick={() => select(index + 1)}><ArrowRight size={18} aria-hidden /></button>
              <PlaybackSpeed speed={speed} onSpeed={setSpeed} />
            </div>
          </div>
          <div className={styles.player}>
            {playing ? (
              <video key={scene.id + highRate} className={styles.stage} src={highRate ? media + scene.id + "-120.mp4" : url} poster={poster}
                controls autoPlay muted playsInline aria-label={scene.title} aria-describedby="scene-description"
                ref={video}
                onRateChange={event => {
                  if (event.currentTarget.readyState > 0) setSpeed(event.currentTarget.playbackRate);
                }}
                onLoadedMetadata={event => {
                  event.currentTarget.playbackRate = speed;
                  event.currentTarget.focus({ preventScroll: true });
                }}
                onError={() => {
                  if (highRate) {
                    canPlay120.current = false;
                    setHighRate(false);
                  } else {
                    setFailed(scene.id);
                    setPlaying(false);
                  }
                }} />
            ) : (
              <a className={styles.stage} href={url} aria-label={`${failed === scene.id ? "Open" : "Play"} ${scene.title}, ${scene.duration} seconds, ${scene.timing}`}
                aria-describedby="scene-description"
                onClick={event => {
                  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || failed === scene.id) return;
                  event.preventDefault();
                  setHighRate(canPlay120.current);
                  setPlaying(true);
                }}>
                <Image key={scene.id} src={poster} width={1280} height={800} alt={scene.alt} />
                <span><Play size={14} fill="currentColor" aria-hidden /> {failed === scene.id ? "Open video" : "Play"} · {scene.duration}s</span>
                <span className={styles.timing}>{scene.timing}</span>
              </a>
            )}
            <div className={styles.days} role="group" aria-label="Choose a day">
              {week.map((item, i) => (
                <button key={item.id} type="button" onClick={() => select(i)} aria-pressed={index === i}
                  aria-label={`${item.day}, ${item.title}`}>
                  <Image src={media + item.id + "-small.jpg"} width={240} height={150} alt="" />
                  {item.day.slice(0, 3)}
                </button>
              ))}
            </div>
            <noscript><ul className={styles.plainLinks}>
              {week.slice(1).map(item => <li key={item.id}><a href={media + item.id + ".mp4"}>{item.day} · {item.title}</a></li>)}
            </ul></noscript>
          </div>
        </div>
        <details id="technical" className={styles.process}>
          <summary>How does a photograph cast a moving shadow?</summary>
          <p>For the Namib dunes, I used SegFormer to separate sky from sand and Depth Anything V2 to estimate the shape of the land. For each point on the dune, I calculated how high the sun needs to rise above the surrounding sand in twelve directions. A Metal shader uses those maps to draw the shadow as the sun moves.</p>
          <div className={styles.steps}>
            {stages.map(([image, name, text, alt], index) => (
              <figure key={image}>
                <Image src={landscapePage + image} width={640} height={400} alt={alt} loading="lazy" />
                <figcaption><strong>{index + 1}. {name}</strong>{text}</figcaption>
              </figure>
            ))}
          </div>
        </details>
        <details className={styles.credits}>
          <summary>Photography and film credits</summary>
          <p>I cropped and relit these scenes in Living Landscapes using London daylight on 21 June. The AlphaX logo appears separately in the examples.</p>
          <ul>
            <li><a href="https://commons.wikimedia.org/wiki/File:Tuscan_sunrise_-_Flickr_-_Salvatore_Gerace.jpg">Tuscan sunrise</a> by Salvatore Gerace (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>).</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:View_on_Landmannalaugar_area_from_Laugavegur_2012_panoramic_2.jpg">Landmannalaugar</a> by Borvan53. The original and the relit photograph are licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</li>
            <li><a href="https://unsplash.com/photos/2GeemxzkzY8">Pyrenees</a> by Damien Dufour (<a href={app.photoLicenseUrl}>Unsplash License</a>).</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:Isle_of_Skye_-_Neist_Point_Lighthouse_at_sunset_(50666980882).jpg">Neist Point</a> by Sanshiro Kubota (<a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>).</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:Acadia_National_Park,_Otter_Cliff.jpg">Otter Cliff, Acadia National Park</a> by Matthew Lambert, National Park Service (public domain).</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:Emerald_Bay,_Lake_Tahoe_01.jpg">Emerald Bay</a> by Blake Everett (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>).</li>
            <li><DuneCredit /></li>
          </ul>
        </details>
      </section>
    </>
  );
}
