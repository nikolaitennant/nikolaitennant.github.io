import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { pageMetadata, quotaImage } from "@/lib/pageMetadata";
import { quotaSummary, quotaRelease as release } from "@/data/quota";
import QuotaDownloads from "@/components/QuotaDownloads";
import Widget from "./Widget";
import styles from "./quota.module.css";

export const metadata = pageMetadata("/projects/quota/", "Quota for Mac and Windows | Nikolai Tennant", quotaSummary, "Quota for Claude Code and Codex", quotaImage);

export default function Quota() {
  return <article data-pip-view="quota" className={styles.page}>
    <Link href="/projects/#quota" className={styles.back}><ArrowLeft size={15} /> Projects</Link>
    <div className={styles.layout}>
      <header>
        <h1>Quota</h1>
        <p>Claude Code and Codex are two of the tools our AI team uses during development. With several accounts, each with its own usage limits and reset times, checking what was available meant opening them individually.</p>
        <p>I built Quota so we could see all of that at a glance, without interrupting our work.</p>
        <div className={styles.downloads}>
          <QuotaDownloads />
          <small>Free preview · Version {release.version} · <a href="#install">Installation guide</a></small>
        </div>
      </header>
      <Widget />
    </div>

    <section id="install" className={styles.install}>
      <h2>Get started</h2>
      <div>
        <section>
          <h3>Mac</h3>
          <small>macOS 13 or later · Apple silicon and Intel</small>
          <p>Unzip the download, drag Quota into Applications and open it. Apple has notarised the signed app. Usage checks need Python 3. Quota offers setup help if it’s missing.</p>
          <p>Right-click the widget or open Quota from Spotlight for Settings. Turn on <strong>Show in menu bar</strong> if you want a shortcut.</p>
        </section>
        <section>
          <h3>Windows</h3>
          <small>Windows 10 or 11 · 64-bit · WebView2</small>
          <p>Extract all four files into one folder and open <strong>Quota.exe</strong>. Use the system tray icon for Settings. Keep the three supporting files beside the app.</p>
          <p>This portable preview is unsigned. Windows may show an unknown publisher warning. You can verify the ZIP against the SHA-256 value below.</p>
        </section>
      </div>
      <p>Sign in to Claude Code or Codex on your computer, then turn on the desktop widget in Quota. Choose which accounts to show and give each one a name and colour.</p>
    </section>
    <div className={styles.guide}>
      <details>
        <summary>What can I customise?</summary>
        <p>Choose Compact, Standard or Expanded. Expand the widget to compare five-hour and weekly limits and see when each resets. Select an account for a closer look.</p>
        <p>Change the accent, tint opacity and order of your accounts. Show bars, percentages or both. You can hide the widget for a presentation without changing your layout.</p>
        <p>Automatic follows your system’s light or dark appearance. Liquid Glass is available on macOS 26 and later. Earlier Macs and Windows use frosted glass.</p>
      </details>
      <details>
        <summary>How does Quota check my usage?</summary>
        <p>Checks start when you enable the widget. Quota uses your existing local sign-ins to request balances from Anthropic and OpenAI. It checks for new readings locally every 15 seconds and usually asks providers every five minutes. It waits longer when a provider asks it to slow down.</p>
        <p>Account names, preferences and cached readings stay on your computer. Hiding the widget for a presentation keeps checks running. Turn off the desktop widget or quit Quota to stop them.</p>
      </details>
      <details>
        <summary>Verify the downloads</summary>
        <p>Compare the SHA-256 of the ZIP you downloaded with the corresponding value below. On Mac, use <code>shasum -a 256 Quota-Mac.zip</code> in Terminal. On Windows, use <code>Get-FileHash Quota-Windows.zip</code> in PowerShell.</p>
        {[release.mac, release.windows].map(file =>
          <p key={file.file}><strong>{file.file}</strong> · {file.bytes.toLocaleString("en-GB")} bytes<br/><code>{file.sha256}</code></p>)}
      </details>
    </div>
  </article>;
}
