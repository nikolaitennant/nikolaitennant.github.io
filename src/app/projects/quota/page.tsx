import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { pageMetadata } from "@/lib/pageMetadata";
import { quotaSummary } from "@/data/quota";
import Widget from "./Widget";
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
        <p>I took the account widget I built for Living Landscapes and gave it its own app. Keep the compact card on your desktop, expand it to check reset times or hide it when presenting.</p>
      </header>
      <Widget />
    </div>
  </article>;
}
