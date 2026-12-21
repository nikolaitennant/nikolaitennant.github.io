"use client";

import { useState } from "react";
import { landscapePage } from "@/data/landscapeFacts";
import styles from "./landscapes.module.css";

const examples = [
  { title: "Light in the Namib", views: [
    ["day", "Morning", "Sunlight across Andrew Svk’s Namib dune at 06:00"],
    ["night", "Night", "A crescent moon over the same dune at 23:00"],
  ], text: "The angle of the light changes with the sun. After dark, the app places the moon and stars above the ridge." },
  { title: "Weather on Skye", views: [
    ["coast", "Clear", "Sunlight on the sea by Neist Point lighthouse"],
    ["mist", "Mist", "Mist obscuring the lighthouse with grass still visible in front"],
  ], text: "Pick a city for live weather or set the conditions yourself. On five films, mist, rain and snow follow the camera." },
  { title: "Seasons in Iceland", views: [
    ["summer", "July", "Bare ochre slopes at Landmannalaugar in summer"],
    ["winter", "January", "Snow on the upper ridges of Landmannalaugar in January"],
  ], text: "I used the shape of the slopes to place winter snow on the high ground. It can stay there even when the sky is clear." },
] as const;

function Study({ example }: { example: typeof examples[number] }) {
  const [selected, setSelected] = useState(0);
  const [file, , alt] = example.views[selected];
  return <div>
    <img width={800} height={500} src={landscapePage + "preview/" + file + ".jpg"} alt={alt} loading="lazy" />
    <div role="group" aria-label={example.title} className={styles.choices}>
      {example.views.map(([key, name], i) =>
        <button key={key} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)}>{name}</button>)}
    </div>
    <h2>{example.title}</h2>
    <p>{example.text}</p>
  </div>;
}

export default function Effects() {
  return <section className={styles.features} aria-label="Explore the effects">
    {examples.map(example => <Study key={example.title} example={example} />)}
  </section>;
}
