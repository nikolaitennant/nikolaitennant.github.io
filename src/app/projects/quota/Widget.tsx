"use client";

import { useState } from "react";
import styles from "./quota.module.css";

const views = [
  ["Compact", "compact", 784, 272, "Weekly usage left for two Claude accounts and two Codex accounts, with the next reset below"],
  ["Expanded", "expanded", 936, 540, "Five-hour and weekly allowances for the same four accounts, with each reset time"],
  ["Account", "detail", 936, 744, "One Claude account with its most recent reading and reset times"],
] as const;

export default function Widget() {
  const [selected, setSelected] = useState(0);
  const [, file, width, height, alt] = views[selected];
  return <figure>
    <div className={styles.modes} role="group" aria-label="Widget view">
      {views.map(([name], index) =>
        <button key={name} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>{name}</button>
      )}
    </div>
    <div className={styles.card}>
      <img src={"/projects/quota/" + file + ".png"} width={width} height={height} alt={alt} />
    </div>
    <figcaption>Quota on macOS · Sample accounts and readings</figcaption>
  </figure>;
}
