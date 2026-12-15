import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import LandscapeShowcase from "./LandscapeShowcase";
import { livingLandscapes as app } from "@/data/portfolio";
import { landscapeAvailability, landscapeEditions, landscapePage, landscapeRepository, landscapeRelease as release, landscapeUpdates } from "@/data/landscapeFacts";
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
      <LandscapeShowcase>
        <header>
          <p className={styles.kicker}>Free wallpaper app for Mac</p>
          <h1>Living<br />Landscapes</h1>
          <p className={styles.intro}>Wake up to a new landscape each morning. Watch the light move across the dunes as the sun rises where you live.</p>
          {release ? (
            <div className="hero-actions">
              <a className="hero-primary" href={release.url}><Download size={16} aria-hidden="true" /> Download for Mac</a>
              <a className="hero-secondary" href={release.notes}>Get it on GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          ) : <p className={styles.availability}>{landscapeAvailability}</p>}
          <p className={styles.system}>
            {release && <>Version {release.version} · {release.size} · No account required<br /></>}
            macOS 13 or later · Apple silicon and Intel
          </p>
        </header>
      </LandscapeShowcase>
      <section className={styles.section} aria-labelledby="library">
        <h2 id="library">Choose your rotation</h2>
        <div>
          <p>Pick from 117 scenes, including photographs and Apple Aerial films. Open the mountains in the menu bar to see the next seven days, reshuffle the week or keep a favourite on your desktop. You can pause the motion at any time.</p>
        </div>
      </section>
      <section className={styles.section} aria-labelledby="origin">
        <h2 id="origin">Why I built it</h2>
        <div>
          <p>{app.origin}</p>
          <p>{landscapeEditions}</p>
          <p>In a private pilot, team members can sign in with Google to unlock company artwork and collections. I use their verified email and Workspace membership to check access. The wallpaper works without signing in.</p>
        </div>
      </section>
      <section className={styles.section} data-pip-view="landscapes-usage" id="usage" aria-labelledby="usage-heading">
        <h2 id="usage-heading">Optional account usage</h2>
        <div>
          <p>If you use Claude Code or Codex, you can see your remaining allowance and when it resets. The desktop card starts switched off. You can use the wallpaper without either account.</p>
          <div className={styles.example} aria-label="Example of weekly usage with fictional accounts" role="group">
            <div><strong>Weekly allowance left</strong><span>Example accounts</span></div>
            {[["Claude · Studio", 64, "Tue 16:30"], ["Codex · Personal", 38, "Fri 09:00"]].map(([account, amount, reset]) => (
              <div key={account}>
                <span>{account}</span>
                <span className={styles.meter} aria-hidden><span style={{ width: amount + "%" }} /></span>
                <strong>{amount}%</strong>
                <span>Resets {reset}</span>
              </div>
            ))}
          </div>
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
          <p className={styles.notes}>Read the <Link href={landscapePage + "privacy/"}>privacy policy</Link> for details on local storage, optional account features and the Google sign-in pilot.</p>
          {release && <details><summary>How do I update an older version?</summary>
            <p>On version 1.1 or later, select the mountains in the menu bar, open the guide with <strong>?</strong> and choose <strong>Check for updates</strong>. On version 1.0, quit the app and install the latest download once to enable future updates.</p>
          </details>}
          {release && <details><summary>Verify the download</summary>
            <p>Compare the SHA-256 checksum of {release.file} with this value.</p><code>{release.sha256}</code>
          </details>}
          {release && <p className={styles.notes}><a href={release.notes}>Release notes for version {release.version}</a></p>}
          <p className={styles.notes}>The <a href={landscapeRepository}>public GitHub repository</a> has the <a href={landscapeRepository + "/blob/main/CHANGELOG.md"}>changelog</a>, <a href={landscapeRepository + "/blob/main/ROADMAP.md"}>roadmap</a> and <a href={landscapeRepository + "/blob/main/LICENSE"}>licence</a>. The source code stays private.</p>
          <div className="hero-actions">
            {release && <a className="hero-primary" href={release.url}><Download size={16} aria-hidden="true" /> Download for Mac</a>}
            <Link className="hero-secondary" href="/contact/">Contact Nikolai for support <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </article>
  );
}
