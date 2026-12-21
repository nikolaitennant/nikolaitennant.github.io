"use client";

import { useState, useEffect } from "react";
import { landscapePage } from "@/data/landscapeFacts";
import styles from "./landscapes.module.css";

const days = [
  ["Monday", "tuscany", "Tuscany"], ["Tuesday", "iceland", "Iceland"], ["Wednesday", "forest", "Pyrenees"],
  ["Thursday", "skye", "Skye"], ["Friday", "acadia", "Acadia"], ["Saturday", "tahoe", "Tahoe"], ["Sunday", "namib", "Namib"],
];
const base = landscapePage + "week/";

export default function Week() {
  const [current, setCurrent] = useState<number | null>(null);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const day = new URLSearchParams(location.search).get("day");
    const index = days.findIndex(([name]) => name.toLowerCase() === day);
    if (index >= 0) setCurrent(index);
  }, []);
  return <>
    <div className={styles.week}>
      {days.map(([day, file, place], i) =>
        <a key={file} href={base + file + ".mp4"} aria-expanded={current === i} aria-label={day + " in " + place}
          onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            setPlay(true);
            setCurrent(current === i ? null : i);
          }}>
          <img src={base + file + "-small.jpg"} loading="lazy" alt="" />
          <span>{day.slice(0, 3)}</span>
        </a>)}
    </div>
    {current !== null && <video key={current} className={styles.player} muted playsInline controls autoPlay={play}
      aria-label={days[current][2] + " wallpaper"} src={base + days[current][1] + ".mp4"} poster={base + days[current][1] + ".jpg"} />}
  </>;
}
