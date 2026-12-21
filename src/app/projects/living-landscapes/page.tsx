import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import LandscapeShowcase from "./LandscapeShowcase";
import { livingLandscapes as app } from "@/data/portfolio";
import { landscapeAvailability, landscapePage, landscapeRepository, landscapeRelease as release, landscapeUpdates } from "@/data/landscapeFacts";
import { livingLandscapesImage, pageMetadata } from "@/lib/pageMetadata";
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
          <p>Turn a photo or film into wallpaper that follows your local daylight.</p>
        </div>
        {release ? <div className={styles.downloads}>
          <div>
            <a href={release.url} aria-label="Download for Mac"><Download size={16} />Mac</a>
            {release.windows && <a href={release.windows.url} aria-label="Download for Windows"><Download size={16} />Windows</a>}
          </div>
          <a href="#installation">Free · Version {release.version} · Install guide</a>
        </div> : <p>{landscapeAvailability}</p>}
      </header>

      <LandscapeShowcase />

      <section id="process" className={styles.process}>
        <div>
          <h2>How I built it</h2>
          <p>The mist looks almost as bright as the sky. If I warmed every pale part of the picture at sunset, the valleys would glow too.</p>
          <p>I made a map of the sky. On the still, one map is enough. For the flight, I used 24 maps along the camera’s path and blended them as it moved.</p>
          <details><summary>Inside the renderer</summary>
            <p>For a photo you import on Mac, I use Depth Anything V2 to estimate the terrain locally. I check for obstructions in twelve directions. As the sun moves, the Metal shader can look up the shadow angles without running the model on every frame.</p>
            <p>For the Acadia film I kept the recorded waves. I used the brightness of the ripples to break up the moon’s reflection and a moving outline of the coast to keep the effect off the rocks.</p>
            <p>On the <Link href="/projects/#living-landscapes">Projects page</Link>, the automatic day is a recording of the Mac renderer. Dragging the clock applies a simpler lighting effect in your browser, so the camera can keep moving while the sun stays still.</p>
          </details>
        </div>
        <figure>
          <img src={landscapePage + "preview/tea-sky.png"} width="256" height="160" alt="A pale band traces the sky above the tea gardens. The hills and the mist below it are dark." loading="lazy" />
          <figcaption>Tea gardens · Sky mask<br />White marks the sky. Dark areas keep the colour of the hills.</figcaption>
        </figure>
      </section>

      <Effects />

      <section className={styles.rotation} id="motion">
        <h2>A week on my desktop</h2>
        <p>Choose from 109 landscapes, 89 with recorded video. Filter by moving water, mist, clouds or plants. Pin one view to a display or change it every morning.</p>
        <Week />
      </section>

      <section className={styles.guide} aria-label="Help and credits">
        <details><summary>How do I use my own photos and videos?</summary>
          <p>On Mac, import a photo and choose the motion you want. On macOS 14 or later the app can estimate depth locally. For a film, trim your clip and choose <strong>Edit loop → Preview loop</strong>. Smart Loop looks for a smooth join and saves a silent copy when you set the wallpaper. Your original stays intact.</p>
        </details>
        <details id="sync" data-pip-view="landscapes-library"><summary>Can I move my setup to another Mac?</summary>
          <p>Yes. Sign in with Google and turn on sync for favourites, sky and motion settings. Photos and logos are optional. On the other Mac, open <strong>General → My library → Latest setup → Preview</strong>. You can use the app without an account.</p>
        </details>
        <details id="installation"><summary>Install, update and verify downloads</summary>
          {release ? <>
            <p><strong>Mac · {release.size}</strong> · macOS 13 or later, Intel or Apple silicon. {release.file.endsWith(".zip") ? "Unzip the file" : "Open the disk image"} and drag the app to Applications. The app is Developer ID signed and notarised by Apple.</p>
            {release.windows && <p><strong>Windows · {release.windows.size}</strong> · 64-bit Windows 10 or 11. The installer has no publisher signature. Before opening it, run <code>Get-FileHash {release.windows.file}</code> in PowerShell and compare the SHA-256 value below.</p>}
            <p>Already installed? Open the mountains icon in the menu bar or system tray. Choose <strong>Settings → General → Updates → Check for Updates</strong>. {landscapeUpdates}</p>
            {[release, release.windows].map(item => item && <p key={item.file}><strong>{item.file}</strong> · SHA-256<br /><code>{item.sha256}</code></p>)}
          </> : <p>{landscapeAvailability}</p>}
        </details>
        <details><summary>Photography and film credits</summary>
          <p>I used London daylight on 21 June for the weekly previews and 15 January and 15 July for the two seasons. I cropped and relit each photograph in Living Landscapes.</p>
          <ul>
            <li><a href="https://commons.wikimedia.org/wiki/File:Tuscan_sunrise_-_Flickr_-_Salvatore_Gerace.jpg">Tuscan sunrise</a> by Salvatore Gerace (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>).</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:View_on_Landmannalaugar_area_from_Laugavegur_2012_panoramic_2.jpg">Landmannalaugar</a> by Borvan53. The original and the relit photograph are licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</li>
            <li><a href="https://unsplash.com/photos/2GeemxzkzY8">Pyrenees</a> by Damien Dufour (<a href={app.photoLicenseUrl}>Unsplash License</a>).</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:Isle_of_Skye_-_Neist_Point_Lighthouse_at_sunset_(50666980882).jpg">Neist Point</a> by Sanshiro Kubota (<a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>).</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:Acadia_National_Park,_Otter_Cliff.jpg">Otter Cliff, Acadia National Park</a> by Matthew Lambert, National Park Service (public domain).</li>
            <li>Tea Gardens Day and Kelp · Apple Aerial. The comparisons use a still and short film excerpts with daylight calculated for London on 21 June.</li>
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
