"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Play } from "lucide-react";
import DaySlider from "@/components/DaySlider";
import { livingLandscapes as app } from "@/data/portfolio";
import { landscapePage } from "@/data/landscapeFacts";
import styles from "./landscapes.module.css";

const films = [
  { id: "ridge", title: "Namib Desert, Namibia", duration: 7, poster: landscapePage + "dunes/2030.webp",
    alt: "Evening shadows cover the slope below a sand dune.",
    description: "Watch the shadow cross the ridge from 04:30 to 21:30. Seventeen hours of sunlight pass in seven seconds." },
  { id: "coast", title: "Otter Cliff, Maine", duration: 5, poster: landscapePage + "coast.jpg",
    alt: "Waves meet the rocky shore below the cliffs of Acadia National Park.",
    description: "Look at the water just below the cliff. The camera and midday sun stay still while the sea moves at its usual speed." },
];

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
  const [active, setActive] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  return (
    <>
      <div className={styles.hero}>
        {children}
        <figure>
          <DaySlider frames={app.dayFrames} label={app.dayLabel} start={app.dayStart}
            suspended={active !== null} onInteract={() => setActive(null)} />
          <figcaption>Namib Desert, lit for 21 June in London. <span className={styles.drag}>Drag the slider to change the time. </span><DuneCredit /></figcaption>
        </figure>
      </div>
      <section id="motion" className={styles.showcase} aria-labelledby="motion-heading">
        <div className={styles.movieIntro}>
          <h2 id="motion-heading">Light and motion</h2>
          <p>The shadows on your desktop follow the sun in your time zone. I sped up the first clip to show a whole day and left the second at normal speed.</p>
        </div>
        <div className={styles.films}>
          {films.map(film => {
            const url = landscapePage + film.id + ".mp4";
            return (
              <figure key={film.id}>
                {active === film.id ? (
                  <video key={film.id} className={styles.stage} src={url} poster={film.poster}
                    controls autoPlay muted playsInline aria-label={film.title} aria-describedby={film.id + "-caption"}
                    ref={node => { if (node) node.focus({ preventScroll: true }); }}
                    onError={() => { setFailed(film.id); setActive(null); }} />
                ) : (
                  <a className={styles.stage} href={url} aria-label={`Play ${film.title}, ${film.duration} seconds`}
                    onClick={event => {
                      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || failed === film.id) return;
                      event.preventDefault();
                      setActive(film.id);
                    }}>
                    <Image src={film.poster} width={960} height={600} alt={film.alt} />
                    <span><Play size={14} fill="currentColor" aria-hidden /> {failed === film.id ? "Open video" : "Play"} · {film.duration}s</span>
                  </a>
                )}
                <figcaption id={film.id + "-caption"}>
                  <strong>{film.title}</strong>
                  {film.description}
                </figcaption>
              </figure>
            );
          })}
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
        <p className={styles.credits}>Both clips use London daylight on 21 June. The dune and maps use the photograph credited above. Coast by <a href="https://commons.wikimedia.org/wiki/File:Acadia_National_Park,_Otter_Cliff.jpg">Matthew Lambert, National Park Service</a>. Public domain in the US. Cropped, relit and animated.</p>
      </section>
    </>
  );
}
