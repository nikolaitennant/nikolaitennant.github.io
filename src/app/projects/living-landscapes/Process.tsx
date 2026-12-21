"use client";

import { useState } from "react";
import { landscapePage } from "@/data/landscapeFacts";
import styles from "./landscapes.module.css";

const base = landscapePage + "preview/process/skye-";
const views = [
  ["sky.png", "Sky", "The pale strip above the horizon is the sky mask", "White marks the sky. I use the grey pixels along the horizon to soften the transition, so the colour of the sunset stops at the sea."],
  ["water.png", "Water", "The white outline of the sea surrounds the black silhouette of Neist Point", "White marks the sea. I use this mask to move the reflection with the ripples. Look for the small black notch where the lighthouse stands. A straight line across the photo would let the waves run through it."],
  ["depth.png", "Depth", "Nearby grass is light and the distant headland fades to black", "A single photo gives me colour but no distances. Depth Anything V2 estimates which parts are closer. The pale slope in the foreground can move further than the distant cliffs when the view shifts."],
  ["east.png", "East light", "One map of the terrain above each point on the headland", "I check the terrain in twelve directions. Each pixel records how high the sun must climb to clear an obstruction in that direction. Brighter areas need a higher sun."],
  ["west.png", "West light", "A second map shows the face of the headland hidden from the opposite direction", "Turn the light around and the opposite side of the headland falls into shadow. The app blends the two nearest maps as the sun moves, so I only have to work out the terrain once."],
  ["2115.jpg", "Sunset", "A warm glow over Neist Point at 21:15", "I used the sun’s position in London on 21 June. At 21:15 it’s on the horizon. I can warm the sky and water while the cliffs lose direct light."],
  ["2300.jpg", "Night", "The same coast after dark at 23:00", "By 23:00 the sun is ten degrees below the horizon. The outlines of the sea and headland still come from the same photograph."],
] as const;

export default function Process() {
  const [active, choose] = useState(1);
  const [file, label, alt, text] = views[active];
  return <section id="process" className={styles.process}>
    <h2>How I built it</h2>
    <p>I started with Sanshiro Kubota’s photo of Neist Point. To make the water move without bending the lighthouse, I needed a map of where the sea ends. Here are the maps the app made when I imported the photo.</p>
    <div className={styles.studies} role="group" aria-label="Explore how the photograph is lit">
      {views.map(([path, name], i) => <button type="button" key={path} aria-pressed={active === i} onClick={() => choose(i)}>{name}</button>)}
    </div>
    <figure>
      <div className={styles.compare}>
        <div><img alt="The original photograph of Neist Point lighthouse, Skye" loading="lazy" width="960" height="640" src={base + "source.jpg"} /><span>Original photo</span></div>
        <div><img alt={alt} loading="lazy" width="960" height="640" src={base + file} /><span>{label}</span></div>
      </div>
      <figcaption aria-live="polite">{text}</figcaption>
    </figure>
    <div className={styles.explainer}>
      <div>
        <h3>When the camera moves</h3>
        <p>In the tea gardens the valley mist is almost as bright as the sky. A brightness test would colour them both orange. The white band in this mask follows the ridge and leaves the mist dark.</p>
        <p>One mask works for the still. For the flight I sampled 24 points along the camera’s path and blended neighbouring masks as the camera moved. In Acadia I used the changing brightness of the waves to break up the moon’s reflection.</p>
      </div>
      <figure>
        <img src={landscapePage + "preview/tea-sky.png"} width="256" height="160" alt="The tea garden sky mask traces the ridge above the mist" loading="lazy" />
        <figcaption>Tea gardens · Sky mask</figcaption>
      </figure>
    </div>
    <details>
      <summary>How the desktop app and web preview work</summary>
      <p>On Mac and Windows, the app analyses imported photos locally. It uses DETR ResNet-50 to help identify sky, water and plants. You can correct the masks in Adjust areas. When depth estimation is available, the app can also build the shadow maps shown above.</p>
      <p>I wrote the Mac renderer in Metal and the Windows renderer in WebGL, hosted in WebView2. Both use the same approach to daylight, masks and terrain. Your chosen location and time determine the sun’s angle.</p>
      <p>For this page I recorded a full day in eight seconds. The film previews blend matching frames I rendered at different hours. That lets you hold the light at midnight while the camera keeps moving. The desktop app calculates the lighting as it runs.</p>
    </details>
  </section>;
}
