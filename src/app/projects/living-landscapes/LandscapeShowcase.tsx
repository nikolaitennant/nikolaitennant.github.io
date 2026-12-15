"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, CloudSnow, Expand, ImageIcon, MoonStar, MountainSnow, Play } from "lucide-react";
import DaySlider from "@/components/DaySlider";
import { livingLandscapes as app } from "@/data/portfolio";
import { landscapePage } from "@/data/landscapeFacts";
import styles from "./landscapes.module.css";

const week = [
  { id: "lava", day: "Monday", title: "Volcanic valley", duration: 7, timing: "19:45 – 22:30",
    alt: "Orange lava winding across a dark volcanic valley beneath a plume of steam.",
    description: "Watch the last daylight leave the valley. As the rock darkens, the river of lava is still glowing." },
  { id: "snow", day: "Tuesday", title: "Snow on the lake", duration: 6, timing: "Real time", preview: true,
    alt: "Snow falling over a mountain lake with reflections of a white pine forest.",
    description: "Snow drifts across the pines as ripples break up their reflection. I picked snow for this scene, but you can also use the forecast for a city you choose." },
  { id: "forest", day: "Wednesday", title: "Dawn in the Pyrenees", duration: 7, timing: "04:00 – 07:00",
    alt: "Sunlight catching the mist between forested slopes in the French Pyrenees.",
    description: "The upper slopes catch the first light while the valley is still in shade. Three hours of a London morning pass in seven seconds." },
  { id: "savanna", day: "Thursday", title: "A logo in the grass", duration: 8, timing: "06:00 – 20:00", preview: true,
    alt: "A small mountain logo standing in golden grass, with a shadow stretching to the right.",
    description: "I placed a sample logo in the grass. Watch its shadow shorten towards noon, then stretch out in the opposite direction." },
  { id: "river", day: "Friday", title: "A tropical downpour", duration: 6, timing: "Real time", preview: true,
    alt: "A rain shower over a green river surrounded by dense tropical forest.",
    description: "Look across the river at the far bank. Rain softens the tree line while the current keeps moving in the foreground." },
  { id: "tahoe", day: "Saturday", title: "One photo of Lake Tahoe", duration: 8, timing: "05:00 – 21:45", preview: true,
    alt: "Pine trees framing Emerald Bay and the mountains on the opposite shore.",
    description: "I imported a single JPEG. The app estimated the depth of the scene on my Mac, then used it to move shadows across the trees and hills." },
  { id: "moon", day: "Sunday", title: "Dunes after dark", duration: 7, timing: "20:30 – 23:00", preview: true,
    alt: "A crescent moon and stars above a ridge of blue sand at night.",
    description: "As the last strip of sunlight leaves the ridge, a crescent moon and stars appear. You can switch the night sky on for selected dunes." },
];
const media = landscapePage + "week/";

const stages = [
  ["source.jpg", "Photograph", "The camera captured one moment, complete with the original shadows.", "Orange dunes in bright light under a blue sky"],
  ["mask.png", "Sky mask", "SegFormer separates the sky, shown in red, from the sand.", "Red sky above the black outline of the dune"],
  ["horizon.png", "Terrain", "Brighter areas need a higher sun to clear the ridge from this direction.", "A pale band where the ridge blocks the sun"],
  ["dunes/0600.webp", "Morning light", "At 06:00, Metal draws the shadow using the sun’s height and direction.", "The same dune relit for six in the morning"],
];

function DuneCredit() {
  return <><a href={app.photoSource}>{app.photoTitle}</a> by {app.photoCredit}, cropped and relit under the <a href={app.photoLicenseUrl}>{app.photoLicense}</a>.</>;
}

const preview = landscapePage + "preview/";
const studies = [
  { key: "tahoe", name: "Lake Tahoe", icon: ImageIcon, start: app.dayStart,
    label: "An imported photo of Emerald Bay, with changing light across the pines and mountains",
    caption: <>I imported a single <a href="https://commons.wikimedia.org/wiki/File:Emerald_Bay,_Lake_Tahoe_01.jpg">photo by Blake Everett</a> (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>). My Mac estimated depth to cast the shadows.</> },
  { key: "stars", name: "Namib dunes", icon: MoonStar, start: app.dayFrames.length - 1,
    label: app.dayLabel + ", with a crescent moon and stars after dark",
    caption: <>Try 23:00 for the night sky. <DuneCredit /></> },
  { key: "alpine", name: "Alpine lake", icon: CloudSnow, start: 5,
    label: "Snow falling over pine trees and a still alpine lake at twelve times of day",
    caption: <>I added snow to an illustrated lake. The same snowfall looks different under the midday sun and at twilight.</> },
];

function DaylightPreview({ playing, stopFilm }: { playing: boolean; stopFilm: () => void }) {
  const [study, choose] = useState(studies[0]);
  const frames = app.dayFrames.map(frame => {
    // The night sky leaves the original daylight frames unchanged.
    if (study.key === "stars" && frame.time >= "05:00" && frame.time <= "21:00") return frame;
    return { ...frame, src: preview + study.key + "/" + frame.time.replace(":", "") + ".webp" };
  });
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
        startPaused={study.key === "stars"} suspended={playing} onInteract={stopFilm} />
      <figcaption aria-live="polite">{study.caption} Light for 21 June in London.</figcaption>
    </figure>
  );
}

// An in-page example with bundled renders. There is no account or upload here.
export function LibraryPreview() {
  const [photo, includePhoto] = useState(true);
  const [logo, includeLogo] = useState(false);
  return (
    <figure className={styles.library}>
      <div className={styles.transfer}>
        <Image src={photo ? preview + "tahoe/1930.webp" : landscapePage + "dunes/1930.webp"}
          width={1280} height={800} alt={photo ? "Lake Tahoe in evening light" : "Evening light on the Namib dunes"} />
        {logo && <span aria-hidden="true"><MountainSnow /><b>RIDGE</b></span>}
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
        <strong aria-live="polite" aria-atomic="true">{photo ? "Lake Tahoe transfers" : "The second Mac keeps its dunes"}{logo ? " with the sample logo." : " without the logo."}</strong>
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
          alt={`Living Landscapes 7.0 Settings showing weekly allowances and reset times for four sample accounts in the ${style.name} widget`} />
        <Expand size={17} aria-hidden />
      </a>
      <figcaption>Settings in the 7.0 preview with fictional accounts. Open the image to see it full size.</figcaption>
    </figure>
  );
}

export default function LandscapeShowcase({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const scene = week[index];
  const poster = media + scene.id + ".jpg";
  const url = media + scene.id + ".mp4";
  function select(day: number) {
    setPlaying(false);
    setIndex((day + week.length) % week.length);
  }
  return (
    <>
      <div className={styles.hero}>
        {children}
        <DaylightPreview playing={playing} stopFilm={() => setPlaying(false)} />
      </div>
      <section id="motion" className={styles.showcase} aria-labelledby="motion-heading">
        <div className={styles.week} id="scenes">
          <div className={styles.movieIntro}>
            <h2 id="motion-heading">A week on your Mac</h2>
            <p>Pick a day to play a clip I rendered in Living Landscapes. Monday and Wednesday show what you can download today. The other five are from the <strong>7.0 preview</strong>.</p>
          </div>
          <div className={styles.scene}>
            <div aria-live="polite" aria-atomic="true">
              <p className={styles.kicker}>{scene.day} · {scene.preview ? "7.0 preview" : "Available now"}</p>
              <h3>{scene.title}</h3>
              <p id="scene-description">{scene.description}</p>
            </div>
            <div className={styles.stepper}>
              <button type="button" aria-label="Previous day" onClick={() => select(index - 1)}><ArrowLeft size={18} aria-hidden /></button>
              <span>{index + 1} / {week.length}</span>
              <button type="button" aria-label="Next day" onClick={() => select(index + 1)}><ArrowRight size={18} aria-hidden /></button>
            </div>
          </div>
          <div className={styles.player}>
            {playing ? (
              <video key={scene.id} className={styles.stage} src={url} poster={poster}
                controls autoPlay muted playsInline aria-label={scene.title} aria-describedby="scene-description"
                ref={node => { if (node) node.focus({ preventScroll: true }); }}
                onError={() => { setFailed(scene.id); setPlaying(false); }} />
            ) : (
              <a className={styles.stage} href={url} aria-label={`${failed === scene.id ? "Open" : "Play"} ${scene.title}, ${scene.duration} seconds, ${scene.timing}`}
                aria-describedby="scene-description"
                onClick={event => {
                  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || failed === scene.id) return;
                  event.preventDefault();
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
                  aria-label={`${item.day}, ${item.title}${item.preview ? ", 7.0 preview" : ""}`}>
                  <Image src={media + item.id + "-small.jpg"} width={240} height={150} alt="" />
                  {item.day.slice(0, 3)}
                </button>
              ))}
            </div>
            <noscript><ul className={styles.plainLinks}>
              {week.slice(1).map(item => <li key={item.id}><a href={media + item.id + ".mp4"}>{item.day} · {item.title}{item.preview && " (7.0 preview)"}</a></li>)}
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
        <p className={styles.credits}>Rendered for London on 21 June. <DuneCredit /> Pyrenees by <a href="https://unsplash.com/photos/2GeemxzkzY8">Damien Dufour</a> (<a href={app.photoLicenseUrl}>Unsplash</a>). <a href="https://commons.wikimedia.org/wiki/File:Emerald_Bay,_Lake_Tahoe_01.jpg">Emerald Bay</a> by Blake Everett (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>). I cropped and relit the photographs in the app.</p>
      </section>
    </>
  );
}
