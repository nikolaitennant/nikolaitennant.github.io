"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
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
        <figure>
          <DaySlider frames={app.dayFrames} label={app.dayLabel} start={app.dayStart}
            suspended={playing} onInteract={() => setPlaying(false)} />
          <figcaption>Namib Desert, lit for 21 June in London. <span className={styles.drag}>Drag the slider to change the time. </span><DuneCredit /></figcaption>
        </figure>
      </div>
      <section id="motion" className={styles.showcase} aria-labelledby="motion-heading">
        <div className={styles.week} id="scenes">
          <div className={styles.movieIntro}>
            <h2 id="motion-heading">A week on your Mac</h2>
            <p>Pick a day to see what I’d put on my desktop. I rendered all seven clips in Living Landscapes. Those marked <strong>7.0 preview</strong> show features I’m still testing.</p>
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
          <p>I use Depth Anything V2 to estimate the shape of the land. For each point on the dune, I work out how high the sun needs to rise above the surrounding sand in twelve directions. I prepare those maps in advance so your Mac can move the shadows as the sun crosses the sky.</p>
          <div className={styles.steps}>
            {stages.map(([image, name, text, alt], index) => (
              <figure key={image}>
                <Image src={landscapePage + image} width={640} height={400} alt={alt} loading="lazy" />
                <figcaption><strong>{index + 1}. {name}</strong>{text}</figcaption>
              </figure>
            ))}
          </div>
        </details>
        <p className={styles.credits}>Rendered for London on 21 June. Pyrenees by <a href="https://unsplash.com/photos/2GeemxzkzY8">Damien Dufour</a> (<a href={app.photoLicenseUrl}>Unsplash</a>). <a href="https://commons.wikimedia.org/wiki/File:Emerald_Bay,_Lake_Tahoe_01.jpg">Emerald Bay</a> by Blake Everett (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>). Both photographs were cropped and relit in the app.</p>
      </section>
    </>
  );
}
