import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import LandscapeShowcase, { LibraryPreview, MoonlightPreview, WidgetPreview } from "./LandscapeShowcase";
import { livingLandscapes as app } from "@/data/portfolio";
import { landscapeAvailability, landscapePage, landscapeRepository, landscapeRelease as release, landscapeUpdates } from "@/data/landscapeFacts";
import { livingLandscapesImage, pageMetadata } from "@/lib/pageMetadata";
import styles from "./landscapes.module.css";

export const metadata: Metadata = pageMetadata(
  landscapePage, release?.windows ? "Living Landscapes for Mac and Windows | Nikolai Tennant" : "Living Landscapes for Mac | Nikolai Tennant", app.description,
  release ? `Living Landscapes ${release.version} · Download for ${release.windows ? "Mac and Windows" : "Mac"}` : "Living Landscapes for Mac", livingLandscapesImage,
);

export default function LivingLandscapesPage() {
  return (
    <article data-pip-view="living-landscapes" className={styles.page}>
      <Link href="/projects/#living-landscapes" className={styles.back}><ArrowLeft size={15} aria-hidden="true" /> Projects</Link>
      <LandscapeShowcase>
        <header>
          <p className={styles.kicker}>{release?.windows ? "Free for Mac and Windows" : "Free for Mac"}</p>
          <h1>Living <br />Landscapes</h1>
          <p className={styles.intro}>What would a photo you took at noon look like at sunset? Drag the slider to see how your desktop follows the daylight where you live.</p>
          <p className={styles.previewNote}>Watch <a href="#motion">a week of landscapes</a> or try <a href="#sync">moving a setup between Macs</a>.</p>
          {release ? (
            <div className="hero-actions">
              <a className="hero-primary" href={release.url}><Download size={16} aria-hidden="true" /> Download for Mac · {release.version}</a>
              {release.windows && <a className="hero-primary" href={release.windows.url}><Download size={16} aria-hidden="true" /> Download for Windows</a>}
              <a className="hero-secondary" href={release.notes}>Get it on GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          ) : <p className={styles.availability}>{landscapeAvailability}</p>}
          <p className={styles.system}>
            {release && <>Free · No account required<br /></>}
            Mac: macOS 13 or later · Apple silicon and Intel{release && <> · {release.size}</>}
            {release?.windows && <><br />Windows: Windows 10 or 11, 64-bit · {release.windows.size}</>}
          </p>
        </header>
      </LandscapeShowcase>
      <section className={styles.section} id="preview" aria-labelledby="library">
        <div className={styles.moonlight} id="moonlight">
          <h2 id="library">Photos and films</h2>
          <figure>
            <MoonlightPreview />
            <figcaption>
              I used the waves in the recording to shape the moon’s reflection. Rendered in Living Landscapes from <a href="https://npgallery.nps.gov/AssetDetail/6fc09aec-7fc2-47ed-b8cc-e1b10861dd3e">National Park Service footage of Acadia</a>.
            </figcaption>
          </figure>
        </div>
        <div>
          <p>In a <strong>recorded video</strong>, the movement comes from the camera. In the 56-second Tahiti clip, you can watch a wave curl overhead and break into foam. My Metal renderer changes the light as the footage plays.</p>
          <p>An <strong>animated photo</strong> starts with a single image. The app adds effects such as ripples, drifting snow and moving shadows. Of the 109 views, 89 also have recorded footage. Open <strong>Settings → Landscapes → Recorded videos</strong> and tick <strong>Offline videos</strong> to see which films are ready to play.</p>
          <p>Looking for ripples or drifting mist? In <strong>Settings → Landscapes</strong>, use <strong>Movement</strong> beside the search box to find water, mist, clouds or plants that move. The filter only narrows the collection you’re browsing. Your schedule stays the same.</p>
          <p>Choose <strong>Preview</strong> in the menu bar and try Neist Point. Download the video, then choose <strong>Play a day</strong> to watch the lighthouse come on at dusk. The day takes 15 seconds. Drag the clock to linger at sunset.</p>
          <p>Click a landscape and choose <strong>Save changes</strong> to use it today. Your usual schedule resumes tomorrow. Choose <strong>Keep this view</strong> to make it permanent or <strong>Keep schedule</strong> to save only your other changes.</p>
          <details>
            <summary>Make a video loop with Smart Loop</summary>
            <p>A wave can look convincing right up to the moment it jumps back to the start. I use Apple Vision to compare the movement at both ends of a clip in both directions. If the camera drifts, the app can adjust the alignment as the frames blend and try a shorter transition. The analysis runs on your Mac.</p>
            <p>Choose <strong>Smart Loop</strong> under a downloaded landscape, or open <strong>Edit loop</strong> on your own video. Select <strong>Preview loop</strong>, then <strong>Watch join</strong> to see the transition again. Setting the wallpaper saves a silent personal copy and pauses rotation. The original stays intact.</p>
            <p>Some shots already loop well. Others travel so far that the last few frames have little in common with the first. In either case the app leaves the clip alone.</p>
          </details>
          <details>
            <summary>See the moon reflected in the water</summary>
            <p>Choose <strong>Acadia shoreline</strong> or <strong>Scottish loch</strong>. In <strong>Weather</strong>, turn on the moon and stars and select <strong>Preview midnight</strong>. On a clear night, look for moonlight on the waves. Near sunrise and sunset, try switching on the sun.</p>
            <p>On <strong>Neist Point lighthouse</strong>, the tower sweeps across the frame much faster than the distant cliffs. I tracked them separately so the beacon stays on the tower and the moon can slip behind a cloud.</p>
            <p>Try the full <strong>Sandstone Pillars</strong> video to see the nearer spires hide the moon. For <strong>Patagonian Peaks</strong>, choose <strong>Download video</strong> or <strong>Get 72s video</strong>. The sky follows the mountain ridge as the camera turns.</p>
          </details>
          <details>
            <summary>How the longer shots end</summary>
            <p>On 23 aerial views, the camera slows into each turn and retraces its path. For 38 shots of wildlife, coastlines and surf, I kept the footage moving forwards. After a minute the picture settles and the daylight keeps changing.</p>
          </details>
          <details>
            <summary>Choose playback smoothness and download quality</summary>
            <p>In <strong>Motion</strong>, speed controls how fast the scene moves. Leave <strong>Smoothness</strong> on <strong>Automatic</strong> to save power on battery. A higher frame rate can make motion look smoother when the recording and display support it.</p>
            <p>For downloads, Compact saves space at 1080p. Balanced offers up to 4K at 60 fps. Highest keeps up to 120 fps when the footage supports it. The app estimates the download and the space the finished video will take on your Mac separately.</p>
            <p>Watch the download and processing stages in Settings. Open <strong>Downloads</strong> to remove individual films or set a storage limit. Personal photos and videos stay outside that limit.</p>
          </details>
          <details>
            <summary>Bring your own photos and films</summary>
            <p>Import a JPEG or HEIC. The app can use depth recorded by the camera or estimate it on your Mac with Core ML on macOS 14 or later. With MOV, MP4 or M4V footage, trim the clip, crop it and crossfade the ends into a silent loop. The originals stay untouched.</p>
          </details>
          <details>
            <summary>Try a forecast or a clear night sky</summary>
            <p>Open <strong>Weather → Conditions</strong> to see what works on your landscape. Choose a preset offline or follow a city’s forecast. Mist, rain and falling snow follow the camera in five full videos, including Patagonian Peaks, Sandstone Pillars, Acadia shoreline, Scottish loch and Neist Point lighthouse.</p>
            <p>Other clips use cloud cover for those effects. Try <strong>Animate photo</strong> for more options. Deserts stay dry, warmer views skip snow, and underwater scenes and lava keep their own lighting.</p>
            <p>On the two Icelandic highland photos, turn on <strong>Snow on slopes</strong> and compare January with July. Snow can cover the ground even on a clear day. After dark, try the moon and stars over the Namib dunes.</p>
          </details>
          <details>
            <summary>Use multiple displays and desktops</summary>
            <p>Pin a favourite on your laptop while the view on your monitor changes each morning, or pair two views of the same place. When two displays show the same film, they share a playback clock. Open <strong>Displays → Live playback</strong> to see the frame rate on each screen and what’s limiting it.</p>
            <p>If Mission Control shows last night’s picture, visit each desktop and give it a few seconds to refresh. If one still looks wrong, open <strong>Settings → Displays → Repair wallpaper</strong> on that desktop. Your settings stay in place.</p>
          </details>
          <details>
            <summary>Place a logo in the landscape</summary>
            <p>Drop a PNG, a simple SVG or a single-page PDF into Appearance. Keep its own colours or let a tint follow the daylight. Preview a shadow on the ground or a reflection over open water. You can switch off automatic contrast and the white halo independently.</p>
          </details>
        </div>
      </section>
      <section className={styles.section} aria-labelledby="origin">
        <h2 id="origin">Why I built it</h2>
        <div>
          <p>{app.origin} I made it free so anyone could wake up to a different landscape each morning.</p>
          <p>I wanted the logo to feel like part of the landscape. That led me to try casting its shadow across the grass and reflecting it in water. Anyone can add a logo without signing in. My colleagues use the same download and sign in with their work account to load our artwork and collections.</p>
        </div>
      </section>
      <section className={styles.section} id="sync" data-pip-view="landscapes-library" aria-labelledby="sync-heading">
        <div>
          <p className={styles.kicker}>Optional sync</p>
          <h2 id="sync-heading" className={styles.libraryHeading}>Moving to a new Mac</h2>
          <p>Suppose you’ve set up a photo of Lake Tahoe on your laptop. You want the same light and motion on a second Mac, but you’d like to leave the logo behind.</p>
          <p>Sign in with Google and turn on sync to save your favourites, sky and motion settings. You decide whether to include photos and logos. There’s no need to connect Google Drive.</p>
          <details>
            <summary>How do I restore a setup?</summary>
            <p>Sign in with the same account on the second Mac. Under <strong>Settings → General → My library</strong>, select <strong>Latest setup</strong> or one saved image. Choose <strong>Preview</strong>, then save or cancel. Signing in alone leaves the desktop unchanged.</p>
            <p>Your library holds up to 20 photos and five logos within 100 MB. Videos, location, chats, usage accounts and company artwork stay out of the library.</p>
          </details>
        </div>
        <LibraryPreview />
      </section>
      <section className={styles.section} data-pip-view="landscapes-usage" id="usage" aria-labelledby="usage-heading">
        <div>
          <h2 id="usage-heading">Claude Code and Codex</h2>
          <p className={styles.previewNote}>An optional desktop widget shows your remaining allowance and when it resets. It starts switched off.</p>
          <p>Open <strong>Settings → Usage widget</strong> to preview a layout, reorder accounts or hide the widget during presentations. The glass style uses Liquid Glass on macOS 26 or later and frosted glass on earlier versions.</p>
        </div>
        <div>
          <WidgetPreview />
          <details>
            <summary>Can I continue a chat on another account?</summary>
            <p>Yes. Open <strong>Settings → Usage widget → Hand off a chat</strong>. Open an export or paste an excerpt, remove anything private, then copy the text into a new chat in Claude Code or Codex. The app clears your draft when you close the window. The clipboard and the receiving chat can keep the text.</p>
            <p>New accounts start with separate histories and memories. To resume the original chat on the same Mac, choose Share history &amp; memory when adding a second account in the same tool. Only do this if both accounts can read and change all past and future chats. Codex also shares local data such as jobs and logs.</p>
          </details>
          <details>
            <summary>How often does the card refresh?</summary>
            <p>It reads local updates every 15 seconds and normally checks each account every five minutes. Expand the card for a manual refresh. If a provider asks it to wait, the card dims the last reading. Select the account to see when it will try again.</p>
          </details>
          <details>
            <summary>Which account data does the app use?</summary>
            <p>The card uses your existing Claude Code and Codex sign-ins to request usage from each provider. It saves readings on this computer. If you delete an account folder, the card clears the account’s saved name, colour and readings. On Mac, the card needs Python 3, available with Apple’s Command Line Tools.</p>
          </details>
        </div>
      </section>
      <section className={styles.section} aria-labelledby="installation">
        <h2 id="installation">{release ? "Install and update" : "App updates"}</h2>
        <div>
          {release && <p><strong>Version {release.version} is available now.</strong> You can also choose <strong>Check for Updates…</strong> in the menu bar panel.</p>}
          {release && <p>Choose <strong>Download for Mac</strong> above or select <strong>{release.file}</strong> under Assets on <a href={release.notes}>GitHub Releases</a>. Both links give you the same signed, Apple-notarised app.</p>}
          {release && <p>{release.file.endsWith(".zip") ? "Unzip the download, then move Living Landscapes to Applications." : "Open the disk image and drag Living Landscapes into Applications."} Open the app from Applications, then choose Living Landscapes in the menu bar.</p>}
          {release?.windows && <p>On Windows, choose <strong>Download for Windows</strong>. The installer has no Windows publisher signature. Check the SHA-256 value under <strong>Verify the download</strong> before running <strong>{release.windows.file}</strong>. It installs for your account without administrator rights and starts with Windows.</p>}
          {release?.windows && <p>Already running 7.7.1 on Windows? Open the mountains icon in the system tray and choose <strong>Settings → General → Updates → Check for Updates…</strong>. Choose <strong>Update now</strong> to install the new version. The app checks the signed feed and verifies the installer before it runs.</p>}
          <p>{landscapeUpdates}</p>
          <p className={styles.notes}>Read the <Link href={landscapePage + "privacy/"}>privacy policy</Link> for details on local storage, optional account features and Google sign-in.</p>
          {release && <details><summary>How do I update an older version?</summary>
            <p>If the menu bar panel has no update button, open <strong>Settings → General → Updates</strong>. Choose <strong>Check for Updates…</strong> or <strong>Update now</strong>, then follow the prompts to install and relaunch. Both editions use the same update.</p>
            <p>If your version has a <strong>?</strong> button, look there for the update check. If there’s no updater, quit the app and install the current download once.</p>
          </details>}
          {release && <details><summary>Verify the download</summary>
            <p>Compare the SHA-256 checksum of {release.file} with this value.</p><code>{release.sha256}</code>
            {release.windows && <><p>For {release.windows.file}, run <code>Get-FileHash {release.windows.file}</code> in PowerShell and compare it with this value.</p><code>{release.windows.sha256}</code></>}
          </details>}
          {release && <p className={styles.notes}><a href={release.notes}>Release notes for version {release.version}</a></p>}
          <p className={styles.notes}>The <a href={landscapeRepository}>public GitHub repository</a> has the <a href={landscapeRepository + "/blob/main/CHANGELOG.md"}>changelog</a>, <a href={landscapeRepository + "/blob/main/ROADMAP.md"}>roadmap</a> and <a href={landscapeRepository + "/blob/main/LICENSE"}>licence</a>. The source code stays private.</p>
          <div className="hero-actions">
            {release && <a className="hero-primary" href={release.url}><Download size={16} aria-hidden="true" /> Download for Mac · {release.version}</a>}
            {release?.windows && <a className="hero-primary" href={release.windows.url}><Download size={16} aria-hidden="true" /> Download for Windows</a>}
            <Link className="hero-secondary" href="/contact/">Contact Nikolai for support <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </article>
  );
}
