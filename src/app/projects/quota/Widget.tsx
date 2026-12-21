"use client";

import { useEffect, useState } from "react";
import styles from "./quota.module.css";

const views = [
  ["Compact", "compact", 784, 272, "Claude and Codex side by side with weekly allowances and the next reset"],
  ["Standard", "standard", 688, 392, "A single column of Claude and Codex accounts with weekly allowances"],
  ["Expanded", "expanded", 936, 540, "Five-hour and weekly allowances for four accounts with each reset time"],
  ["Account", "detail", 936, 744, "A Claude account with its last check, remaining limits and reset times"],
] as const;
const appearances = [
  ["dark", "Dark", "Dark"],
  ["light", "Light", "Light"],
  ["glass", "Liquid Glass", "Glass"],
  ["solid", "Solid", "Solid"],
  ["auto", "Automatic", "Auto"],
] as const;
type Appearance = typeof appearances[number][0];

export default function Widget({ compact = false }: { compact?: boolean }) {
  const [selected, setSelected] = useState(0);
  const [style, setStyle] = useState<Appearance>("glass");
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const root = document.documentElement;
    const readTheme = () => setDark(root.classList.contains("dark"));
    readTheme();
    const observer = new MutationObserver(readTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  const [, file, width, height, alt] = views[selected];
  const finish = style === "auto" ? (dark ? "dark" : "light") : style === "glass" && !dark ? "glass-light" : style;
  return <figure className={styles.widget} data-compact={compact} aria-label="Quota preview">
    <div className={styles.desktop}>
      <div className={styles.card} data-finish={finish} style={{ maxWidth: Math.min(468, width / 1.7), aspectRatio: width + " / " + height }}>
        <img src={"/projects/quota/widget/" + finish + "-" + file + ".png"} width={width} height={height} alt={alt}
          loading={compact ? "lazy" : "eager"} />
      </div>
    </div>
    <div className={styles.choices} role="group" aria-label="Appearance">
      {appearances.map(([key, name, short]) =>
        <button key={key} type="button" aria-label={name} aria-pressed={style === key} onClick={() => setStyle(key)}>
          <i data-style={key} /><span>{name}</span><span>{short}</span>
        </button>)}
    </div>
    {!compact && <div className={styles.views} role="group" aria-label="Widget view">
      {views.map(([name], index) =>
        <button key={name} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>{name}</button>
      )}
    </div>}
    <figcaption>Sample accounts{!compact && " · macOS preview"}
      {!compact && style === "glass" && " · Frosted glass on Windows."}
      {!compact && style === "auto" && " · Follows your system in the app and the page theme here."}
    </figcaption>
  </figure>;
}
