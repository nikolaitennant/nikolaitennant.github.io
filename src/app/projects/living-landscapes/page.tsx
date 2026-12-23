import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import LandscapeShowcase from "./LandscapeShowcase";
import { livingLandscapes as app } from "@/data/portfolio";
import { landscapeAvailability, landscapePage, landscapeRepository, landscapeRelease as release, landscapeStore, landscapeUpdates, landscapeWindowsDownload } from "@/data/landscapeFacts";
import { livingLandscapesImage, pageMetadata } from "@/lib/pageMetadata";
import Process from "./Process";
import Effects from "./Effects";
import Week from "./Week";
import styles from "./landscapes.module.css";

export const metadata: Metadata = pageMetadata(
  landscapePage, release?.windows ? "Living Landscapes for Mac and Windows | Nikolai Tennant" : "Living Landscapes for Mac | Nikolai Tennant", app.description,
  release ? `Living Landscapes ${release.version} · Download for ${release.windows ? "Mac and Windows" : "Mac"}` : "Living Landscapes for Mac", livingLandscapesImage,
);

export default function LivingLandscapesPage() {
  return (
    <article data-pip-view="living-landscapes" className={styles.page}>
      <Link href="/projects/#living-landscapes" className={styles.back}><ArrowLeft size={15} /> Projects</Link>
      <header className={styles.masthead}>
        <div>
          <h1>Living Landscapes</h1>
          <p>Live wallpaper for Mac and Windows. Watch the light change across your own photos and films.</p>
        </div>
        {release ? <div className={styles.downloads}>
          <div>
            <a href={release.url} aria-label="Download for Mac"><Download size={16} />Mac</a>
            {landscapeWindowsDownload && <a href={landscapeWindowsDownload} aria-label={landscapeStore ? "Download for Windows from Microsoft Store" : "Download for Windows"}><Download size={16} />Windows</a>}
          </div>
          <a href="#installation">Free · Version {release.version} · Install guide</a>
        </div> : <p>{landscapeAvailability}</p>}
      </header>

      <LandscapeShowcase />

      <Process />

      <Effects />

      <section className={styles.rotation} id="motion">
        <h2>A week on my desktop</h2>
        <p>Choose from 109 landscapes, 89 with recorded video. Filter by moving water, mist, clouds or plants. Pin one view to a display or change it every morning.</p>
        <Week />
      </section>

      <section className={styles.guide} aria-label="Help and credits">
        <details><summary>How do I use my own photos and videos?</summary>
          <p>On either platform, open <strong>Landscapes → Import photo or video</strong>. For a photo, choose which areas should move. For a film, use <strong>Edit loop</strong> to trim the clip. Smart Loop looks for a smooth join. The app saves a silent copy when you set the wallpaper. Your original stays intact.</p>
        </details>
        <details id="sync" data-pip-view="landscapes-library"><summary>Can I move my setup between Mac and Windows?</summary>
          <p>Yes. Sign in with Google and turn on sync for favourites, sky and motion settings. Photos and logos are optional. On the other computer, sign in with the same account and open <strong>General → My library → Latest setup → Preview</strong>. You can use the app without an account.</p>
        </details>
        <details id="installation"><summary>Install, update and verify downloads</summary>
          {release ? <>
            <p><strong>Mac · {release.size}</strong> · macOS 13 or later, Intel or Apple silicon. {release.file.endsWith(".zip") ? "Unzip the file" : "Open the disk image"} and drag the app to Applications. The app is Developer ID signed and notarised by Apple.</p>
            {landscapeStore ? <>
              <p><strong>Windows · Microsoft Store</strong> · Windows 10 version 2004 or later, or Windows 11, x64 with WebView2. Choose Windows above to install. Microsoft Store handles updates.</p>
              <p>Switching from the website edition? Turn off its startup option and quit it first. The Store edition keeps its own settings and offers full-screen playback without installing a Windows screen saver.</p>
            </> : release.windows && <p><strong>Windows · {release.windows.size}</strong> · 64-bit Windows 10 or 11. The installer has no publisher signature. Before opening it, run <code>Get-FileHash {release.windows.file}</code> in PowerShell and compare the SHA-256 value below.</p>}
            <p>For a copy installed from this website, open the mountains icon in the menu bar or system tray. Choose <strong>Settings → General → Updates → Check for Updates</strong>. {landscapeUpdates}</p>
            {(landscapeStore ? [release] : [release, release.windows]).map(item => item && <p key={item.file}><strong>{item.file}</strong> · SHA-256<br /><code>{item.sha256}</code></p>)}
          </> : <p>{landscapeAvailability}</p>}
        </details>
        <details><summary>Photography and film credits</summary>
          <p>I used London daylight on 21 June for the comparisons and weekly previews, and 15 January and 15 July for the two seasons. I cropped and relit each photograph in Living Landscapes.</p>
          <ul>
            <li><a href="https://commons.wikimedia.org/wiki/File:Tuscan_sunrise_-_Flickr_-_Salvatore_Gerace.jpg">Tuscan sunrise</a> by Salvatore Gerace (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>).</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:View_on_Landmannalaugar_area_from_Laugavegur_2012_panoramic_2.jpg">Landmannalaugar</a> by Borvan53. The original and the relit photograph are licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</li>
            <li><a href="https://unsplash.com/photos/2GeemxzkzY8">Pyrenees</a> by Damien Dufour (<a href={app.photoLicenseUrl}>Unsplash License</a>).</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:Isle_of_Skye_-_Neist_Point_Lighthouse_at_sunset_(50666980882).jpg">Neist Point</a> by Sanshiro Kubota (<a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>).</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:Acadia_National_Park,_Otter_Cliff.jpg">Otter Cliff, Acadia National Park</a> by Matthew Lambert, National Park Service (public domain).</li>
            <li>Sunset flight and Kelp forest use excerpts from Apple’s Tea Gardens Day and Kelp aerial films.</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:Emerald_Bay,_Lake_Tahoe_01.jpg">Emerald Bay</a> by Blake Everett (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>).</li>
            <li><a href={app.photoSource}>{app.photoTitle}</a> by {app.photoCredit} (<a href={app.photoLicenseUrl}>{app.photoLicense}</a>).</li>
            <li><a href="https://npgallery.nps.gov/AssetDetail/6fc09aec-7fc2-47ed-b8cc-e1b10861dd3e">Acadia shoreline film</a> by the National Park Service (public domain).</li>
          </ul>
        </details>
      </section>
      <nav aria-label="Living Landscapes links" className={styles.links}>
        {release && <a href={release.notes}>Release notes</a>}
        <a href={landscapeRepository + "/blob/main/ROADMAP.md"}>Roadmap</a>
        <a href={landscapeRepository + "/blob/main/LICENSE"}>Licence</a>
        <Link href={landscapePage + "privacy/"}>Privacy</Link>
        <Link href="/contact/">Support</Link>
      </nav>
    </article>
  );
}
