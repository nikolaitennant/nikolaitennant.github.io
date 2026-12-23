import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { pageMetadata, quotaImage } from "@/lib/pageMetadata";
import { quotaSummary, quotaRelease as release, quotaStore } from "@/data/quota";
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
          <small>Free · Version {release.version} · <a href="#install">Installation guide</a> · <Link href="/projects/quota/privacy/">Privacy</Link></small>
        </div>
      </header>
      <Widget />
    </div>

    <section id="install" className={styles.install}>
      <h2>Get started</h2>
      {quotaStore
        ? <p><strong>Switching to the Microsoft Store edition?</strong> Turn off startup in your old Windows copy and quit it from the system tray first. The Store edition keeps its own settings and can copy your display preferences.</p>
        : <p><strong>Upgrading from the 0.1 preview?</strong> Quit Quota from the widget menu on Mac or the system tray on Windows. Install the new version once using the download above. Your settings stay in place.</p>}
      <div>
        <section>
          <h3>Mac</h3>
          <small>macOS 13 or later · Apple silicon and Intel</small>
          <p>Unzip <strong>{release.mac.file}</strong> and drag Quota into Applications. Replace the previous copy if prompted. Apple has notarised the signed app.</p>
          <p>Open Quota from Spotlight or right-click the widget for settings. Usage checks need Python 3. Quota offers setup help if it’s missing.</p>
        </section>
        <section>
          <h3>Windows</h3>
          <small>{quotaStore ? "Windows 10 version 2004 or later, or Windows 11" : "Windows 10 or 11"} · x64 · WebView2</small>
          {quotaStore ? <>
            <p>Choose Windows above to get Quota from the Microsoft Store. Open it from Start, then use the system tray to change your settings.</p>
            <p>To start Quota when you sign in, turn it on in Settings → Apps → Startup. To remove it, go to Settings → Apps → Installed apps.</p>
          </> : <>
            <p>Run <strong>{release.windows.file}</strong> to install Quota for your Windows account. Open it from Start or the system tray. To remove it, go to Settings → Apps → Installed apps.</p>
            <p>The Windows installer is unsigned, so Windows may show an unknown publisher warning. You can verify the download using the SHA-256 value below.</p>
          </>}
        </section>
      </div>
      <p>Sign in to Claude Code or Codex on your computer, then turn on the desktop widget in Quota. Choose which accounts to show and give each one a name and colour.</p>
      <p>Closing the window keeps the card running. Choose <strong>Start at login</strong> on Mac{!quotaStore && <> or <strong>Start with Windows</strong> in the tray menu</>} to start the card quietly when you sign in.</p>
    </section>
    <div className={styles.guide}>
      <details>
        <summary>How do I update Quota?</summary>
        {quotaStore && <p>Microsoft Store updates the Windows Store edition. Open the Store library to check manually.</p>}
        <p>From version 0.2, Quota downloaded from this website checks for updates daily and asks before installing. You can turn automatic checks off or choose <strong>Check for Updates</strong> in the app. Quota verifies the signed update feed and the download before installation.</p>
      </details>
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
        <p>From the folder containing your download, run <code>shasum -a 256 {release.mac.file}</code> in Terminal on Mac{!quotaStore && <> or <code>Get-FileHash {release.windows.file}</code> in PowerShell on Windows</>}. Compare the SHA-256 result with the value for your file below.</p>
        {(quotaStore ? [release.mac] : [release.mac, release.windows]).map(file =>
          <p key={file.file}><strong>{file.file}</strong> · {file.bytes.toLocaleString("en-GB")} bytes<br/><code>{file.sha256}</code></p>)}
      </details>
    </div>
  </article>;
}
