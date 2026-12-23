import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { landscapePage } from "@/data/landscapeFacts";
import { livingLandscapesImage, pageMetadata } from "@/lib/pageMetadata";
import styles from "../landscapes.module.css";

export const metadata = pageMetadata(
  landscapePage + "privacy/", "Living Landscapes privacy policy | Nikolai Tennant",
  "What Living Landscapes stores on Mac and Windows, what you can choose to sync and how to delete cloud copies.",
  "Privacy in Living Landscapes", livingLandscapesImage,
);

export default function LandscapePrivacy() {
  return (
    <article className={styles.page}>
      <Link href={landscapePage} className={styles.back}><ArrowLeft size={15} aria-hidden="true" /> Living Landscapes</Link>
      <header className={styles.privacyHeader}>
        <p className={styles.kicker}>Living Landscapes for Mac and Windows</p>
        <h1>Privacy policy</h1>
        <p className={styles.intro}>You can use the wallpaper without an account. Your computer works out the daylight from its time zone and keeps your wallpaper settings locally.</p>
        <p className={styles.system}>Nikolai Tennant · 23 December 2026</p>
      </header>
      <section className={styles.section}>
        <h2>Downloads and updates</h2>
        <div>
          <p>If you choose an Aerial film, the app downloads it from Apple. On Windows, preparing a film or importing a video may also download FFmpeg from gyan.dev. Your computer uses it to process the video locally.</p>
          <p>Copies downloaded from this website check here for updates and download releases from GitHub. The Mac app uses Sparkle. The Windows installer uses the same update feed. You can switch off automatic checks in Settings → General → Updates.</p>
          <p>Microsoft handles downloads and updates for the Microsoft Store edition. That edition keeps its settings, films and other local files in its own Windows app data folder.</p>
          <p>When the app connects to an online service, that service and its hosting providers can see network information such as your IP address.</p>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Account usage in earlier versions</h2>
        <div>
          <p>From version 7.9, Living Landscapes has no account usage card. It doesn’t check Claude Code or Codex allowances, manage their sign-ins or transfer chats. Updating leaves any existing card preferences on your computer. <Link href="/projects/quota/">Quota</Link> is a separate app and can copy those preferences if you choose.</p>
          <p>In version 7.8, the card starts off. If you turn it on, Living Landscapes uses existing sign-ins to request allowances from Anthropic or OpenAI. It uses local account details to distinguish profiles and caches readings locally. Switch the card off to stop the checks.</p>
          <p>In 7.8, closing a chat handoff window clears its draft. The clipboard and receiving chat can retain a copy. If you enabled history and memory sharing, the selected accounts can still access each other’s local conversations in the same tool.</p>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Optional Google sign-in</h2>
        <div>
          <p><strong>Sign-in is optional.</strong> Living Landscapes asks Google for your identity and email only. It doesn’t give Living Landscapes access to your Google Drive, Gmail or contacts.</p>
          <p>My sign-in service on Cloudflare checks your Google account identifier, verified email and, when present, your managed domain. It processes tokens in memory and uses verified membership to supply approved artwork to eligible accounts.</p>
          <p>Google Cloud Firestore in London holds a one-way hash of your Google account identifier, your sign-in provider and the times you created the account and last signed in. The account record contains no email address, passwords, images or access tokens.</p>
          <p>The app protects sign-in details using Keychain on Mac and Windows Data Protection on PC. It encrypts the local profile and any downloaded team artwork. The app checks membership again after 12 hours and hides managed artwork 72 hours after the last successful check if the service is unavailable. Signed offline installations work independently.</p>
          <p>Choose <strong>Settings → General → Sign out on this Mac</strong> or <strong>Sign out on this PC</strong> to clear the session. You can also revoke access through <a href="https://myaccount.google.com/connections">Google Account connections</a>.</p>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Personal library</h2>
        <div>
          <p>Firebase Authentication identifies your library using an identifier derived from your Google account. Sync starts off on each new sign-in.</p>
          <p>Choose <strong>Turn on sync</strong> to save favourites, motion and sky settings as you make changes. You can separately include the current and future photos and custom logos you save in the app. My service transfers these copies to Cloud Storage for Firebase in the eastern United States. Photo copies can include depth data. Settings and the file index are kept in Firestore in London.</p>
          <p>Each library allows 20 photos and five logos, up to 24 MB per processed image and 100 MB in total. Videos, location, account usage, chat history, private team artwork and display identifiers are excluded. You can preview a setup on another computer before applying it. Turning off sync or signing out leaves cloud copies in place.</p>
          <p>Use <strong>Delete</strong> to remove a saved image or the latest cloud settings. Choose <strong>Manage → Delete account</strong> to remove your library and account record. Your local wallpaper and original files stay on your computer.</p>
          <p>The earlier private RC 7 test used an optional hidden Google Drive folder. Its files are separate and aren’t imported. If you used that test, you can remove its hidden data in Google Drive and revoke the old permission in your Google Account.</p>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Photos, video and weather</h2>
        <div>
          <p>Your computer processes personal photos, video, depth estimates and custom logos locally. Saving wallpaper stores a local copy. For video this is a silent clip and a still frame. Restoring the landscape collection removes the saved copy and leaves your original intact.</p>
          <p>To reduce power use behind other apps, Living Landscapes checks window positions and sizes locally. It does not capture screen contents or save window titles.</p>
          <p>Weather effects work offline. If you save a live forecast, <a href="https://api.met.no/">MET Norway</a> receives the rounded coordinates of the city you chose and your IP address. Choose an offline effect to stop requests and clear the saved forecast.</p>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Questions or removal requests</h2>
        <div>
          <p>I develop Living Landscapes. <Link href="/contact/">Contact me</Link> for help with your data or removing a local copy. Please leave passwords, sign-in codes, tokens and private conversations out of your message.</p>
        </div>
      </section>
    </article>
  );
}
