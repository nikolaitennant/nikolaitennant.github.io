import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import DaySlider from "@/components/DaySlider";
import { livingLandscapes as app } from "@/data/portfolio";
import { landscapeAvailability, landscapeEditions, landscapePage, landscapeRelease as release, landscapeUpdates } from "@/data/landscapeFacts";
import { livingLandscapesImage, pageMetadata } from "@/lib/pageMetadata";
import styles from "./landscapes.module.css";

export const metadata: Metadata = pageMetadata(
  landscapePage, "Living Landscapes for Mac | Nikolai Tennant", app.description,
  "Living Landscapes, a Mac app by Nikolai Tennant", livingLandscapesImage,
);

export default function LivingLandscapesPage() {
  return (
    <article data-pip-view="living-landscapes" className={styles.page}>
      <Link href="/projects/#living-landscapes" className={styles.back}><ArrowLeft size={15} aria-hidden="true" /> Projects</Link>
      <div className={styles.hero}>
        <header>
          <p className={styles.kicker}>A wallpaper app for Mac</p>
          <h1>Living<br />Landscapes</h1>
          <p className={styles.intro}>{app.description}</p>
          {release ? (
            <div className="hero-actions">
              <a className="hero-primary" href={release.url}><Download size={16} aria-hidden="true" /> Download for Mac</a>
              <a className="hero-secondary" href={release.notes}>Get it on GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          ) : <p className={styles.availability}>{landscapeAvailability}</p>}
          <p className={styles.system}>
            {release && <>Version {release.version} · {release.size}<br /></>}
            macOS 13 or later · Apple silicon and Intel
          </p>
        </header>
        <figure>
          <DaySlider frames={app.dayFrames} label={app.dayLabel} start={app.dayStart} />
          <figcaption>Namib Desert, lit for 21 June in London. Drag the slider to change the time.
            {" "}<a href={app.photoSource}>{app.photoTitle}</a> by {app.photoCredit}, cropped and relit under the <a href={app.photoLicenseUrl}>{app.photoLicense}</a>.</figcaption>
        </figure>
      </div>
      <section className={styles.section} aria-labelledby="origin">
        <h2 id="origin">Why I built it</h2>
        <div>
          <p>{app.origin}</p>
          <p>{landscapeEditions}</p>
        </div>
      </section>
      <section className={styles.section} aria-labelledby="motion">
        <h2 id="motion">From dawn to dusk</h2>
        <div>
          <p>Follow the line of light along the ridge in the preview. The dune stays in place while the shadow changes shape. On the desktop the light follows your Mac’s local time, from first light to nightfall.</p>
          <p>{app.longDescription}</p>
          <p>Choose from 117 scenes or leave the daily rotation on. The collection combines photographs with Apple Aerial footage that your Mac downloads as needed. Use the mountains in the menu bar to preview the week, adjust the motion or pause it.</p>
        </div>
      </section>
      <section className={styles.section} data-pip-view="landscapes-usage" id="usage" aria-labelledby="usage-heading">
        <h2 id="usage-heading">Account usage</h2>
        <div>
          <p>An optional desktop card shows how much usage you have left on each Claude and Codex account and when it resets. The card starts switched off.</p>
          <details>
            <summary>Can I continue a chat on another account?</summary>
            <p>Yes. Open the guide, choose Account usage and select Hand off a chat. Open an export or paste an excerpt, remove anything private, then copy the text into a new chat in Claude Code or Codex. The app clears your draft when you close the window. The clipboard and the receiving chat can keep the text.</p>
            <p>New accounts start with separate histories and memories. To resume the original chat on the same Mac, choose Share history &amp; memory when adding a second account in the same tool. Only do this if both accounts can read and change all past and future chats. Codex also shares local data such as jobs and logs.</p>
          </details>
          <details>
            <summary>How often does the card refresh?</summary>
            <p>It reads local updates every 15 seconds and normally checks each account every five minutes. Expand the card for a manual refresh. If a provider asks it to wait, the card dims the last reading. Select the account to see when it will try again.</p>
          </details>
          <details>
            <summary>Which account data does the app use?</summary>
            <p>With the card on, the app uses existing Claude Code and Codex sign-ins on your Mac to request usage from the respective providers. It saves readings in your Mac’s cache. The card needs Python 3, available with Apple’s Command Line Tools.</p>
          </details>
        </div>
      </section>
      <section className={styles.section} aria-labelledby="installation">
        <h2 id="installation">{release ? "Install and update" : "App updates"}</h2>
        <div>
          {release && <p>Choose <strong>Download for Mac</strong> above or select <strong>{release.file}</strong> under Assets on <a href={release.notes}>GitHub Releases</a>. Both links give you the same signed, Apple-notarised app.</p>}
          {release && <p>{release.file.endsWith(".zip") ? "Unzip the download, then move Living Landscapes to Applications." : "Open the disk image and drag Living Landscapes into Applications."} Open the app and look for the mountains in the menu bar.</p>}
          <p>{landscapeUpdates}</p>
          {release && <details><summary>How do I update an older version?</summary>
            <p>On version 1.1 or later, select the mountains in the menu bar, open the guide with <strong>?</strong> and choose <strong>Check for updates</strong>. On version 1.0, quit the app and install the latest download once to enable future updates.</p>
          </details>}
          {release && <details><summary>Verify the download</summary>
            <p>Compare the SHA-256 checksum of {release.file} with this value.</p><code>{release.sha256}</code>
          </details>}
          {release && <p className={styles.notes}><a href={release.notes}>Release notes for version {release.version}</a></p>}
          <Link className="hero-secondary mt-3" href="/contact/">Contact Nikolai for support <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
      </section>
    </article>
  );
}
