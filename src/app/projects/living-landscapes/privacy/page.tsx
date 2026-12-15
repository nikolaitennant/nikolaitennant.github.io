import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { landscapePage } from "@/data/landscapeFacts";
import { livingLandscapesImage, pageMetadata } from "@/lib/pageMetadata";
import styles from "../landscapes.module.css";

export const metadata = pageMetadata(
  landscapePage + "privacy/", "Living Landscapes privacy policy | Nikolai Tennant",
  "What Living Landscapes stores on your Mac, when it connects to other services and how to remove a team sign-in.",
  "Privacy in Living Landscapes", livingLandscapesImage,
);

export default function LandscapePrivacy() {
  return (
    <article className={styles.page}>
      <Link href={landscapePage} className={styles.back}><ArrowLeft size={15} aria-hidden="true" /> Living Landscapes</Link>
      <header className={styles.privacyHeader}>
        <p className={styles.kicker}>Living Landscapes for Mac</p>
        <h1>Privacy policy</h1>
        <p className={styles.intro}>You can use the wallpaper without an account. Your Mac works out the daylight from its time zone and keeps your wallpaper settings locally.</p>
        <p className={styles.system}>Nikolai Tennant · 15 December 2026</p>
      </header>
      <section className={styles.section}>
        <h2>Downloads and updates</h2>
        <div>
          <p>The app downloads Aerial films from Apple as needed. Sparkle checks this website for updates and downloads signed releases from GitHub. You can switch off automatic checks in the app’s guide.</p>
          <p>When the app connects to an online service, that service and its hosting providers can see network information such as your IP address.</p>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Claude Code and Codex</h2>
        <div>
          <p>The optional usage card starts off. If you turn it on, the app uses existing sign-ins on your Mac to request your remaining allowance from Anthropic or OpenAI. It uses local account details to distinguish profiles and caches readings on your Mac. Switch the card off to stop its checks.</p>
          <p>If you hand off a chat, review the text before copying it. Closing the window clears the draft. Your clipboard and the receiving chat can retain a copy. Sharing history and memory gives the selected accounts access to each other’s local conversations in the same tool.</p>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Optional Google sign-in</h2>
        <div>
          <p><strong>Private pilot only.</strong> In test builds with profiles, you can sign in to back up your setup and restore it on another Mac. The public 6.1 download works without a Living Landscapes account.</p>
          <p>Google handles authentication. My service on Cloudflare exchanges a sign-in code with Google and checks your account identifier, verified email and, when present, your managed domain. It processes sign-in and renewal tokens in memory. It uses verified membership to supply approved artwork to eligible accounts.</p>
          <p>For profiles, I keep a record in Google Cloud Firestore in London. A one-way hash of your Google account identifier identifies the record. It contains the provider, creation time and last sign-in time. Passwords, email addresses, access tokens and pictures stay out of this database.</p>
          <p>Your Mac keeps the renewal token and encryption key in Keychain. It encrypts the local profile and any downloaded team artwork. The app checks membership again after 12 hours and hides managed artwork 72 hours after the last successful check if the service is unavailable. Signed offline installations work independently.</p>
          <p>In Settings → General, choose <strong>Sign out on this Mac</strong> to remove the local session. Choose <strong>Manage → Delete account record</strong> to remove the Firestore record and sign out. The record persists until you delete it. Signing in again can create a new record. Earlier team pilots have sign-out under Appearance. You can also revoke access in <a href="https://myaccount.google.com/connections">Google Account connections</a>.</p>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Optional backups</h2>
        <div>
          <p>When you allow Google Drive backups, the app requests access only to its <a href="https://developers.google.com/workspace/drive/api/guides/appdata">private app folder</a>. It can list your saved setups there. It cannot browse your other Drive files. Google sign-in does not grant access to Gmail or contacts.</p>
          <p>Choose <strong>Back up now</strong> to save favourites, motion preferences and sky effects. You can include your current wallpaper photo, its depth effects and a custom logo. The Mac sends that copy directly to your Google Drive. Backups exclude personal videos, account usage, chat history, private team artwork, location and display identifiers.</p>
          <p>Each copy remains in your Drive until removed. Sign in with the same account to preview and restore one. Select a backup and choose <strong>Delete</strong> to remove it permanently. Signing out or deleting the sign-in record leaves your backups and local wallpaper in place.</p>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Photos, video and weather</h2>
        <div>
          <p>In preview builds, your Mac processes personal photos, video, depth estimates and custom logos locally. Saving wallpaper stores a copy on the Mac. For video this is a silent clip and a still frame. Restoring the landscape collection removes the saved copy and leaves your original intact.</p>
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
