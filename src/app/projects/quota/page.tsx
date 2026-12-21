import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { pageMetadata } from "@/lib/pageMetadata";
import { quotaSummary } from "@/data/quota";
import styles from "./quota.module.css";

export const metadata = pageMetadata("/projects/quota/", "Quota | Nikolai Tennant", quotaSummary, "Quota for Claude Code and Codex");

export default function Quota() {
  return <article data-pip-view="quota" className={styles.page}>
    <Link href="/projects/#quota"><ArrowLeft size={16} /> Projects</Link>
    <div className={styles.layout}>
      <header>
        <span>In development · Mac and Windows</span>
        <h1>Quota</h1>
        <p>See how much Claude Code and Codex usage you have left and when each limit resets.</p>
        <p>Name your accounts, give each one a colour and hide the panel when you’re presenting. The standalone app is still in testing.</p>
      </header>
      <figure>
        <div className={styles.card}>
          <strong>Quota</strong>
          {([["Claude Code", 68, "1h 20m"], ["Codex", 42, "3h 05m"]] as const).map(([name, left, time]) =>
            <div key={name}>
              <div className={styles.row}><strong>{name}</strong><span>{left}% left</span></div>
              <div className={styles.track}><div style={{width: left + "%"}} /></div>
              <small>Resets in {time}</small>
            </div>)}
        </div>
        <figcaption>Interface study with sample readings</figcaption>
      </figure>
    </div>
  </article>;
}
