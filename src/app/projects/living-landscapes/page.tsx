import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, CloudSun, Mountain, PanelsTopLeft } from "lucide-react";
import LandscapeShowcase from "./LandscapeShowcase";
import { livingLandscapes as app } from "@/data/portfolio";
import { landscapeAvailability, landscapePage, landscapeRepository, landscapeRelease as release, landscapeUpdates } from "@/data/landscapeFacts";
import { livingLandscapesImage, pageMetadata } from "@/lib/pageMetadata";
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

      <section className={styles.features} aria-label="Wallpaper features">
        <div><Mountain /><h2>Find a view</h2>
          <p>Choose from 109 landscapes, including 89 with recorded video. Filter by movement to find rippling water, drifting mist, clouds or plants.</p></div>
        <div><CloudSun /><h2>Follow the weather</h2>
          <p>Pick a city for live weather or set the scene yourself. On five films, rain, snow and mist follow the camera as it moves.</p></div>
        <div><PanelsTopLeft /><h2>Set each screen</h2>
          <p>Keep a favourite on your laptop and wake up to a different view on your monitor. Add a logo and watch its reflection break across the water.</p></div>
      </section>

      <section className={styles.rotation} id="motion">
        <h2>A week on my desktop</h2>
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
          <p>For the seven day previews I used the light in London on 21 June. I cropped and relit each photograph in Living Landscapes.</p>
          <ul>
            <li><a href="https://commons.wikimedia.org/wiki/File:Tuscan_sunrise_-_Flickr_-_Salvatore_Gerace.jpg">Tuscan sunrise</a> by Salvatore Gerace (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>).</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:View_on_Landmannalaugar_area_from_Laugavegur_2012_panoramic_2.jpg">Landmannalaugar</a> by Borvan53. The original and the relit photograph are licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</li>
            <li><a href="https://unsplash.com/photos/2GeemxzkzY8">Pyrenees</a> by Damien Dufour (<a href={app.photoLicenseUrl}>Unsplash License</a>).</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:Isle_of_Skye_-_Neist_Point_Lighthouse_at_sunset_(50666980882).jpg">Neist Point</a> by Sanshiro Kubota (<a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>).</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:Acadia_National_Park,_Otter_Cliff.jpg">Otter Cliff, Acadia National Park</a> by Matthew Lambert, National Park Service (public domain).</li>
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
